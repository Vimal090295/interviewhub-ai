import express from 'express';
import healthRoutes from './routes/health.routes.js';

const app = express();

app.use(express.json());

app.use('/api/v1/health', healthRoutes);

app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Welcome to InterviewHub AI API',
  });
});

export default app;
