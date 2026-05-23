import axios from 'axios';
import config from '../config/config.js';

const resendApiKey = config.resend.apiKey;
const isResendConfigured = !!resendApiKey;

if (isResendConfigured) {
  console.log('[EMAIL] Resend API transactional client configured successfully.');
} else {
  console.warn('[EMAIL WARNING] Resend API key is not configured. Outbound emails will log to local developer sandbox logs.');
}

/**
 * Sends a transactional email using the Resend API.
 * Leverages native HTTP client triggers to avoid third-party transporter socket locks.
 * 
 * @param {String} to Recipient email address.
 * @param {String} subject Email subject line.
 * @param {String} htmlContent Complete HTML email content.
 * @returns {Promise<Object>} The sent mail statistics or mock sandbox identifiers.
 */
const sendEmail = async (to, subject, htmlContent) => {
  const fromEmail = config.resend.from || 'onboarding@resend.dev';
  const senderName = 'ClinicBook Platform';
  const formattedSender = `${senderName} <${fromEmail}>`;

  if (!isResendConfigured) {
    console.log(`[EMAIL DEV-SANDBOX] [SEND RESEND EMAIL]\nFrom: ${formattedSender}\nTo: ${to}\nSubject: ${subject}\nHTML Preview Snippet: ${htmlContent.substring(0, 300)}...`);
    return { id: `sandbox_resend_${Date.now()}`, localDeveloperFallback: true };
  }

  try {
    const response = await axios.post(
      'https://api.resend.com/emails',
      {
        from: formattedSender,
        to: [to],
        subject: subject,
        html: htmlContent,
      },
      {
        headers: {
          'Authorization': `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
      }
    );

    const info = response.data;
    console.log(`[EMAIL] Message successfully dispatched via Resend to ${to}. Transaction ID:`, info.id);
    return info;
  } catch (error) {
    const errorMessage = error.response?.data?.message || error.message;
    console.error(`[EMAIL ERROR] Resend dispatch failed to ${to}:`, errorMessage);
    throw new Error(`Resend email delivery failure: ${errorMessage}`);
  }
};

export {
  sendEmail,
};
export default {
  sendEmail,
};
