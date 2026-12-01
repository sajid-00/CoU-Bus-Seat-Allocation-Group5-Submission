const service=require('../services/priority.service');
exports.list=async(req,res,next)=>{try{res.json(await service.listRules());}catch(e){next(e)}};
exports.update=async(req,res,next)=>{try{
 const {rank,enabled=true}=req.body;
 if(!Number.isInteger(rank))return res.status(400).json({error:'rank must be integer'});
 res.json(await service.updateRule(req.params.category.toUpperCase(),rank,Boolean(enabled)));
}catch(e){next(e)}};
