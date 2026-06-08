const { Router } = require('express');

const auth =require('../middlewares/auth');

const validate =require('../middlewares/validate');

const {createDonationSchema} = require('../validations/donationValidation');

const donationController =require('../controllers/donationController');
const validateKashierHash = require('../middlewares/validateKashierHash');
const restrictTo = require('../middlewares/restrictTo');
const router = Router();

router.post('/', auth, validate(createDonationSchema), donationController.createDonation);
router.post('/webhook',validateKashierHash,donationController.handleWebhook);
router.get('/',auth,donationController.listMyDonations);
router.get('/all',auth,restrictTo('admin'), donationController.listAllDonations);
module.exports = router;