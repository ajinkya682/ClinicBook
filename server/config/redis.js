const Redis = require('ioredis');

const redisUrl = process.env.REDIS_URL || 'redis://127.0.0.1:6379';

console.log(`[REDIS] Initializing connection to Redis server at ${redisUrl}...`);

// Create Redis client instance
const redisClient = new Redis(redisUrl, {
  maxRetriesPerRequest: null, // Critical to avoid crashing background job workers on disconnect
  retryStrategy(times) {
    const delay = Math.min(times * 100, 3000);
    console.warn(`[REDIS WARNING] Lost connection. Reconnecting in ${delay}ms... (Attempt ${times})`);
    return delay;
  }
});

// Event listeners for Redis client
redisClient.on('connect', () => {
  console.log('[REDIS] Client connecting to Redis host...');
});

redisClient.on('ready', () => {
  console.log('[REDIS] Successful connection to Redis server. Host ready for cache transactions.');
});

redisClient.on('error', (err) => {
  console.error(`[REDIS ERROR] Connection or processing fault occurred: ${err.message}`);
});

redisClient.on('close', () => {
  console.warn('[REDIS WARNING] Connection closed.');
});

module.exports = redisClient;
