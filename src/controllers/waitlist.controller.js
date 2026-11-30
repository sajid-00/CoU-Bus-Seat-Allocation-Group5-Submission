const service=require('../services/waitlist.service');
exports.join=async(req,res,next)=>{try{
 const category=(req.body.priorityCategory||'GENERAL').toUpperCase();
 const entry=await service.join(req.params.tripId,req.user.id,category);
 res.status(201).json(entry);
}catch(e){if(e.status)return res.status(e.status).json({error:e.message});next(e)}};
exports.me=async(req,res,next)=>{try{
 const entry=await service.myEntry(req.params.tripId,req.user.id);
 if(!entry)return res.status(404).json({error:'Waitlist entry not found'});
 res.json(entry);
}catch(e){next(e)}};
exports.leave=async(req,res,next)=>{try{
 const entry=await service.leave(req.params.tripId,req.user.id);
 if(!entry)return res.status(404).json({error:'Active waitlist entry not found'});
 res.json({message:'Left waitlist',entry});
}catch(e){next(e)}};
