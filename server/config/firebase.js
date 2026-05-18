const admin = require('firebase-admin');

const projectId = process.env.FIREBASE_PROJECT_ID;
const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
const privateKey = process.env.FIREBASE_PRIVATE_KEY;

let messagingInstance = null;
let isFirebaseConfigured = false;

if (projectId && clientEmail && privateKey) {
  try {
    // Process private key, restoring actual newline characters
    const formattedPrivateKey = privateKey.replace(/\\n/g, '\n');

    admin.initializeApp({
      credential: admin.credential.cert({
        projectId: projectId,
        clientEmail: clientEmail,
        privateKey: formattedPrivateKey,
      }),
    });

    messagingInstance = admin.messaging();
    isFirebaseConfigured = true;
    console.log('[FIREBASE] Admin SDK initialized successfully for Cloud Messaging.');
  } catch (error) {
    console.error('[FIREBASE ERROR] Initialization failure:', error.message);
  }
} else {
  console.warn('[FIREBASE WARNING] Credentials are not configured. Run-time push notifications will fallback to sandbox mock logging.');
}

// In case firebase isn't configured, export a mock object to prevent crash in controllers
const exportedMessaging = messagingInstance || {
  send: async (payload) => {
    console.log('[FIREBASE MOCK] Sending cloud push notification payload:', JSON.stringify(payload, null, 2));
    return 'mock_firebase_messaging_message_id_success';
  },
  sendMulticast: async (payload) => {
    console.log('[FIREBASE MOCK] Multicast sending cloud push payload:', JSON.stringify(payload, null, 2));
    return { successCount: payload.tokens.length, failureCount: 0, responses: [] };
  }
};

module.exports = exportedMessaging;
