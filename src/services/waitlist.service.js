const pool=require('../db/pool');
async function join(tripId,riderId,category='GENERAL'){
 const client=await pool.connect();
 try{
  await client.query('BEGIN');
  const confirmed=await client.query(`SELECT 1 FROM bookings WHERE trip_id=$1 AND rider_id=$2 AND status='CONFIRMED'`,[tripId,riderId]);
  if(confirmed.rowCount)throw Object.assign(new Error('Already has confirmed booking'),{status:409});
  const rule=await client.query('SELECT rank FROM priority_rules WHERE category=$1 AND enabled=true',[category]);
  if(!rule.rowCount)throw Object.assign(new Error('Unknown/disabled priority category'),{status:400});
  const inserted=await client.query(`INSERT INTO waitlist_entries(trip_id,rider_id,priority_category,priority_rank)
    VALUES($1,$2,$3,$4) ON CONFLICT(trip_id,rider_id) DO NOTHING RETURNING *`,[tripId,riderId,category,rule.rows[0].rank]);
  if(!inserted.rowCount)throw Object.assign(new Error('Already on waitlist'),{status:409});
  await client.query('COMMIT');return inserted.rows[0];
 }catch(e){await client.query('ROLLBACK');throw e;}finally{client.release();}
}
async function myEntry(tripId,riderId){
 const r=await pool.query(`SELECT w.*, (SELECT count(*)+1 FROM waitlist_entries x
  WHERE x.trip_id=w.trip_id AND x.status='WAITING'
  AND (x.priority_rank<w.priority_rank OR (x.priority_rank=w.priority_rank AND x.joined_at<w.joined_at))) AS position
  FROM waitlist_entries w WHERE w.trip_id=$1 AND w.rider_id=$2 AND w.status='WAITING'`,[tripId,riderId]);
 return r.rows[0]||null;
}
async function leave(tripId,riderId){
 const r=await pool.query(`UPDATE waitlist_entries SET status='LEFT',updated_at=now()
 WHERE trip_id=$1 AND rider_id=$2 AND status='WAITING' RETURNING *`,[tripId,riderId]);
 return r.rows[0]||null;
}
module.exports={join,myEntry,leave};
