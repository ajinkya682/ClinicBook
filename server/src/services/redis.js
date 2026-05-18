import Redis from 'ioredis';
import config from '../config/config.js';

let redisClient;

try {
  const REDIS_CONNECTION_URL = config.redis.url || 'redis://127.0.0.1:6379';
  console.log(`[REDIS] Initializing connection to Redis server at ${REDIS_CONNECTION_URL}...`);

  redisClient = new Redis(REDIS_CONNECTION_URL, {
    maxRetriesPerRequest: null, // Critical flag to prevent crash loops under persistent connection drops
    retryStrategy(times) {
      // dynamic delay calculations up to 3000ms limit
      const delay = Math.min(times * 100, 3000);
      console.warn(`[REDIS WARNING] Lost connection. Reconnecting in ${delay}ms... (Attempt ${times})`);
      return delay;
    },
  });

  redisClient.on('connect', () => {
    console.log('[REDIS] Socket successfully connected to Redis host.');
  });

  redisClient.on('ready', () => {
    console.log('[REDIS] Server cache system successfully ready and initialized.');
  });

  redisClient.on('error', (error) => {
    console.error('[REDIS ERROR] Connection or processing fault occurred:', error.message);
  });

  redisClient.on('close', () => {
    console.warn('[REDIS WARNING] Connection closed.');
  });

} catch (e) {
  console.error('[REDIS CRITICAL ERROR] Instantiation failed:', e.message);
  
  // Custom mock object to prevent crash loops when redis fails entirely
  redisClient = {
    get: async () => null,
    set: async () => 'OK',
    del: async () => 1,
    status: 'failed',
    on: () => {},
  };
}

export default redisClient;
export { redisClient };
