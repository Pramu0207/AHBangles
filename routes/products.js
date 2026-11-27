const express = require('express');
const db = require('../data/db');

const router = express.Router();

// GET all products with filtering & search
router.get('/', (req, res) => {
  try {
    const filters = req.query;
    const products = db.getProducts(filters);
    res.json({
      success: true,
      count: products.length,
      products
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET product by ID
router.get('/:id', (req, res) => {
  try {
    const product = db.getProductById(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, error: 'Product not found' });
    }
    res.json({ success: true, product });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST new product (Admin)
router.post('/', (req, res) => {
  try {
    const { name, category, price } = req.body;
    if (!name || !category || !price) {
      return res.status(400).json({ success: false, error: 'Name, Category, and Price are required' });
    }

    const newProduct = db.addProduct(req.body);
    res.status(201).json({
      success: true,
      message: 'Product added successfully to AHBangles catalog',
      product: newProduct
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// PUT update product (Admin)
router.put('/:id', (req, res) => {
  try {
    const updated = db.updateProduct(req.params.id, req.body);
    if (!updated) {
      return res.status(404).json({ success: false, error: 'Product not found' });
    }
    res.json({
      success: true,
      message: 'Product updated successfully',
      product: updated
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// DELETE product (Admin)
router.delete('/:id', (req, res) => {
  try {
    const success = db.deleteProduct(req.params.id);
    if (!success) {
      return res.status(404).json({ success: false, error: 'Product not found' });
    }
    res.json({
      success: true,
      message: 'Product deleted successfully'
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
