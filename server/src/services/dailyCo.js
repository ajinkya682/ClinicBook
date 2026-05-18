import axios from 'axios';
import config from '../config/config.js';

const apiKey = config.dailyCo.apiKey;
let isDailyConfigured = false;

if (apiKey && apiKey !== 'your_daily_co_api_key') {
  isDailyConfigured = true;
  console.log('[DAILY.CO] SDK client configuration successfully mapped.');
} else {
  console.warn('[DAILY.CO WARNING] API key is missing. Video consultations will operate in sandbox developer mock mode.');
}

const DAILY_API_URL = 'https://api.daily.co/v1';

// Setup default axios client configuration for Daily.co
const dailyHttpClient = axios.create({
  baseURL: DAILY_API_URL,
  headers: {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${apiKey}`,
  },
});

/**
 * Creates a unique Daily.co video consultation room.
 * @param {String} roomName Optional unique identifier suffix for the room.
 * @param {Number} expirySeconds Time in seconds for room validation before automated deletion. Defaults to 2 hours.
 * @returns {Promise<Object>} The generated room data (url, name, created_at).
 */
const createRoom = async (roomName = '', expirySeconds = 7200) => {
  const name = roomName || `cb_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
  const nbf = Math.floor(Date.now() / 1000); // Not before: now
  const exp = nbf + expirySeconds; // Expires: now + expiry

  if (!isDailyConfigured) {
    console.log(`[DAILY.CO DEV-SANDBOX] [CREATE ROOM] Simulated creating WebRTC room '${name}' expiring in ${expirySeconds}s.`);
    return {
      name: name,
      url: `https://clinicbook-sandbox.daily.co/${name}`,
      created_at: new Date().toISOString(),
      config: { nbf, exp },
      localDeveloperFallback: true,
    };
  }

  try {
    const response = await dailyHttpClient.post('/rooms', {
      name: name,
      properties: {
        nbf: nbf,
        exp: exp,
        enable_chat: true,
        enable_recording: 'cloud', // Standard high fidelity requirement
        eject_at_room_expiry: true,
      },
    });
    console.log(`[DAILY.CO] Created video room successfully: ${response.data.name}`);
    return response.data;
  } catch (error) {
    const errorMsg = error.response ? JSON.stringify(error.response.data) : error.message;
    console.error('[DAILY.CO ERROR] Failed to create video room:', errorMsg);
    throw new Error(`Daily.co Room Creation Failed: ${errorMsg}`);
  }
};

/**
 * Fetches data for an existing video consultation room.
 * @param {String} roomName Unique name of the room to retrieve.
 * @returns {Promise<Object>} The room configuration details.
 */
const getRoom = async (roomName) => {
  if (!isDailyConfigured) {
    console.log(`[DAILY.CO DEV-SANDBOX] [GET ROOM] Simulated checking room status for '${roomName}'.`);
    return {
      name: roomName,
      url: `https://clinicbook-sandbox.daily.co/${roomName}`,
      localDeveloperFallback: true,
    };
  }

  try {
    const response = await dailyHttpClient.get(`/rooms/${roomName}`);
    console.log(`[DAILY.CO] Retrieved room successfully: ${roomName}`);
    return response.data;
  } catch (error) {
    const errorMsg = error.response ? JSON.stringify(error.response.data) : error.message;
    console.error(`[DAILY.CO ERROR] Failed to retrieve room '${roomName}':`, errorMsg);
    throw new Error(`Daily.co Room Retrieval Failed: ${errorMsg}`);
  }
};

/**
 * Triggers the immediate deletion of a Daily.co video consultation room.
 * @param {String} roomName The unique room identifier name.
 * @returns {Promise<Object>} The deletion execution feedback.
 */
const deleteRoom = async (roomName) => {
  if (!isDailyConfigured) {
    console.log(`[DAILY.CO DEV-SANDBOX] [DELETE ROOM] Simulated deleting WebRTC room '${roomName}'.`);
    return { deleted: true, name: roomName, localDeveloperFallback: true };
  }

  try {
    const response = await dailyHttpClient.delete(`/rooms/${roomName}`);
    console.log(`[DAILY.CO] Deleted room successfully: ${roomName}`);
    return response.data;
  } catch (error) {
    const errorMsg = error.response ? JSON.stringify(error.response.data) : error.message;
    console.error(`[DAILY.CO ERROR] Failed to delete room '${roomName}':`, errorMsg);
    throw new Error(`Daily.co Room Deletion Failed: ${errorMsg}`);
  }
};

export {
  createRoom,
  getRoom,
  deleteRoom,
};
export default {
  createRoom,
  getRoom,
  deleteRoom,
};
