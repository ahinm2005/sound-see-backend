const express = require('express');
const cors = require('cors');
require('dotenv').config();
const path = require('path');

// Database connection
const { sequelize } = require('./models');

// Route imports
const authRoutes = require('./routes/authRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Test database connection
const testDatabaseConnection = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connection established successfully.');

    // Sync models (use carefully in production)
    await sequelize.sync({ alter: false }); // Use { force: true } only in development to drop tables
    console.log('✅ Database synchronized');
  } catch (error) {
    console.error('❌ Unable to connect to the database:', error);
  }
};

// Basic route
app.get('/', (req, res) => {
  res.json({
    message: 'Sound See Backend API with Sequelize',
    version: '1.0.0',
    database: 'PostgreSQL with Sequelize ORM'
  });
});

// API Routes
app.use('/api/auth', authRoutes);

// 404 handler (fixed)
// 404 handler for Express
app.all('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});
    

// Error handling middleware
app.use((error, req, res, next) => {
  console.error('Error:', error);
  res.status(500).json({
    success: false,
    message: 'Internal server error'
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, async () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV}`);
  await testDatabaseConnection();
});
