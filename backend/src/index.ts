import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import storesRoutes from './routes/stores';
import promotionsRoutes from './routes/promotions';
import contactsRoutes from './routes/contacts';
import newsletterRoutes from './routes/newsletter';
import adminRoutes from './routes/admin';
import contentRoutes from './routes/content';
import vacanciesRoutes from './routes/vacancies';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/stores', storesRoutes);
app.use('/api/promotions', promotionsRoutes);
app.use('/api/contacts', contactsRoutes);
app.use('/api/newsletter', newsletterRoutes);
app.use('/api/content', contentRoutes);
app.use('/api/vacancies', vacanciesRoutes);
app.use('/api/admin', adminRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'УДОМА API is running' });
});

// Test database connection (optional - will use fallback data if fails)
import pool from './database/connection';

pool.getConnection()
  .then((connection) => {
    console.log('✅ Database connected successfully');
    connection.release();
    
    // Start server
    app.listen(PORT, () => {
      console.log(`🚀 Backend server running on http://localhost:${PORT}`);
      console.log(`📡 API endpoints available at http://localhost:${PORT}/api`);
    });
  })
  .catch((error) => {
    console.warn('⚠️  Database connection failed:', error.message);
    console.warn('📦 Using fallback data from memory');
    console.warn('💡 To enable database:');
    console.warn('   1. Install and start MySQL');
    console.warn('   2. Run: npm run init-db');
    console.warn('   3. Configure backend/.env with correct credentials');
    
    // Start server anyway with fallback data
    app.listen(PORT, () => {
      console.log(`🚀 Backend server running on http://localhost:${PORT} (fallback mode)`);
      console.log(`📡 API endpoints available at http://localhost:${PORT}/api`);
    });
  });
