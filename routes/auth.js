const express = require('express');
const jwt = require('jsonwebtoken');
const db = require('../data/db');

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'ahbangles_secret_jwt_key_2026';

// Admin / User Login
router.post('/login', (req, res) => {
  try {
    const { email, password, role } = req.body;
    if (!email || !password) {
      return res.status(400).json({ success: false, error: 'Email and password are required' });
    }

    // Check if Admin
    const admin = db.findAdmin(email, password);
    if (admin) {
      const token = jwt.sign(
        { id: admin.id, email: admin.email, role: 'admin', name: admin.name },
        JWT_SECRET,
        { expiresIn: '7d' }
      );
      return res.json({
        success: true,
        user: {
          id: admin.id,
          name: admin.name,
          email: admin.email,
          role: 'admin',
          phone: admin.phone
        },
        token
      });
    }

    // If customer login
    if (role !== 'admin') {
      // Allow user login or customer demo
      const token = jwt.sign(
        { id: 'user-' + Date.now(), email, role: 'customer', name: email.split('@')[0] },
        JWT_SECRET,
        { expiresIn: '7d' }
      );
      return res.json({
        success: true,
        user: {
          id: 'user-' + Date.now(),
          name: email.split('@')[0],
          email,
          role: 'customer'
        },
        token
      });
    }

    return res.status(401).json({
      success: false,
      error: 'Invalid credentials. For admin access use kpramod0207@gmail.com / pramuharshu@123'
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Register
router.post('/register', (req, res) => {
  try {
    const { name, email, password, mobile } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ success: false, error: 'Name, email and password are required' });
    }
    const token = jwt.sign(
      { id: 'cust-' + Date.now(), email, role: 'customer', name },
      JWT_SECRET,
      { expiresIn: '7d' }
    );
    res.status(201).json({
      success: true,
      user: {
        id: 'cust-' + Date.now(),
        name,
        email,
        mobile: mobile || '',
        role: 'customer'
      },
      token
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
