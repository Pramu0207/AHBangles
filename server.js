require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const mongoose = require('mongoose');

const db = require('./data/db');
const productsRouter = require('./routes/products');
const ordersRouter = require('./routes/orders');
const paymentRouter = require('./routes/payment');
const couponsRouter = require('./routes/coupons');
const authRouter = require('./routes/auth');
const adminRouter = require('./routes/admin');
const uploadRouter = require('./routes/upload');

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB if MONGODB_URI is provided
if (process.env.MONGODB_URI) {
  mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('🍃 Connected to MongoDB cluster successfully'))
    .catch(err => console.log('MongoDB connection note (using robust persistent file DB):', err.message));
} else {
  console.log('📦 Using persistent local JSON database (MongoDB compatible, zero configuration needed)');
}

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Ensure upload directory exists
const uploadDir = path.join(__dirname, 'assets', 'uploads');
try {
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }
} catch (e) {
  // Silent catch
}

// Serve static assets
app.use('/assets', express.static(path.join(__dirname, 'assets')));
app.use(express.static(path.join(__dirname, 'public')));

// API Routes
app.use('/api/products', productsRouter);
app.use('/api/orders', ordersRouter);
app.use('/api/payment', paymentRouter);
app.use('/api/coupons', couponsRouter);
app.use('/api/auth', authRouter);
app.use('/api/admin', adminRouter);
app.use('/api/upload', uploadRouter);

// Reviews API
app.get('/api/reviews', (req, res) => {
  res.json({ success: true, reviews: db.getReviews() });
});

app.post('/api/reviews', (req, res) => {
  const review = db.addReview(req.body);
  res.status(201).json({ success: true, review });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    store: 'AHBangles',
    tagline: 'Every Bangle Tells a Beautiful Story.',
    owner: 'Sindhu Arun',
    whatsapp: '+91 8618836558',
    productsCount: db.getProducts().length,
    ordersCount: db.getOrders().length
  });
});

// Single Page Application Fallback (Express 5 compatible)
app.use((req, res, next) => {
  if (req.method === 'GET' && !req.path.startsWith('/api')) {
    const indexPath = path.join(__dirname, 'public', 'index.html');
    if (fs.existsSync(indexPath)) {
      return res.sendFile(indexPath);
    }
  }
  next();
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({ success: false, error: err.message || 'Internal Server Error' });
});

const server = app.listen(PORT, () => {
  console.log(`
╔═══════════════════════════════════════════════════════════════╗
║                      ✨ AHBangles ✨                           ║
║             "Every Bangle Tells a Beautiful Story"            ║
╠═══════════════════════════════════════════════════════════════╣
║ 📍 Store Location: Doddabommasandra, Bengaluru, Karnataka    ║
║ 👤 Owner: Sindhu Arun                                         ║
║ 📱 WhatsApp: +91 8618836558                                   ║
║ 🚀 Server running at: http://localhost:${PORT}                  ║
║ 🛍️ Storefront URL:    http://localhost:${PORT}/                 ║
║ ⚙️ Admin Dashboard:   http://localhost:${PORT}/#admin           ║
╚═══════════════════════════════════════════════════════════════╝
  `);
});

module.exports = server;
