import Razorpay from 'razorpay';
import config from '../config/config.js';
import crypto from 'crypto';

const keyId = config.razorpay.keyId;
const keySecret = config.razorpay.keySecret;

let razorpayInstance = null;
let isRazorpayConfigured = false;

if (keyId && keySecret) {
  try {
    razorpayInstance = new Razorpay({
      key_id: keyId,
      key_secret: keySecret,
    });
    isRazorpayConfigured = true;
    console.log('[RAZORPAY] Payment transaction portal successfully initialized.');
  } catch (error) {
    console.error('[RAZORPAY ERROR] Initialization fault occurred:', error.message);
  }
} else {
  console.warn('[RAZORPAY WARNING] Key parameters missing. Checkout forms will operate in simulated test sandbox.');
}

/**
 * Generates an checkout transaction order inside Razorpay systems
 * @param {Number} amount Raw transaction value in INR (e.g. 499)
 * @param {String} receipt Unique local database identifier link
 * @param {String} currency Unified currency string. Defaults to 'INR'
 * @returns {Promise<Object>} The generated checkout parameters
 */
const createPaymentOrder = async (amount, receipt, currency = 'INR') => {
  // Razorpay processes values in subunit integers (paise for INR). 1 INR = 100 paise
  const subunitAmount = Math.round(amount * 100);

  if (!isRazorpayConfigured) {
    console.log(`[RAZORPAY DEV-SANDBOX] [CREATE ORDER] Receipt: '${receipt}' Value: ${subunitAmount} subunit.`);
    return {
      id: `order_sandbox_${Date.now()}`,
      entity: 'order',
      amount: subunitAmount,
      amount_paid: 0,
      amount_due: subunitAmount,
      currency: currency,
      receipt: receipt,
      status: 'created',
      attempts: 0,
      created_at: Math.floor(Date.now() / 1000),
      localDeveloperFallback: true,
    };
  }

  try {
    const order = await razorpayInstance.orders.create({
      amount: subunitAmount,
      currency: currency,
      receipt: receipt,
      payment_capture: 1, // Automatically capture successful transactions immediately
    });
    console.log(`[RAZORPAY] Created order successfully: ${order.id}`);
    return order;
  } catch (error) {
    console.error('[RAZORPAY ERROR] Order creation failed:', error.message);
    throw error;
  }
};

/**
 * Secures order validations by hashing payload parameters and matching headers
 * @param {String} orderId Razorpay checkout order ID reference
 * @param {String} paymentId Razorpay payment transaction signature
 * @param {String} signature The secure hash response returned from client
 * @returns {Boolean} Verification confirmation matching boolean
 */
const verifyPaymentSignature = (orderId, paymentId, signature) => {
  if (!isRazorpayConfigured || orderId.startsWith('order_sandbox_')) {
    console.log('[RAZORPAY DEV-SANDBOX] [VERIFY SIGNATURE] Auto-approving sandbox transaction signature.');
    return true;
  }

  try {
    const text = `${orderId}|${paymentId}`;
    const generatedSignature = crypto
      .createHmac('sha256', keySecret)
      .update(text)
      .digest('hex');

    const isValid = generatedSignature === signature;
    console.log('[RAZORPAY] Payment signature verification result:', isValid ? 'SUCCESS' : 'FAILED');
    return isValid;
  } catch (error) {
    console.error('[RAZORPAY ERROR] Signature calculation faulted:', error.message);
    return false;
  }
};

export {
  createPaymentOrder,
  verifyPaymentSignature,
  isRazorpayConfigured,
  razorpayInstance as client,
};
export default {
  createPaymentOrder,
  verifyPaymentSignature,
  isRazorpayConfigured,
  client: razorpayInstance,
};
