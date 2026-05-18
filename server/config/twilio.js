const twilio = require('twilio');

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const verifyServiceSid = process.env.TWILIO_VERIFY_SERVICE_SID;

let twilioClient = null;
let isTwilioConfigured = false;

// Gracefully handle missing credentials for local testing
if (accountSid && accountSid !== 'ACXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX' && authToken) {
  try {
    twilioClient = twilio(accountSid, authToken);
    isTwilioConfigured = true;
    console.log('[TWILIO] Client initialized successfully.');
  } catch (error) {
    console.error('[TWILIO ERROR] Initialization fault occurred:', error.message);
  }
} else {
  console.warn('[TWILIO WARNING] Credentials are not configured. Running in sandbox development fallback mode.');
}

/**
 * Triggers a 4 to 6-digit phone OTP via Twilio Verify Service.
 * @param {String} phone The 10-digit phone number with country prefix (e.g. +919876543210).
 * @returns {Promise<Object>} The verify verification status.
 */
const sendOTP = async (phone) => {
  if (!isTwilioConfigured) {
    console.log(`[TWILIO DEV-SANDBOX] [OTP SEND] Triggered fake SMS OTP to ${phone}. Standard code: '123456'`);
    return { status: 'pending', sid: 'sandbox_sid_verification_pending', localDeveloperFallback: true };
  }
  
  try {
    const verification = await twilioClient.verify.v2
      .services(verifyServiceSid)
      .verifications.create({ to: phone, channel: 'sms' });
    console.log(`[TWILIO] OTP sent successfully to ${phone}. Status:`, verification.status);
    return verification;
  } catch (error) {
    console.error(`[TWILIO ERROR] Failed to send OTP to ${phone}:`, error.message);
    throw error;
  }
};

/**
 * Validates a verification OTP code via Twilio Verify Service.
 * @param {String} phone The 10-digit phone number with country prefix.
 * @param {String} code The verification code entered by user.
 * @returns {Promise<Object>} The verification check status.
 */
const verifyOTP = async (phone, code) => {
  if (!isTwilioConfigured) {
    console.log(`[TWILIO DEV-SANDBOX] [OTP VERIFY] Verifying code ${code} for phone ${phone}.`);
    if (code === '123456' || code === '111111') {
      return { status: 'approved', valid: true, localDeveloperFallback: true };
    }
    return { status: 'failed', valid: false, localDeveloperFallback: true };
  }

  try {
    const verificationCheck = await twilioClient.verify.v2
      .services(verifyServiceSid)
      .verificationChecks.create({ to: phone, code: code });
    console.log(`[TWILIO] OTP check for ${phone} concluded. Status:`, verificationCheck.status);
    return verificationCheck;
  } catch (error) {
    console.error(`[TWILIO ERROR] Failed to verify OTP for ${phone}:`, error.message);
    throw error;
  }
};

/**
 * Sends a WhatsApp transactional message using the Twilio WhatsApp API.
 * @param {String} phone Recipient's phone with whatsapp: prefix (or clean number).
 * @param {String} messageText The body content.
 * @returns {Promise<Object>} The sent message statistics.
 */
const sendWhatsApp = async (phone, messageText) => {
  // Format phone to whatsapp:+91xxxxxxxxxx
  let formattedPhone = phone.startsWith('whatsapp:') ? phone : `whatsapp:${phone}`;
  const senderNumber = process.env.TWILIO_WHATSAPP_SENDER || 'whatsapp:+14155238886'; // Default Twilio Sandbox Number
  
  if (!isTwilioConfigured) {
    console.log(`[TWILIO DEV-SANDBOX] [WHATSAPP OUTBOX]\nTo: ${formattedPhone}\nMessage: ${messageText}`);
    return { sid: 'sandbox_whatsapp_sid_success', status: 'sent', localDeveloperFallback: true };
  }

  try {
    const message = await twilioClient.messages.create({
      from: senderNumber,
      to: formattedPhone,
      body: messageText,
    });
    console.log(`[TWILIO] WhatsApp outbound message sent to ${formattedPhone}. SID:`, message.sid);
    return message;
  } catch (error) {
    console.error(`[TWILIO ERROR] Failed to send WhatsApp message to ${formattedPhone}:`, error.message);
    throw error;
  }
};

/**
 * Sends a regular SMS message via Twilio Messaging API.
 * @param {String} phone Recipient's phone number with country prefix.
 * @param {String} messageText The body content.
 * @returns {Promise<Object>} The sent message details.
 */
const sendSMS = async (phone, messageText) => {
  const senderNumber = process.env.TWILIO_SMS_SENDER || '+12018842247'; // Default Twilio outbound number
  
  if (!isTwilioConfigured) {
    console.log(`[TWILIO DEV-SANDBOX] [SMS OUTBOX]\nTo: ${phone}\nMessage: ${messageText}`);
    return { sid: 'sandbox_sms_sid_success', status: 'sent', localDeveloperFallback: true };
  }

  try {
    const message = await twilioClient.messages.create({
      from: senderNumber,
      to: phone,
      body: messageText,
    });
    console.log(`[TWILIO] SMS outbound message sent to ${phone}. SID:`, message.sid);
    return message;
  } catch (error) {
    console.error(`[TWILIO ERROR] Failed to send SMS message to ${phone}:`, error.message);
    throw error;
  }
};

module.exports = {
  client: twilioClient,
  sendOTP,
  verifyOTP,
  sendWhatsApp,
  sendSMS,
};
