const cloudinary = require('cloudinary').v2;

// Configure Cloudinary SDK
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

console.log('[CLOUDINARY] SDK configured successfully.');

/**
 * Uploads a file buffer (e.g., from multer memoryStorage) directly to Cloudinary using a stream.
 * @param {Buffer} fileBuffer The raw file buffer to upload.
 * @param {String} folder The folder inside Cloudinary where the asset should reside.
 * @param {Object} options Additional Cloudinary upload parameters (transformations, public_id, etc.).
 * @returns {Promise<Object>} The Cloudinary upload result object.
 */
const uploadToCloudinary = (fileBuffer, folder, options = {}) => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: `clinicbook/${folder}`,
        resource_type: 'auto', // Automatically detect image, pdf, raw, etc.
        ...options,
      },
      (error, result) => {
        if (error) {
          console.error('[CLOUDINARY ERROR] Upload stream fault:', error);
          return reject(error);
        }
        resolve(result);
      }
    );
    
    // Write buffer to stream and end it
    uploadStream.end(fileBuffer);
  });
};

/**
 * Deletes an asset from Cloudinary using its public ID.
 * @param {String} publicId The full public ID of the resource (including folders).
 * @param {String} resourceType The resource type (image, video, raw). Defaults to 'image'.
 * @returns {Promise<Object>} The deletion outcome.
 */
const deleteFromCloudinary = async (publicId, resourceType = 'image') => {
  try {
    const result = await cloudinary.uploader.destroy(publicId, {
      resource_type: resourceType,
    });
    console.log(`[CLOUDINARY] Asset '${publicId}' deleted successfully. Status:`, result.result);
    return result;
  } catch (error) {
    console.error(`[CLOUDINARY ERROR] Failed to delete asset '${publicId}':`, error);
    throw error;
  }
};

/**
 * Generates an optimized, transformed image URL for a given public ID.
 * @param {String} publicId The public ID of the image resource.
 * @param {String} preset Size preset ('profile' | 'thumbnail' | 'card' | 'large').
 * @returns {String} The optimized URL string.
 */
const getOptimizedUrl = (publicId, preset = 'card') => {
  const transformations = {
    profile: { width: 300, height: 300, crop: 'fill', gravity: 'face', quality: 'auto', fetch_format: 'auto' },
    thumbnail: { width: 150, height: 150, crop: 'thumb', quality: 'auto', fetch_format: 'auto' },
    card: { width: 600, height: 400, crop: 'fit', quality: 'auto', fetch_format: 'auto' },
    large: { width: 1200, height: 800, crop: 'limit', quality: 'auto', fetch_format: 'auto' },
  };

  const selectedTransformation = transformations[preset] || transformations.card;
  return cloudinary.url(publicId, selectedTransformation);
};

module.exports = {
  cloudinary,
  uploadToCloudinary,
  deleteFromCloudinary,
  getOptimizedUrl,
};
