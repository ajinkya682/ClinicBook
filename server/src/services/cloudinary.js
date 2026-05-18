import { v2 as cloudinary } from 'cloudinary';
import config from '../config/config.js';
import { Readable } from 'stream';

const cloudName = config.cloudinary.cloudName;
const apiKey = config.cloudinary.apiKey;
const apiSecret = config.cloudinary.apiSecret;

let isCloudinaryConfigured = false;

if (cloudName && apiKey && apiSecret) {
  try {
    cloudinary.config({
      cloud_name: cloudName,
      api_key: apiKey,
      api_secret: apiSecret,
      secure: true,
    });
    isCloudinaryConfigured = true;
    console.log('[CLOUDINARY] Media service successfully configured.');
  } catch (error) {
    console.error('[CLOUDINARY ERROR] Configuration load failure:', error.message);
  }
} else {
  console.warn('[CLOUDINARY WARNING] Credentials missing. Running in sandbox logging mode.');
}

/**
 * Uploads a file buffer from system memory stream to Cloudinary
 * @param {Buffer} fileBuffer File buffer array from Multer
 * @param {String} folder Target directory tag inside Cloudinary assets
 * @returns {Promise<Object>} The uploaded asset metadata (url, secure_url, public_id)
 */
const uploadBufferStream = (fileBuffer, folder = 'clinicbook_records') => {
  return new Promise((resolve, reject) => {
    if (!isCloudinaryConfigured) {
      console.log(`[CLOUDINARY DEV-SANDBOX] [UPLOAD BUFFER] folder: '${folder}' Size: ${fileBuffer.length} bytes.`);
      return resolve({
        public_id: `sandbox_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
        secure_url: 'https://res.cloudinary.com/demo/image/upload/v1580894856/sample.jpg',
        url: 'http://res.cloudinary.com/demo/image/upload/v1580894856/sample.jpg',
        localDeveloperFallback: true,
      });
    }

    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: folder,
        resource_type: 'auto', // Auto determine image, pdf, sheets
      },
      (error, result) => {
        if (error) {
          console.error('[CLOUDINARY ERROR] Upload stream execution failed:', error.message);
          return reject(error);
        }
        resolve(result);
      }
    );

    // Pipe file buffer into the Cloudinary upload pipeline
    const stream = new Readable();
    stream.push(fileBuffer);
    stream.push(null); // Signal EOF
    stream.pipe(uploadStream);
  });
};

/**
 * Trigger immediate asset deletion on Cloudinary servers
 * @param {String} publicId The public asset tag identifier
 * @returns {Promise<Object>} The server delete execution response
 */
const deleteAsset = async (publicId) => {
  if (!isCloudinaryConfigured || publicId.startsWith('sandbox_')) {
    console.log(`[CLOUDINARY DEV-SANDBOX] [DELETE ASSET] publicId: '${publicId}'`);
    return { result: 'ok', localDeveloperFallback: true };
  }

  try {
    const result = await cloudinary.uploader.destroy(publicId);
    console.log(`[CLOUDINARY] Asset successfully deleted: ${publicId}`);
    return result;
  } catch (error) {
    console.error(`[CLOUDINARY ERROR] Asset deletion failed for '${publicId}':`, error.message);
    throw error;
  }
};

/**
 * Returns customized and cropped layouts from raw assets
 * @param {String} publicId The target asset public ID
 * @param {Number} width Target render width bounds
 * @param {Number} height Target render height bounds
 * @returns {String} Optimized HTTPS asset address
 */
const getOptimizedThumbnail = (publicId, width = 150, height = 150) => {
  if (!isCloudinaryConfigured || publicId.startsWith('sandbox_')) {
    return 'https://res.cloudinary.com/demo/image/upload/c_thumb,w_150,g_face/sample.jpg';
  }

  return cloudinary.url(publicId, {
    width: width,
    height: height,
    crop: 'thumb',
    gravity: 'face',
    secure: true,
  });
};

export {
  uploadBufferStream,
  deleteAsset,
  getOptimizedThumbnail,
  isCloudinaryConfigured,
};
export default {
  uploadBufferStream,
  deleteAsset,
  getOptimizedThumbnail,
  isCloudinaryConfigured,
};
