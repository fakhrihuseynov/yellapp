/**
 * Layout Engine - Core logic for selecting and generating album layouts
 * This module can be reused in Android (Kotlin/Compose) with similar structure
 */

// Available effect types
export const EFFECT_TYPES = {
  COLLAGE: 'collage',
  CAROUSEL: 'carousel',
  FRAMED: 'framed',
  OVERLAY_SCRIM: 'overlay_scrim',
  DOUBLE_EXPOSURE: 'double_exposure',
  COLOR_SPLASH: 'color_splash',
  GLITCH: 'glitch',
  SOFT_FOCUS: 'soft_focus',
  LIGHT_LEAKS: 'light_leaks',
  GLASSMORPHISM: 'glassmorphism',
  PERSPECTIVE_3D: 'perspective_3d',
  MORPHING: 'morphing',
  HIGH_LOW_KEY: 'high_low_key'
};

// Effect metadata with popularity weights (2025 trends)
const effectRegistry = [
  { type: EFFECT_TYPES.COLLAGE, name: '4-in-1 Collage', weight: 0.15, minImages: 4 },
  { type: EFFECT_TYPES.CAROUSEL, name: 'Carousel Slider', weight: 0.15, minImages: 3 },
  { type: EFFECT_TYPES.FRAMED, name: 'Framed Composite', weight: 0.1, minImages: 2 },
  { type: EFFECT_TYPES.OVERLAY_SCRIM, name: 'Overlay & Scrim', weight: 0.12, minImages: 1 },
  { type: EFFECT_TYPES.DOUBLE_EXPOSURE, name: 'Double Exposure', weight: 0.08, minImages: 2 },
  { type: EFFECT_TYPES.COLOR_SPLASH, name: 'Color Splash', weight: 0.07, minImages: 1 },
  { type: EFFECT_TYPES.GLITCH, name: 'Glitch Effect', weight: 0.06, minImages: 1 },
  { type: EFFECT_TYPES.SOFT_FOCUS, name: 'Soft Focus', weight: 0.08, minImages: 1 },
  { type: EFFECT_TYPES.LIGHT_LEAKS, name: 'Light Leaks', weight: 0.07, minImages: 1 },
  { type: EFFECT_TYPES.GLASSMORPHISM, name: 'Glassmorphism', weight: 0.05, minImages: 1 },
  { type: EFFECT_TYPES.PERSPECTIVE_3D, name: '3D Perspective', weight: 0.03, minImages: 1 },
  { type: EFFECT_TYPES.MORPHING, name: 'Morphing Animation', weight: 0.02, minImages: 2 },
  { type: EFFECT_TYPES.HIGH_LOW_KEY, name: 'High/Low Key', weight: 0.02, minImages: 1 }
];

/**
 * Selects a random layout effect based on popularity weights
 * and available images
 * @param {number} imageCount - Number of uploaded images
 * @returns {Object} Selected effect configuration
 */
export const selectRandomEffect = (imageCount) => {
  // Filter effects that can work with current image count
  const availableEffects = effectRegistry.filter(
    effect => imageCount >= effect.minImages
  );

  if (availableEffects.length === 0) {
    return null; // Not enough images
  }

  // Weighted random selection
  const totalWeight = availableEffects.reduce((sum, effect) => sum + effect.weight, 0);
  let random = Math.random() * totalWeight;

  for (const effect of availableEffects) {
    random -= effect.weight;
    if (random <= 0) {
      return effect;
    }
  }

  return availableEffects[0]; // Fallback
};

/**
 * Gets all available effects for current image count
 * @param {number} imageCount - Number of uploaded images
 * @returns {Array} List of available effects
 */
export const getAvailableEffects = (imageCount) => {
  return effectRegistry.filter(effect => imageCount >= effect.minImages);
};

/**
 * Validates image requirements for a specific effect
 * @param {string} effectType - Type of effect
 * @param {number} imageCount - Number of images
 * @returns {boolean} Whether requirements are met
 */
export const validateEffect = (effectType, imageCount) => {
  const effect = effectRegistry.find(e => e.type === effectType);
  return effect && imageCount >= effect.minImages;
};
