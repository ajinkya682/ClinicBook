// 1. Load Environment Variables first to ensure availability in other modules
require('dotenv').config();

const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const morgan = require('morgan');
const compression = require('compression');
const helmet = require('helmet');
const cors = require('cors');
const mongoSanitize = require('express-mongo-sanitize');
const hpp = require('hpp');
const rateLimit = require('express-rate-limit');

// 2. Import Database & Caching connect configurations
const connectDB = require('./config/database');
const redisClient = require('./config/redis');

// 3. Import Routing & Event Coordinator modules
const apiRouter = require('./routes/index');
const socketHandler = require('./config/socket');
const startJobs = require('./jobs/index');

// 4. Create Express application instance
const app = express();

// 5. Apply Global Middleware in the precise architected order

// A. Morgan Logger - First to log incoming requests immediately
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
} else {
  app.use(morgan('combined'));
}

// B. Response Compression - Compress payloads early in pipeline
app.use(compression());

// C. Helmet Security Headers - With custom CSP mapping external resources (Sentry, Razorpay, Google Maps)
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: [
        "'self'", 
        "'unsafe-inline'", 
        "https://checkout.razorpay.com", 
        "https://maps.googleapis.com", 
        "https://js.sentry-cdn.com"
      ],
      styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
      imgSrc: [
        "'self'", 
        "data:", 
        "https://res.cloudinary.com", 
        "https://maps.gstatic.com", 
        "https://maps.googleapis.com"
      ],
      connectSrc: [
        "'self'", 
        "wss://*.socket.io", 
        "https://api.razorpay.com", 
        "https://maps.googleapis.com", 
        "https://*.sentry.io"
      ],
      frameSrc: ["'self'", "https://api.razorpay.com", "https://checkout.razorpay.com"],
      fontSrc: ["'self'", "https://fonts.gstatic.com"],
    },
  },
}));

// D. CORS Configuration - Crucial with allowed VITE CLIENT_URL and credentials enabled for rotated HTTPOnly cookies
const clientOrigin = process.env.CLIENT_URL || 'http://localhost:5173';
app.use(cors({
  origin: clientOrigin,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Accept'],
}));

// E. Body Parsers - express.json with 10MB upload payload bounds to prevent CPU-clogging exploits
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// F. NoSQL Injection Shield - Strip Mongo '$' and '.' operator prefixes from inputs
app.use(mongoSanitize());

// G. HTTP Parameter Pollution Guard - Strip duplicate query parameters, whitelisting legit arrays
app.use(hpp({
  whitelist: ['tags', 'specialization', 'slots', 'status', 'date', 'rating'],
}));

// 6. Apply Global Redis-Backed Rate Limiting
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 Minutes
  max: 200, // Limit each IP to 200 requests per windowMs
  standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
  legacyHeaders: false, // Disable the `X-RateLimit-*` headers
  message: {
    error: 'Too many requests from this IP, please try again after 15 minutes.',
  },
});
app.use(globalLimiter);

// 7. Core Platform Health Route for Better Uptime & monitoring alerts
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    version: '1.0.0',
    services: {
      database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
      redis: redisClient.status === 'ready' ? 'connected' : 'disconnected',
    },
  });
});

// 8. Register central routers with mapped path prefixes
app.use('/api', apiRouter);

// 9. Global Error Handling Middleware - Must be the final middleware to capture all upstream errors
app.use((err, req, res, next) => {
  console.error('[SERVER CRITICAL ERROR] Unhandled system error caught:', err.stack);
  
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode).json({
    success: false,
    message: err.message || 'An internal platform error occurred. Please contact support.',
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined,
  });
});

// 10. Instantiate RAW HTTP server & link Socket.io
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: clientOrigin,
    methods: ['GET', 'POST'],
    credentials: true,
  },
});

// Initialize Socket event handlers
socketHandler(io);

// Helper to export mongoose globally
const mongoose = require('mongoose');

// 11. Async Connection Lifecycle bootstrappers
const startServer = async () => {
  try {
    // A. Connect to MongoDB Atlas and Seed database
    console.log('[DB] Connecting to MongoDB...');
    await connectDB();

    // B. Verify Redis cache availability
    if (redisClient.status !== 'ready') {
      console.warn('[REDIS WARNING] Server starting while Redis is still establishing connection...');
    }

    // C. Initialize Cron Scheduler Engines
    startJobs();

    // D. Start HTTP Server Listening
    const port = process.env.PORT || 5000;
    server.listen(port, () => {
      console.log(`[SERVER ACTIVE] ClinicBook Enterprise Core operational on port ${port} in [${process.env.NODE_ENV || 'development'}] mode.`);
    });
  } catch (error) {
    console.error('[SERVER CRITICAL ERROR] Bootstrapping failed during server startup:', error.message);
    process.exit(1);
  }
};

// Initiate startup
startServer();

// Export Socket.io instance for controller hooks
module.exports = { app, server, io };
