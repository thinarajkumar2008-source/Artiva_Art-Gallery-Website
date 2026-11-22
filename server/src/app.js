import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import productRoutes from './routes/products.js';
import orderRoutes from './routes/orders.js';
import contactRoutes from './routes/contact.js';
import { checkDatabaseConnection } from './config/db.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());

// API Health Check & Info
app.get('/api/health', async (req, res) => {
  const dbStatus = await checkDatabaseConnection();
  res.json({
    status: 'online',
    appName: 'ARTIVA Backend API',
    database: dbStatus ? 'PostgreSQL Connected' : 'Local In-Memory Mode',
    timestamp: new Date().toISOString()
  });
});

// Routes
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/contact', contactRoutes);

// FAQ and Review APIs
app.get('/api/faq', (req, res) => {
  res.json({
    status: 'success',
    data: [
      {
        question: 'What makes ARTIVA handmade creations unique?',
        answer: 'Each piece is individually hand-formed, painted, and glazed by independent artists without mass molds.'
      },
      {
        question: 'What are active promotional coupon codes?',
        answer: 'Use ARTIVA10 for 10% off any order, or CREATIVE50 for ₹50 off orders over ₹499.'
      },
      {
        question: 'How are fragile clay sculptures packed?',
        answer: 'Packed in multi-layer shock-absorbent cushioning and rigid archival presentation boxes.'
      }
    ]
  });
});

app.get('/api/reviews', (req, res) => {
  res.json({
    status: 'success',
    count: 3,
    data: [
      { name: 'Aditi Sharma', rating: 5, comment: 'Breathtaking quality & detail! Arrived safely in an archival box.' },
      { name: 'Karan Mehra', rating: 5, comment: 'Authentic handmade masterpiece. Beautiful water-resistant glaze.' },
      { name: 'Siddharth V.', rating: 5, comment: 'The dragon charm and canvas exceeded expectations.' }
    ]
  });
});

// Fallback error handler
app.use((err, req, res, next) => {
  console.error('API Error:', err.message);
  res.status(500).json({ error: 'An unexpected internal error occurred.' });
});

// Start Server if run directly
if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, async () => {
    console.log(`🎨 ARTIVA API Server running on port ${PORT}`);
    const isDbReady = await checkDatabaseConnection();
    console.log(`📊 Database Status: ${isDbReady ? 'Connected to PostgreSQL' : 'Fallback Local Mode Active'}`);
  });
}

export default app;
