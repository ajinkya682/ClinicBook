import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load dotenv from root of server
dotenv.config({ path: path.join(__dirname, '../../.env') });

const config = {
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  mongoUri: process.env.MONGO_URI || process.env.MONGODB_URI,
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
  
  jwt: {
    secret: process.env.JWT_SECRET || 'fallback_secure_jwt_secret_clinicbook',
    accessExpiration: process.env.JWT_ACCESS_EXPIRATION || '15m',
    refreshExpiration: process.env.JWT_REFRESH_EXPIRATION || '7d',
  },
  
  redis: {
    url: process.env.REDIS_URL || 'redis://127.0.0.1:6379',
  },
  
  cloudinary: {
    cloudName: process.env.CLOUDINARY_CLOUD_NAME,
    apiKey: process.env.CLOUDINARY_API_KEY,
    apiSecret: process.env.CLOUDINARY_API_SECRET,
  },
  
  twilio: {
    accountSid: process.env.TWILIO_ACCOUNT_SID,
    authToken: process.env.TWILIO_AUTH_TOKEN,
    phoneNumber: process.env.TWILIO_PHONE_NUMBER,
    whatsappNumber: process.env.TWILIO_WHATSAPP_NUMBER,
    verifyServiceSid: process.env.TWILIO_VERIFY_SERVICE_SID,
  },
  
  razorpay: {
    keyId: process.env.RAZORPAY_KEY_ID,
    keySecret: process.env.RAZORPAY_KEY_SECRET,
  },
  
  firebase: {
    projectId: process.env.FIREBASE_PROJECT_ID,
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
    privateKey: process.env.FIREBASE_PRIVATE_KEY,
  },
  
  anthropic: {
    apiKey: process.env.ANTHROPIC_API_KEY,
  },
  
  smtp: {
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT || '587', 10),
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
    from: process.env.EMAIL_FROM || 'noreply@clinicbook.com',
  },
  
  dailyCo: {
    apiKey: process.env.DAILY_CO_API_KEY,
  }
};

// Validate critical variables on bootstrap
const validateConfig = () => {
  const missingKeys = [];
  
  if (!config.mongoUri) missingKeys.push('MONGO_URI');
  
  if (missingKeys.length > 0) {
    console.error(`[CONFIG ERROR] Critical keys missing in environment: ${missingKeys.join(', ')}. Server might fail to start.`);
  } else {
    console.log('[CONFIG] Critical environment variable verification passed.');
  }

  // Graceful logs for third-party integrations
  const sandboxedServices = [];
  if (!config.cloudinary.cloudName) sandboxedServices.push('Cloudinary');
  if (!config.twilio.accountSid) sandboxedServices.push('Twilio');
  if (!config.razorpay.keyId) sandboxedServices.push('Razorpay');
  if (!config.firebase.projectId) sandboxedServices.push('Firebase');
  if (!config.anthropic.apiKey) sandboxedServices.push('Anthropic');
  if (!config.dailyCo.apiKey) sandboxedServices.push('Daily.co');
  if (!config.smtp.host) sandboxedServices.push('SMTP (Nodemailer)');

  if (sandboxedServices.length > 0) {
    console.warn(`[CONFIG WARNING] The following services will operate in sandboxed/mock developer fallback mode: ${sandboxedServices.join(', ')}.`);
  }
};

validateConfig();

export default config;
export { config };
