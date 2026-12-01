const pool=require('../db/pool');
const OFFER_MINUTES=10;
async function releaseSeat(tripId,seatId,actorId){
 const client=await pool.connect();
 try{
  await client.query('BEGIN');
  const seat=await client.query(`SELECT * FROM seats WHERE id=$1 AND trip_id=$2 FOR UPDATE`,[seatId,tripId]);
  if(!seat.rowCount)throw Object.assign(new Error('Seat not found'),{status:404});
  if(seat.rows[0].status!=='AVAILABLE')throw Object.assign(new Error('Seat is not available'),{status:409});
  const rider=await client.query(`SELECT * FROM waitlist_entries WHERE trip_id=$1 AND status='WAITING'
    ORDER BY priority_rank,joined_at LIMIT 1 FOR UPDATE`,[tripId]);
  if(!rider.rowCount)throw Object.assign(new Error('No waiting riders'),{status:404});
  const entry=rider.rows[0];
  const offer=await client.query(`INSERT INTO seat_offers(waitlist_entry_id,trip_id,rider_id,seat_id,expires_at)
    VALUES($1,$2,$3,$4,now()+($5||' minutes')::interval) RETURNING *`,
    [entry.id,tripId,entry.rider_id,seatId,String(OFFER_MINUTES)]);
  await client.query(`UPDATE waitlist_entries SET status='OFFERED',updated_at=now() WHERE id=$1`,[entry.id]);
  await client.query(`UPDATE seats SET status='OFFERED' WHERE id=$1`,[seatId]);
  await client.query('COMMIT');return offer.rows[0];
 }catch(e){await client.query('ROLLBACK');throw e;}finally{client.release();}
}
async function myOffers(riderId){
 const r=await pool.query(`SELECT o.*,s.seat_number FROM seat_offers o JOIN seats s ON s.id=o.seat_id
 WHERE o.rider_id=$1 AND o.status='PENDING' ORDER BY o.offered_at`,[riderId]);return r.rows;
}
async function respond(offerId,riderId,decision){
 const client=await pool.connect();
 try{
  await client.query('BEGIN');
  const q=await client.query(`SELECT o.*,w.status AS wait_status FROM seat_offers o
   JOIN waitlist_entries w ON w.id=o.waitlist_entry_id WHERE o.id=$1 AND o.rider_id=$2 FOR UPDATE`,[offerId,riderId]);
  if(!q.rowCount)throw Object.assign(new Error('Offer not found'),{status:404});
  const o=q.rows[0];
  if(o.status!=='PENDING')throw Object.assign(new Error(`Offer is ${o.status}`),{status:409});
  if(new Date(o.expires_at)<new Date())throw Object.assign(new Error('Offer expired'),{status:410});
  if(decision==='ACCEPT'){
   const seat=await client.query('SELECT * FROM seats WHERE id=$1 FOR UPDATE',[o.seat_id]);
   if(seat.rows[0].status!=='OFFERED')throw Object.assign(new Error('Seat no longer offered'),{status:409});
   await client.query(`INSERT INTO bookings(trip_id,seat_id,rider_id,status) VALUES($1,$2,$3,'CONFIRMED')`,[o.trip_id,o.seat_id,o.rider_id]);
   await client.query(`UPDATE seats SET status='BOOKED' WHERE id=$1`,[o.seat_id]);
   await client.query(`UPDATE waitlist_entries SET status='ALLOCATED',updated_at=now() WHERE id=$1`,[o.waitlist_entry_id]);
  }else{
   await client.query(`UPDATE seats SET status='AVAILABLE' WHERE id=$1`,[o.seat_id]);
   await client.query(`UPDATE waitlist_entries SET status='WAITING',updated_at=now() WHERE id=$1`,[o.waitlist_entry_id]);
  }
  await client.query(`UPDATE seat_offers SET status=$2,responded_at=now() WHERE id=$1`,[offerId,decision==='ACCEPT'?'ACCEPTED':'REJECTED']);
  await client.query('COMMIT');return {offerId,status:decision==='ACCEPT'?'ACCEPTED':'REJECTED'};
 }catch(e){await client.query('ROLLBACK');throw e;}finally{client.release();}
}
module.exports={releaseSeat,myOffers,respond};
