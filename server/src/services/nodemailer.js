import nodemailer from 'nodemailer';
import config from '../config/config.js';

const host = config.smtp.host;
const port = config.smtp.port;
const user = config.smtp.user;
const pass = config.smtp.pass;

let transporter = null;
let isSmtpConfigured = false;

if (host && user && pass) {
  try {
    transporter = nodemailer.createTransport({
      host: host,
      port: port,
      secure: port === 465, // True for port 465, false for other ports
      auth: {
        user: user,
        pass: pass,
      },
    });
    isSmtpConfigured = true;
    console.log(`[EMAIL] Nodemailer SMTP transporter initialized at ${host}:${port}`);
  } catch (error) {
    console.error('[EMAIL ERROR] Nodemailer initialization failure:', error.message);
  }
} else {
  console.warn('[EMAIL WARNING] SMTP credentials are not configured. Outbound emails will log to local developer sandbox logs.');
}

/**
 * Sends a transactional email using Nodemailer.
 * @param {String} to Recipient email address.
 * @param {String} subject Email subject line.
 * @param {String} htmlContent Complete HTML email content.
 * @returns {Promise<Object>} The sent mail statistics.
 */
const sendEmail = async (to, subject, htmlContent) => {
  const fromEmail = config.smtp.from || 'noreply@clinicbook.com';
  
  if (!isSmtpConfigured) {
    console.log(`[EMAIL DEV-SANDBOX] [SEND OUTBOX]\nFrom: ${fromEmail}\nTo: ${to}\nSubject: ${subject}\nHTML Preview Snippet: ${htmlContent.substring(0, 300)}...`);
    return { messageId: 'sandbox_email_message_id_success', localDeveloperFallback: true };
  }

  try {
    const info = await transporter.sendMail({
      from: `"ClinicBook Platform" <${fromEmail}>`,
      to: to,
      subject: subject,
      html: htmlContent,
    });
    console.log(`[EMAIL] Message successfully delivered to ${to}. Message ID:`, info.messageId);
    return info;
  } catch (error) {
    console.error(`[EMAIL ERROR] Outbound delivery failed to ${to}:`, error.message);
    throw error;
  }
};

export {
  transporter,
  sendEmail,
};
export default {
  transporter,
  sendEmail,
};
