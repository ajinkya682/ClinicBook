import express from 'express';
import authRouter from './authRoutes.js';
import leadRouter from './leadRoutes.js';
import blogRouter from './blogRoutes.js';

const router = express.Router();

// Register sub-routers
router.use('/auth', authRouter);
router.use('/leads', leadRouter);
router.use('/blog', blogRouter);

// Health Check Route (also accessible here)
router.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    version: '1.0.0',
  });
});

// Welcome Route
router.get('/', (req, res) => {
  res.json({
    message: 'Welcome to the ClinicBook Enterprise API Gateway.',
    status: 'operational',
    timestamp: new Date().toISOString(),
  });
});

// Fallback 404 Route for unmatched API calls
router.use((req, res, next) => {
  const error = new Error(`Endpoint not found - ${req.originalUrl}`);
  res.status(404);
  next(error);
});

export default router;
export { router };
