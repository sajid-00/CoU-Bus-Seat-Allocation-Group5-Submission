const service=require('../services/allocation.service');
exports.me=async(req,res,next)=>{try{res.json(await service.myOffers(req.user.id));}catch(e){next(e)}};
exports.accept=async(req,res,next)=>{try{res.json(await service.respond(req.params.offerId,req.user.id,'ACCEPT'));}catch(e){if(e.status)return res.status(e.status).json({error:e.message});next(e)}};
exports.reject=async(req,res,next)=>{try{res.json(await service.respond(req.params.offerId,req.user.id,'REJECT'));}catch(e){if(e.status)return res.status(e.status).json({error:e.message});next(e)}};
exports.release=async(req,res,next)=>{try{res.status(201).json(await service.releaseSeat(req.params.tripId,req.body.seatId,req.user.id));}catch(e){if(e.status)return res.status(e.status).json({error:e.message});next(e)}};
