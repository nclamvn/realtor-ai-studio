/**
 * AI Image Generation Service - Frontend
 * Handles communication with /api/generate-images
 */

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:4000';

/**
 * Map property form data to image API format
 */
function mapPropertyToImageInput(propertyData) {
  // Determine property type from context
  let type = 'house';
  const addressLower = (propertyData.address || '').toLowerCase();
  const contextLower = (propertyData.context || '').toLowerCase();

  if (addressLower.includes('căn hộ') || addressLower.includes('chung cư') || addressLower.includes('apartment')) {
    type = 'apartment';
  } else if (addressLower.includes('biệt thự') || addressLower.includes('villa')) {
    type = 'villa';
  } else if (addressLower.includes('đất') || addressLower.includes('land')) {
    type = 'land';
  } else if (addressLower.includes('shophouse') || addressLower.includes('mặt bằng')) {
    type = 'shophouse';
  }

  // Determine style based on price/context
  let style = 'modern';
  if (contextLower.includes('sang') || contextLower.includes('cao cấp') || contextLower.includes('luxury')) {
    style = 'luxury';
  } else if (contextLower.includes('cổ điển') || contextLower.includes('classic')) {
    style = 'classic';
  } else if (contextLower.includes('tối giản') || contextLower.includes('minimal')) {
    style = 'minimal';
  }

  return {
    address: propertyData.address,
    type,
    area: parseFloat(propertyData.area) || 100,
    price: propertyData.price, // Keep as string, backend will parse
    bedrooms: parseInt(propertyData.bedrooms, 10) || undefined,
    bathrooms: parseInt(propertyData.bathrooms, 10) || undefined,
    style,
    tone: 'bright',
    locale: 'vi-VN'
  };
}

/**
 * Generate AI images for a property
 * @param {Object} propertyData - Form data from PropertyForm
 * @returns {Promise<{success: boolean, images: Array, errors?: Array}>}
 */
export async function generatePropertyImages(propertyData) {
  const input = mapPropertyToImageInput(propertyData);

  try {
    const response = await fetch(`${API_BASE}/api/generate-images`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(input),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || `HTTP ${response.status}`);
    }

    return {
      success: data.success,
      images: data.images || [],
      errors: data.errors,
      totalTime: data.totalTime
    };
  } catch (error) {
    console.error('Image generation error:', error);
    return {
      success: false,
      images: [],
      errors: [error.message || 'Không thể kết nối đến server']
    };
  }
}

/**
 * Regenerate a single image slot
 * @param {Object} propertyData - Form data from PropertyForm
 * @param {string} slot - 'facade' | 'interior' | 'neighborhood'
 * @returns {Promise<{success: boolean, image?: Object, error?: string}>}
 */
export async function regenerateImage(propertyData, slot) {
  const input = mapPropertyToImageInput(propertyData);

  try {
    const response = await fetch(`${API_BASE}/api/generate-images/regenerate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ ...input, slot }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || `HTTP ${response.status}`);
    }

    return {
      success: data.success,
      image: data.image
    };
  } catch (error) {
    console.error('Image regeneration error:', error);
    return {
      success: false,
      error: error.message || 'Không thể tạo lại ảnh'
    };
  }
}

/**
 * Get image service status
 * @returns {Promise<{enabled: boolean, provider: string, model: string}>}
 */
export async function getImageServiceStatus() {
  try {
    const response = await fetch(`${API_BASE}/api/generate-images/status`);
    const data = await response.json();
    return data;
  } catch (error) {
    return {
      enabled: false,
      provider: 'unknown',
      model: 'unknown'
    };
  }
}

/**
 * Slot labels in Vietnamese
 */
export const SLOT_LABELS = {
  facade: 'Mặt tiền',
  interior: 'Nội thất',
  neighborhood: 'Khu vực'
};

/**
 * Default selected state for images
 * facade and interior are ON by default for PDF
 */
export const DEFAULT_IMAGE_SELECTION = {
  facade: true,
  interior: true,
  neighborhood: false
};
