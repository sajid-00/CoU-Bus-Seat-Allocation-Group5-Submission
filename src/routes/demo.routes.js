const router=require('express').Router();const auth=require('../middleware/auth');const {requireAdmin}=require('../middleware/auth');const c=require('../controllers/offers.controller');
router.use(auth,requireAdmin);router.post('/trips/:tripId/release-seat',c.release);
module.exports=router;
