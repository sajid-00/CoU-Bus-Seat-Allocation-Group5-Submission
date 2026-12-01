const router=require('express').Router();
const auth=require('../middleware/auth');
const c=require('../controllers/offers.controller');
router.use(auth);
router.get('/me',c.me);
router.post('/:offerId/accept',c.accept);
router.post('/:offerId/reject',c.reject);
module.exports=router;




