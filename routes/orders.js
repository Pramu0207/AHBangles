const express = require('express');
const db = require('../data/db');

const router = express.Router();

// GET all orders (Admin)
router.get('/', (req, res) => {
  try {
    const filters = req.query;
    const orders = db.getOrders(filters);
    res.json({ success: true, count: orders.length, orders });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET track order by Order ID, mobile, or tracking number
router.get('/track/:term', (req, res) => {
  try {
    const term = req.params.term;
    const order = db.getOrderByTracking(term);
    if (!order) {
      return res.status(404).json({
        success: false,
        error: `No order found matching "${term}". Please verify your Order ID (e.g. AHB-ORD-849201) or 10-digit mobile number.`
      });
    }
    res.json({ success: true, order });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST create order (COD or Direct)
router.post('/', (req, res) => {
  try {
    const { customer, items, total } = req.body;
    if (!customer || !customer.name || !customer.mobile || !customer.address) {
      return res.status(400).json({
        success: false,
        error: 'Complete customer name, mobile, and delivery address are required'
      });
    }
    if (!items || !items.length) {
      return res.status(400).json({
        success: false,
        error: 'Cart items cannot be empty'
      });
    }

    const order = db.createOrder(req.body);
    res.status(201).json({
      success: true,
      message: 'Order placed successfully!',
      order
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// PUT update order status (Admin)
router.put('/:orderId/status', (req, res) => {
  try {
    const { orderId } = req.params;
    const { status, trackingNumber, courierPartner, paymentStatus, note } = req.body;

    if (!status) {
      return res.status(400).json({ success: false, error: 'Status is required' });
    }

    const validStatuses = [
      'Order Placed',
      'Payment Successful',
      'Processing',
      'Packed',
      'Shipped',
      'Out for Delivery',
      'Delivered',
      'Cancelled'
    ];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        error: `Invalid status. Must be one of: ${validStatuses.join(', ')}`
      });
    }

    const updated = db.updateOrderStatus(orderId, status, {
      trackingNumber,
      courierPartner,
      paymentStatus,
      note
    });

    if (!updated) {
      return res.status(404).json({ success: false, error: 'Order not found' });
    }

    res.json({
      success: true,
      message: `Order status updated to "${status}"`,
      order: updated
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
