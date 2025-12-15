/**
 * AI Image Generation Utilities
 * Uses Pollinations.AI free API for generating images from text prompts
 */

const POLLINATIONS_API = 'https://image.pollinations.ai/prompt';

/**
 * Translates Azerbaijani prompt to English for better AI understanding
 * @param {string} prompt - Text prompt (Azerbaijani or English)
 * @returns {string} Translated or original prompt
 */
const translateAzerbaijaniPrompt = (prompt) => {
  // Common Azerbaijani words/phrases mapping to English
  const azToEnDict = {
    // Azerbaijan specific
    'azərbaycan': 'Azerbaijan',
    'azərbaycan bayrağı': 'Azerbaijan flag with three horizontal stripes blue red green and white crescent star',
    'bayraq': 'flag',
    'bayrağı': 'flag',
    'üçrəngli': 'tricolor',
    'ay-ulduz': 'crescent and star',
    'milli': 'national',
    'milli bayraq': 'national flag',
    
    // Nature & Landscape
    'gün batımı': 'sunset',
    'gündoğumu': 'sunrise',
    'dağ': 'mountain',
    'dağlar': 'mountains',
    'dəniz': 'sea',
    'okean': 'ocean',
    'çay': 'river',
    'göl': 'lake',
    'meşə': 'forest',
    'çiçək': 'flower',
    'çiçəklər': 'flowers',
    'ağac': 'tree',
    'ağaclar': 'trees',
    'bağ': 'garden',
    'səhra': 'desert',
    'sahil': 'beach',
    'qar': 'snow',
    'yağış': 'rain',
    'buludlar': 'clouds',
    'səma': 'sky',
    'günəş': 'sun',
    'ay': 'moon',
    'ulduzlar': 'stars',
    
    // Colors
    'qırmızı': 'red',
    'mavi': 'blue',
    'yaşıl': 'green',
    'sarı': 'yellow',
    'qara': 'black',
    'ağ': 'white',
    'bənövşəyi': 'purple',
    'narıncı': 'orange',
    'çəhrayı': 'pink',
    'boz': 'gray',
    'qəhvəyi': 'brown',
    'qızılı': 'golden',
    
    // Urban & Architecture
    'şəhər': 'city',
    'bina': 'building',
    'ev': 'house',
    'küçə': 'street',
    'yol': 'road',
    'körpü': 'bridge',
    'qəsr': 'castle',
    'məscid': 'mosque',
    'məbəd': 'temple',
    'park': 'park',
    'qoşqu': 'tower',
    
    // Artistic terms
    'rəngli': 'colorful',
    'gözəl': 'beautiful',
    'parlaq': 'bright',
    'qaranlıq': 'dark',
    'işıqlı': 'light',
    'romantik': 'romantic',
    'klassik': 'classic',
    'müasir': 'modern',
    'qədim': 'ancient',
    'abstrakt': 'abstract',
    'realist': 'realistic',
    'sənət': 'art',
    'rəsm': 'painting',
    'foto': 'photo',
    'fotorealist': 'photorealistic',
    
    // Time & Weather
    'gecə': 'night',
    'gündüz': 'day',
    'axşam': 'evening',
    'səhər': 'morning',
    'yay': 'summer',
    'qış': 'winter',
    'payız': 'autumn',
    'yaz': 'spring',
    'günəşli': 'sunny',
    'buludlu': 'cloudy',
    
    // Common adjectives
    'böyük': 'big',
    'kiçik': 'small',
    'geniş': 'wide',
    'hündür': 'tall',
    'alçaq': 'low',
    'yeni': 'new',
    'köhnə': 'old',
    'sakit': 'peaceful',
    'təbii': 'natural',
    'fantastik': 'fantastic',
    'sehrli': 'magical',
    'dramatik': 'dramatic',
    
    // Common prepositions/connectors
    'üzərində': 'over',
    'altında': 'under',
    'ilə': 'with',
    'və': 'and',
    'içində': 'in',
    'yaxınlığında': 'near'
  };

  // Check if prompt contains Azerbaijani characters
  const hasAzerbaijani = /[əƏğĞıİöÖüÜçÇş]/i.test(prompt);
  
  if (!hasAzerbaijani) {
    return prompt; // Already in English or Latin characters
  }

  // Translate by replacing Azerbaijani words with English equivalents
  let translatedPrompt = prompt.toLowerCase();
  
  // Sort by length (longest first) to avoid partial replacements
  const sortedKeys = Object.keys(azToEnDict).sort((a, b) => b.length - a.length);
  
  sortedKeys.forEach(azWord => {
    const enWord = azToEnDict[azWord];
    const regex = new RegExp('\\b' + azWord + '\\b', 'gi');
    translatedPrompt = translatedPrompt.replace(regex, enWord);
  });
  
  // Enhance prompt for better AI understanding
  // Add descriptive terms for clarity
  if (translatedPrompt.includes('azerbaijan') && translatedPrompt.includes('flag')) {
    translatedPrompt += ', detailed national flag, high quality, clear stripes';
  }
  
  return translatedPrompt;
};

