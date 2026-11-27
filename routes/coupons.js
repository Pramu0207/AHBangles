const express = require('express');
const db = require('../data/db');

const router = express.Router();

router.post('/apply', (req, res) => {
  try {
    const { code, cartTotal } = req.body;
    const result = db.validateCoupon(code, Number(cartTotal) || 0);
    if (!result.valid) {
      return res.status(400).json({ success: false, message: result.message });
    }
    res.json({
      success: true,
      coupon: result.coupon,
      discountAmount: result.discountAmount,
      message: result.message
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

router.get('/', (req, res) => {
  res.json({
    success: true,
    coupons: db.data.coupons
  });
});

module.exports = router;
