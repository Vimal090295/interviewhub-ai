const express = require('express');
const healthRoutes = require('./routes/health.routes');

const app = express();

app.use(express.json());

app.use('/api/v1/health', healthRoutes);

app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Welcome to InterviewHub AI API',
  });
});

module.exports = app;
