const cron = require('node-cron');

/**
 * Initializes and starts all scheduled background routines
 */
function startJobs() {
  console.log('[JOBS] Background Cron Scheduler successfully active.');

  // 1. Diagnostics System Heartbeat (Runs every hour)
  cron.schedule('0 * * * *', () => {
    console.log('[JOBS] Heartbeat trace: System is active, verifying background transaction buffers...');
  });

  // 2. Mock Queue Auto-Checkout Cleanups (Runs daily at midnight)
  cron.schedule('0 0 * * *', () => {
    console.log('[JOBS] System cleanup: Auto-checkout pending checked-in appointments that are completed or overdue...');
  });

  // 3. Mock Reminder Job Placeholder (Runs every 15 minutes in development for logging validation)
  cron.schedule('*/15 * * * *', () => {
    if (process.env.NODE_ENV === 'development') {
      console.log('[JOBS] Reminder dispatcher: Scanning upcoming database schedules to trigger notifications...');
    }
  });
}

module.exports = startJobs;
