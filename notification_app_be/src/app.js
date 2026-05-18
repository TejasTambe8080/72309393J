/**
 * Express App Setup
 * Main application configuration and middleware
 */

const express = require('express');
const cors = require('cors');
const logger = require('./utils/logger');

const app = express();

// ✅ CORS Configuration
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

// ✅ Request body parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ✅ Request logging middleware
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    logger.info({
      method: req.method,
      path: req.path,
      status: res.statusCode,
      duration: `${duration}ms`,
    }, `${req.method} ${req.path}`);
  });
  next();
});

// ✅ Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'Server is running',
    timestamp: new Date().toISOString(),
  });
});

// ✅ API Routes
const notificationRoutes = require('./routes/notification');
const authRoutes = require('./routes/auth');
app.use('/api/notifications', notificationRoutes);
app.use('/api/auth', authRoutes);

// ✅ 404 handler
app.use((req, res) => {
  logger.warn({ method: req.method, path: req.path }, 'Route not found');
  res.status(404).json({
    success: false,
    error: 'Route not found',
  });
});

// ✅ Global error handler
app.use((err, req, res, next) => {
  logger.error({
    error: err.message,
    stack: err.stack,
    path: req.path,
  }, 'Unhandled error');

  res.status(err.status || 500).json({
    success: false,
    error: process.env.NODE_ENV === 'production'
      ? 'Internal server error'
      : err.message || 'Internal server error',
  });
});

const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

module.exports = { app, prisma };
