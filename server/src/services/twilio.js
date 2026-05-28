import twilio from 'twilio';
import config from '../config/config.js';

const accountSid = config.twilio.accountSid;
const authToken = config.twilio.authToken;
const verifyServiceSid = config.twilio.verifyServiceSid;

let twilioClient = null;
let isTwilioConfigured = false;

if (accountSid && authToken) {
  try {
    twilioClient = twilio(accountSid, authToken);
    isTwilioConfigured = true;
    console.log('[TWILIO] Core Twilio messaging client configured successfully.');
  } catch (error) {
    console.error('[TWILIO ERROR] Configuration fault:', error.message);
  }
} else {
  console.warn('[TWILIO WARNING] Credentials are not configured. SMS/WhatsApp alerts will log to sandbox console logs.');
}

/**
 * Formats a phone number to standard E.164 international format (+91XXXXXXXXXX)
 * @param {String} phone Input phone number string
 * @returns {String} Properly formatted E.164 string
 */
const formatE164 = (phone) => {
  if (!phone) return '';
  const cleaned = phone.replace(/\s+/g, ''); // strip spaces
  if (cleaned.startsWith('+')) {
    return cleaned;
  }
  if (cleaned.length === 10) {
    return `+91${cleaned}`;
  }
  return `+${cleaned}`;
};

/**
 * Sends a transactional SMS alert using Twilio SMS API
 * @param {String} to Recipient number in international E.164 format (e.g. +91XXXXXXXXXX)
 * @param {String} messageBody Complete text body of the outbound SMS
 * @returns {Promise<Object>} The generated SMS delivery indicators
 */
const sendSMS = async (to, messageBody) => {
  const formattedTo = formatE164(to);
  const fromSMS = config.twilio.phoneNumber || '+1234567890';

  if (!isTwilioConfigured) {
    console.log(`[TWILIO DEV-SANDBOX] [SEND SMS]\nFrom: ${fromSMS}\nTo: ${formattedTo}\nContent: ${messageBody}`);
    return { sid: `sandbox_sms_${Date.now()}`, status: 'queued', localDeveloperFallback: true };
  }

  try {
    const info = await twilioClient.messages.create({
      body: messageBody,
      from: fromSMS,
      to: formattedTo,
    });
    console.log(`[TWILIO] SMS successfully queued for ${formattedTo}. Message SID: ${info.sid}`);
    return info;
  } catch (error) {
    console.error(`[TWILIO ERROR] SMS delivery failed to ${formattedTo}:`, error.message);
    throw error;
  }
};

/**
 * Routes a WhatsApp notification alerts using Twilio templates
 * @param {String} to Recipient WhatsApp endpoint (e.g. whatsapp:+91XXXXXXXXXX)
 * @param {String} messageBody Custom notification parameters
 * @returns {Promise<Object>} Output transaction descriptors
 */
const sendWhatsApp = async (to, messageBody) => {
  const cleanNumber = to.replace('whatsapp:', '');
  const formattedTo = `whatsapp:${formatE164(cleanNumber)}`;
  const fromWhatsApp = config.twilio.whatsappNumber || 'whatsapp:+14155238886'; // Default Twilio Sandbox sender number

  if (!isTwilioConfigured) {
    console.log(`[TWILIO DEV-SANDBOX] [SEND WHATSAPP]\nFrom: ${fromWhatsApp}\nTo: ${formattedTo}\nContent: ${messageBody}`);
    return { sid: `sandbox_whatsapp_${Date.now()}`, status: 'queued', localDeveloperFallback: true };
  }

  try {
    const info = await twilioClient.messages.create({
      body: messageBody,
      from: fromWhatsApp,
      to: formattedTo,
    });
    console.log(`[TWILIO] WhatsApp alert successfully dispatched to ${formattedTo}. SID: ${info.sid}`);
    return info;
  } catch (error) {
    console.error(`[TWILIO ERROR] WhatsApp delivery failed to ${formattedTo}:`, error.message);
    throw error;
  }
};

/**
 * Triggers a secure verification OTP using Twilio Verify API
 * @param {String} to Target phone number (+91XXXXXXXXXX)
 * @param {String} channel 'sms' or 'call' verification methods
 * @returns {Promise<Object>} Verification session descriptors
 */
const sendOTP = async (to, channel = 'sms') => {
  const formattedTo = formatE164(to);
  if (!isTwilioConfigured || !verifyServiceSid) {
    console.log(`[TWILIO DEV-SANDBOX] [SEND OTP] Triggered verification OTP on ${formattedTo} via '${channel}'.`);
    return { sid: `sandbox_otp_${Date.now()}`, status: 'pending', localDeveloperFallback: true };
  }

  try {
    const verification = await twilioClient.verify.v2
      .services(verifyServiceSid)
      .verifications.create({ to: formattedTo, channel: channel });
    console.log(`[TWILIO] OTP verification session initiated on ${formattedTo}. Status: ${verification.status}`);
    return verification;
  } catch (error) {
    console.error(`[TWILIO ERROR] OTP generation failed on ${formattedTo}:`, error.message);
    throw error;
  }
};

/**
 * Validates verification codes entered by end-users
 * @param {String} to The recipient phone number (+91XXXXXXXXXX)
 * @param {String} code The 6-digit authentication token entered
 * @returns {Promise<Object>} Verification status results
 */
const verifyOTP = async (to, code) => {
  const formattedTo = formatE164(to);
  if (!isTwilioConfigured || !verifyServiceSid) {
    console.log(`[TWILIO DEV-SANDBOX] [VERIFY OTP] Validating code '${code}' for phone: ${formattedTo}.`);
    
    // In local sandbox environment, code '123456' or '111111' triggers positive approvals
    if (code === '123456' || code === '111111') {
      console.log('[TWILIO DEV-SANDBOX] Verification code matched (mock approval).');
      return { status: 'approved', valid: true, localDeveloperFallback: true };
    }
    
    console.warn('[TWILIO DEV-SANDBOX] Verification code rejected. (Expected 123456 or 111111)');
    return { status: 'pending', valid: false, localDeveloperFallback: true };
  }

  try {
    const check = await twilioClient.verify.v2
      .services(verifyServiceSid)
      .verificationChecks.create({ to: formattedTo, code: code });
    console.log(`[TWILIO] Verification checked completed for ${formattedTo}. Result: ${check.status}`);
    return { status: check.status, valid: check.status === 'approved' };
  } catch (error) {
    console.error(`[TWILIO ERROR] OTP check session failed for ${formattedTo}:`, error.message);
    throw error;
  }
};

export {
  sendSMS,
  sendWhatsApp,
  sendOTP,
  verifyOTP,
  isTwilioConfigured,
};
export default {
  sendSMS,
  sendWhatsApp,
  sendOTP,
  verifyOTP,
  isTwilioConfigured,
};
