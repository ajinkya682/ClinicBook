import express from 'express';
import http from 'http';
import { Server as SocketServer } from 'socket.io';
import morgan from 'morgan';
import compression from 'compression';
import helmet from 'helmet';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import mongoose from 'mongoose';

import config from './config/config.js';
import apiRouter from './routes/index.js';
import socketHandler from './services/socket.js';
import errorHandler from './middleware/errorHandler.js';

// 1. Create Express application instance
const app = express();

// 2. Apply Global Middleware in the precise architected order

// A. Morgan Logger - First to log incoming requests immediately
if (config.nodeEnv === 'development') {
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
const clientOrigin = config.clientUrl || 'http://localhost:5173';
app.use(cors({
  origin: clientOrigin,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Accept'],
}));

// E. Body Parsers - express.json with 10MB upload payload bounds to prevent CPU-clogging exploits
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// F. Custom Cookie Parser Middleware
app.use((req, res, next) => {
  req.cookies = {};
  const cookieHeader = req.headers.cookie;
  if (cookieHeader) {
    cookieHeader.split(';').forEach((cookie) => {
      const parts = cookie.split('=');
      if (parts[0]) {
        req.cookies[parts[0].trim()] = parts.slice(1).join('=').trim();
      }
    });
  }
  next();
});

// G. NoSQL Injection Shield - Strip Mongo '$' and '.' operator prefixes from inputs
const sanitizeObject = (obj) => {
  if (obj instanceof Object) {
    for (const key in obj) {
      if (Object.prototype.hasOwnProperty.call(obj, key)) {
        if (key.startsWith('$') || key.includes('.')) {
          delete obj[key];
        } else {
          sanitizeObject(obj[key]);
        }
      }
    }
  }
  return obj;
};

const express5MongoSanitize = () => {
  return (req, res, next) => {
    if (req.body) sanitizeObject(req.body);
    if (req.query) sanitizeObject(req.query);
    if (req.params) sanitizeObject(req.params);
    next();
  };
};

app.use(express5MongoSanitize());

// H. HTTP Parameter Pollution Guard - Express 5 In-Place Query Sanitization Guard
const express5Hpp = (options = {}) => {
  const whitelist = options.whitelist || [];
  return (req, res, next) => {
    if (req.query) {
      const cleanQuery = {};
      for (const key in req.query) {
        if (Object.prototype.hasOwnProperty.call(req.query, key)) {
          const value = req.query[key];
          if (Array.isArray(value)) {
            if (whitelist.includes(key)) {
              cleanQuery[key] = value;
            } else {
              cleanQuery[key] = value[value.length - 1];
            }
          } else {
            cleanQuery[key] = value;
          }
        }
      }
      
      // Mutate in-place to avoid Express 5 read-only query setter exceptions
      for (const key in req.query) {
        if (Object.prototype.hasOwnProperty.call(req.query, key)) {
          delete req.query[key];
        }
      }
      for (const key in cleanQuery) {
        if (Object.prototype.hasOwnProperty.call(cleanQuery, key)) {
          req.query[key] = cleanQuery[key];
        }
      }
    }
    next();
  };
};

app.use(express5Hpp({
  whitelist: ['tags', 'specialization', 'slots', 'status', 'date', 'rating'],
}));

// 3. Apply Global Rate Limiting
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

// 4. Core Platform Health Route for Better Uptime & monitoring alerts
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    version: '1.0.0',
    services: {
      database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    },
  });
});

// 5. Register central routers with mapped path prefixes
app.use('/api', apiRouter);

// 6. Global Error Handling Middleware - Must be the final middleware to capture all upstream errors
app.use(errorHandler);

// 7. Instantiate RAW HTTP server & link Socket.io
const server = http.createServer(app);
const io = new SocketServer(server, {
  cors: {
    origin: clientOrigin,
    methods: ['GET', 'POST'],
    credentials: true,
  },
});

// Initialize Socket event handlers
socketHandler(io);

export { app, server, io };
export default { app, server, io };
