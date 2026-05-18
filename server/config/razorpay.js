const Razorpay = require('razorpay');

const keyId = process.env.RAZORPAY_KEY_ID;
const keySecret = process.env.RAZORPAY_KEY_SECRET;

let razorpayInstance = null;
let isRazorpayConfigured = false;

if (keyId && keyId !== 'rzp_test_yourkeyid' && keySecret) {
  try {
    razorpayInstance = new Razorpay({
      key_id: keyId,
      key_secret: keySecret,
    });
    isRazorpayConfigured = true;
    console.log('[RAZORPAY] Client initialized successfully.');
  } catch (error) {
    console.error('[RAZORPAY ERROR] Initialization fault occurred:', error.message);
  }
} else {
  console.warn('[RAZORPAY WARNING] Credentials are not configured. Running in local sandbox checkout mode.');
}

module.exports = razorpayInstance;
