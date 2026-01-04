import express from 'express';
import {
    createRazorpayOrder,
    verifyRazorpayPayment,
    getRazorpayKey
} from '../controllers/paymentController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/create-order').post(protect, createRazorpayOrder);
router.route('/verify-payment').post(protect, verifyRazorpayPayment);
router.route('/config/razorpay').get(protect, getRazorpayKey);

export default router;
