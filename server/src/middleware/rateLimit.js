import rateLimit from 'express-rate-limit';
import redisClient from '../services/redis.js';

// Custom lightweight distributed store using our configured Redis service
class RedisRateLimitStore {
  constructor(prefix = 'rl:', windowMs = 15 * 60 * 1000) {
    this.prefix = prefix;
    this.windowMs = windowMs;
  }

  async increment(key) {
    const fullKey = `${this.prefix}${key}`;
    const hits = await redisClient.incr(fullKey);
    if (hits === 1) {
      await redisClient.pexpire(fullKey, this.windowMs);
    }
    const ttl = await redisClient.pttl(fullKey);
    return {
      totalHits: hits,
      resetTime: new Date(Date.now() + (ttl > 0 ? ttl : this.windowMs)),
    };
  }

  async decrement(key) {
    const fullKey = `${this.prefix}${key}`;
    await redisClient.decr(fullKey);
  }

  async resetKey(key) {
    const fullKey = `${this.prefix}${key}`;
    await redisClient.del(fullKey);
  }
}

// 1. Global Limiter - Allows 200 requests per 15 minutes
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
  standardHeaders: true,
  legacyHeaders: false,
  store: new RedisRateLimitStore('rl:global:', 15 * 60 * 1000),
  message: {
    success: false,
    code: 'TOO_MANY_REQUESTS',
    message: 'Too many requests from this IP address, please try again after 15 minutes.',
  },
});

// 2. Login Limiter - Allows 10 attempts per 15 minutes per IP
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  store: new RedisRateLimitStore('rl:login:', 15 * 60 * 1000),
  message: {
    success: false,
    code: 'LOGIN_RATE_LIMIT_EXCEEDED',
    message: 'Too many login attempts. Please try again after 15 minutes.',
  },
});

// 3. Upload Limiter - Allows 20 uploads per hour
const uploadLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  store: new RedisRateLimitStore('rl:upload:', 60 * 60 * 1000),
  message: {
    success: false,
    code: 'UPLOAD_RATE_LIMIT_EXCEEDED',
    message: 'Upload quota exceeded. You can upload up to 20 assets per hour.',
  },
});

// 4. AI Limiter - Allows 30 AI queries per hour for Free users
const aiLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  store: new RedisRateLimitStore('rl:ai:', 60 * 60 * 1000),
  message: {
    success: false,
    code: 'AI_RATE_LIMIT_EXCEEDED',
    message: 'AI assistant queries rate limit hit. Free tier allows 30 queries per hour.',
  },
});

export {
  globalLimiter,
  loginLimiter,
  uploadLimiter,
  aiLimiter,
};

export default {
  globalLimiter,
  loginLimiter,
  uploadLimiter,
  aiLimiter,
};
