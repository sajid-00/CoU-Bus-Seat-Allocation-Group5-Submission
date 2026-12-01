const router=require('express').Router();
const auth=require('../middleware/auth');
const {requireAdmin}=require('../middleware/auth');
const c=require('../controllers/priority.controller');
router.use(auth,requireAdmin);
router.get('/rules',c.list);
router.put('/rules/:category',c.update);
module.exports=router;
