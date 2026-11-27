const express = require('express');
const crypto = require('crypto');
const Razorpay = require('razorpay');
const db = require('../data/db');

const router = express.Router();

const KEY_ID = process.env.RAZORPAY_KEY_ID || 'rzp_test_AHBanglesDemo';
const KEY_SECRET = process.env.RAZORPAY_KEY_SECRET || 'ahbangles_secret_key_demo';

let razorpayInstance = null;
try {
  razorpayInstance = new Razorpay({
    key_id: KEY_ID,
    key_secret: KEY_SECRET
  });
} catch (e) {
  console.log('Razorpay initialized in fallback simulation mode:', e.message);
}

// Create Razorpay Order
router.post('/create-order', async (req, res) => {
  try {
    const { amount, currency = 'INR', receipt, notes } = req.body;
    if (!amount || amount <= 0) {
      return res.status(400).json({ error: 'Valid amount is required' });
    }

    const amountInPaise = Math.round(Number(amount) * 100);

    // If active Razorpay key configured and not placeholder, try real API
    if (process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET && razorpayInstance) {
      try {
        const order = await razorpayInstance.orders.create({
          amount: amountInPaise,
          currency,
          receipt: receipt || `rcpt_${Date.now()}`,
          notes: notes || { business: 'AHBangles' }
        });
        return res.json({
          orderId: order.id,
          amount: order.amount,
          currency: order.currency,
          keyId: KEY_ID,
          isSimulation: false
        });
      } catch (err) {
        console.warn('Razorpay live API call failed, falling back to simulated order:', err.message);
      }
    }

    // Standardized Simulated Razorpay Order
    const simulatedOrderId = `order_${crypto.randomBytes(8).toString('hex')}`;
    return res.json({
      orderId: simulatedOrderId,
      amount: amountInPaise,
      currency,
      keyId: KEY_ID,
      isSimulation: true,
      message: 'Razorpay Sandbox Test Mode'
    });
  } catch (error) {
    console.error('Error creating Razorpay order:', error);
    res.status(500).json({ error: 'Failed to initiate payment' });
  }
});

// Verify Payment Signature
router.post('/verify', (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, orderDetails } = req.body;

    if (!razorpay_order_id || !razorpay_payment_id) {
      return res.status(400).json({ success: false, error: 'Missing payment details' });
    }

    // Verify signature if signature is provided
    let isSignatureValid = false;
    if (razorpay_signature) {
      const generatedSignature = crypto
        .createHmac('sha256', KEY_SECRET)
        .update(`${razorpay_order_id}|${razorpay_payment_id}`)
        .digest('hex');
      isSignatureValid = (generatedSignature === razorpay_signature);
    }

    // In sandbox test mode or valid signature, accept
    const isSuccess = isSignatureValid || !process.env.RAZORPAY_KEY_SECRET;

    if (isSuccess) {
      let createdOrder = null;
      if (orderDetails) {
        createdOrder = db.createOrder({
          ...orderDetails,
          paymentStatus: 'Paid',
          paymentMethod: orderDetails.paymentMethod || 'Razorpay (Online Payment)',
          razorpayOrderId: razorpay_order_id,
          razorpayPaymentId: razorpay_payment_id
        });
      }

      return res.json({
        success: true,
        message: 'Payment verified and confirmed successfully!',
        order: createdOrder,
        paymentId: razorpay_payment_id
      });
    } else {
      return res.status(400).json({
        success: false,
        error: 'Invalid payment signature. Verification failed.'
      });
    }
  } catch (error) {
    console.error('Error verifying payment:', error);
    res.status(500).json({ success: false, error: 'Payment verification failed' });
  }
});

module.exports = router;