/**
 * Generates an AI image from a text prompt
 * @param {string} prompt - Text description of the desired image (supports Azerbaijani)
 * @param {Object} options - Generation options
 * @returns {string} Image URL
 */
export const generateAIImage = (prompt, options = {}) => {
  const {
    width = 1024,
    height = 1024,
    seed = Math.floor(Math.random() * 1000000),
    model = 'flux',
    nologo = true
  } = options;

  // Translate Azerbaijani prompt to English if needed
  const translatedPrompt = translateAzerbaijaniPrompt(prompt);

  // Encode prompt for URL
  const encodedPrompt = encodeURIComponent(translatedPrompt);
  
  // Build URL with parameters
  const url = `${POLLINATIONS_API}/${encodedPrompt}?width=${width}&height=${height}&seed=${seed}&model=${model}&nologo=${nologo}`;
  
  return url;
};

/**
 * Generates multiple AI images with varied seeds
 * @param {string} prompt - Text description
 * @param {number} count - Number of images to generate
 * @param {Object} options - Generation options
 * @returns {Promise<Array>} Array of image URLs
 */
export const generateMultipleAIImages = async (prompt, count = 4, options = {}) => {
  const images = [];
  
  for (let i = 0; i < count; i++) {
    const seed = options.baseSeed ? options.baseSeed + i : Math.floor(Math.random() * 1000000);
    const url = generateAIImage(prompt, { ...options, seed });
    images.push(url);
  }
  
  return images;
};

/**
 * Sample prompts for inspiration (English and Azerbaijani)
 */
export const SAMPLE_PROMPTS = [
  'Azerbaijan flag waving with sunset over Caspian sea, photorealistic',
  'Azərbaycan bayrağı dəniz üzərində gün batımı ilə',
  'A serene sunset over mountain peaks, vibrant orange and purple sky',
  'Dağlar üzərində sakit gün batımı, parlaq narıncı və bənövşəyi səma',
  'Abstract colorful geometric shapes, modern art style, high contrast',
  'Gecə neon işıqları ilə futuristik şəhər, kiberpunk estetika',
  'Beautiful flower garden in spring, soft natural lighting',
  'Yazda gözəl çiçək bağı, təbii işıqlanma',
  'Ocean waves crashing on rocks, dramatic seascape, golden hour',
  'Qayalara çırpılan okean dalğaları, dramatik dəniz mənzərəsi',
  'Northern lights dancing over snowy mountains, magical atmosphere',
  'Qarlı dağlar üzərində şimal işıqları, sehrli atmosfer',
  'Tropical beach with palm trees, crystal clear water',
  'Tropik sahil, palma ağacları və kristal təmiz su'
];

/**
 * Validates prompt text
 * @param {string} prompt - Prompt to validate
 * @returns {Object} Validation result
 */
export const validatePrompt = (prompt) => {
  if (!prompt || prompt.trim().length === 0) {
    return { valid: false, error: 'Prompt cannot be empty' };
  }
  
  if (prompt.length < 3) {
    return { valid: false, error: 'Prompt is too short (minimum 3 characters)' };
  }
  
  if (prompt.length > 500) {
    return { valid: false, error: 'Prompt is too long (maximum 500 characters)' };
  }
  
  return { valid: true };
};
