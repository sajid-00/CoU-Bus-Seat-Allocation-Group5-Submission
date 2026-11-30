const router=require('express').Router();
const auth=require('../middleware/auth');
const c=require('../controllers/waitlist.controller');
router.use(auth);
router.post('/trips/:tripId/waitlist',c.join);
router.get('/trips/:tripId/waitlist/me',c.me);
router.delete('/trips/:tripId/waitlist/me',c.leave);
module.exports=router;
