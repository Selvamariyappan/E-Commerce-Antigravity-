import asyncHandler from '../middleware/asyncHandler.js';
import Razorpay from 'razorpay';
import crypto from 'crypto';
import dotenv from 'dotenv';
dotenv.config();

const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// @desc    Create new order on Razorpay
// @route   POST /api/payment/create-order
// @access  Private
const createRazorpayOrder = asyncHandler(async (req, res) => {
    const options = {
        amount: req.body.amount * 100, // Amount in paise
        currency: 'INR',
        receipt: `receipt_order_${Date.now()}`,
    };

    try {
        const order = await razorpay.orders.create(options);
        res.json(order);
    } catch (error) {
        res.status(500);
        throw new Error(error);
    }
});

// @desc    Verify Razorpay Payment
// @route   POST /api/payment/verify-payment
// @access  Private
const verifyRazorpayPayment = asyncHandler(async (req, res) => {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    const sha = crypto.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET);
    sha.update(`${razorpay_order_id}|${razorpay_payment_id}`);
    const digest = sha.digest('hex');

    if (digest !== razorpay_signature) {
        res.status(400);
        throw new Error('Transaction is not legit!');
    }

    res.json({
        msg: 'success',
        orderId: razorpay_order_id,
        paymentId: razorpay_payment_id,
    });
});

// @desc    Get Razorpay Key ID
// @route   GET /api/payment/config/razorpay
// @access  Private
const getRazorpayKey = asyncHandler(async (req, res) => {
    res.send({ keyId: process.env.RAZORPAY_KEY_ID });
});

export { createRazorpayOrder, verifyRazorpayPayment, getRazorpayKey };
