/**
 * Image Processing Utilities
 * Helper functions for image handling and validation
 */

// Supported image formats
export const SUPPORTED_FORMATS = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

/**
 * Validates if file is a supported image format
 * @param {File} file - File to validate
 * @returns {boolean} Whether file is valid
 */
export const isValidImageFile = (file) => {
  return file && SUPPORTED_FORMATS.includes(file.type);
};

/**
 * Converts File to data URL for preview
 * @param {File} file - Image file
 * @returns {Promise<string>} Data URL
 */
export const fileToDataURL = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => resolve(e.target.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

/**
 * Processes multiple files into data URLs
 * @param {FileList|Array} files - Files to process
 * @returns {Promise<Array>} Array of data URLs
 */
export const processImageFiles = async (files) => {
  const fileArray = Array.from(files);
  const validFiles = fileArray.filter(isValidImageFile);
  
  const dataURLs = await Promise.all(
    validFiles.map(file => fileToDataURL(file))
  );
  
  return dataURLs;
};

/**
 * Limits array to maximum number of items
 * @param {Array} array - Input array
 * @param {number} max - Maximum items
 * @returns {Array} Limited array
 */
export const limitImages = (array, max = 16) => {
  return array.slice(0, max);
};
