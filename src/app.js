
const express = require('express');
const mongoose = require('mongoose');
const taskRoutes = require('./routes/tasks');
const connectDB = require('./db');
const { notFound, errorHandler } = require('./middleware/errorHandler');

const app = express();

app.use(express.json());

// Health check: does not touch the database
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    app: 'Task Management API',
    version: '1.0.0',
    message: 'API is running successfully',
    uptime: process.uptime(),
    db: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
  });
});

// Connect to MongoDB only when running on Vercel
if (process.env.VERCEL === '1') {
  app.use('/api/tasks', async (req, res, next) => {
    try {
      await connectDB();
      next();
    } catch (error) {
      next(error);
    }
  });
}

app.use('/api/tasks', taskRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
