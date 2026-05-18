// Core running/listening file for ClinicBook Platform Express Server
import { server } from './src/app.js';
import { connectDB } from './src/config/database.js';
import { redisClient } from './src/services/redis.js';
import { startJobs } from './src/jobs/index.js';
import { config } from './src/config/config.js';

const startServer = async () => {
  try {
    // 1. Connect to MongoDB Atlas and Seed database
    console.log('[DB] Connecting to MongoDB...');
    await connectDB();

    // 2. Verify Redis cache availability
    if (redisClient.status !== 'ready' && redisClient.status !== 'connecting') {
      console.warn('[REDIS WARNING] Server starting while Redis is still establishing connection...');
    }

    // 3. Initialize Cron Scheduler Engines
    startJobs();

    // 4. Start HTTP Server Listening
    const port = config.port || 5000;
    server.listen(port, () => {
      console.log(`[SERVER ACTIVE] ClinicBook Enterprise Core operational on port ${port} in [${config.nodeEnv || 'development'}] mode.`);
    });
  } catch (error) {
    console.error('[SERVER CRITICAL ERROR] Bootstrapping failed during server startup:', error.message);
    process.exit(1);
  }
};

// Initiate startup
startServer();
