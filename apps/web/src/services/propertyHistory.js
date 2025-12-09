/**
 * Property History Service
 * Manages property profiles in localStorage
 */

const STORAGE_KEY = 'realtor-property-history';
const MAX_HISTORY = 20; // Maximum number of profiles to keep

/**
 * Generate unique ID
 */
function generateId() {
  return `prop_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Get all saved profiles
 * @returns {Array} List of saved profiles
 */
export function getPropertyHistory() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return [];
    const profiles = JSON.parse(data);
    // Sort by updatedAt (newest first)
    return profiles.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
  } catch (e) {
    console.error('Failed to load property history:', e);
    return [];
  }
}

/**
 * Get a single profile by ID
 * @param {string} id - Profile ID
 * @returns {Object|null} Profile or null if not found
 */
export function getPropertyById(id) {
  const profiles = getPropertyHistory();
  return profiles.find(p => p.id === id) || null;
}

/**
 * Save a new profile or update existing
 * @param {Object} params - Profile data
 * @param {string} params.id - Optional ID (for updates)
 * @param {Object} params.propertyData - Form data
 * @param {Object} params.profileResult - AI-generated result
 * @param {Object} params.brandingConfig - Branding settings
 * @param {Array} params.aiImages - AI generated images
 * @param {Object} params.selectedImages - Selected images for PDF
 * @returns {Object} Saved profile with ID
 */
export function saveProperty({ id, propertyData, profileResult, brandingConfig, aiImages, selectedImages }) {
  const profiles = getPropertyHistory();
  const now = new Date().toISOString();

  // Create title from address
  const title = propertyData?.address
    ? propertyData.address.substring(0, 50)
    : 'Hồ sơ không tiêu đề';

  // Check if updating existing
  const existingIndex = id ? profiles.findIndex(p => p.id === id) : -1;

  const profile = {
    id: id || generateId(),
    title,
    propertyData,
    profileResult,
    brandingConfig,
    aiImages: aiImages || [],
    selectedImages: selectedImages || null,
    createdAt: existingIndex >= 0 ? profiles[existingIndex].createdAt : now,
    updatedAt: now,
  };

  if (existingIndex >= 0) {
    // Update existing
    profiles[existingIndex] = profile;
  } else {
    // Add new at beginning
    profiles.unshift(profile);
  }

  // Trim to max history
  const trimmed = profiles.slice(0, MAX_HISTORY);

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
    console.log('Property saved:', profile.id);
    return profile;
  } catch (e) {
    console.error('Failed to save property:', e);
    throw new Error('Không thể lưu hồ sơ. Vui lòng thử lại.');
  }
}

/**
 * Delete a profile by ID
 * @param {string} id - Profile ID
 * @returns {boolean} Success status
 */
export function deleteProperty(id) {
  const profiles = getPropertyHistory();
  const filtered = profiles.filter(p => p.id !== id);

  if (filtered.length === profiles.length) {
    return false; // Not found
  }

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
    console.log('Property deleted:', id);
    return true;
  } catch (e) {
    console.error('Failed to delete property:', e);
    return false;
  }
}

/**
 * Duplicate a profile
 * @param {string} id - Profile ID to duplicate
 * @returns {Object|null} New duplicated profile
 */
export function duplicateProperty(id) {
  const original = getPropertyById(id);
  if (!original) return null;

  const duplicated = saveProperty({
    propertyData: { ...original.propertyData, address: `${original.propertyData.address} (copy)` },
    profileResult: original.profileResult,
    brandingConfig: original.brandingConfig,
    aiImages: original.aiImages || [],
    selectedImages: original.selectedImages || null,
  });

  return duplicated;
}

/**
 * Clear all history
 */
export function clearHistory() {
  try {
    localStorage.removeItem(STORAGE_KEY);
    console.log('Property history cleared');
    return true;
  } catch (e) {
    console.error('Failed to clear history:', e);
    return false;
  }
}

/**
 * Get recent profiles (last N)
 * @param {number} limit - Number of profiles to return
 * @returns {Array} Recent profiles
 */
export function getRecentProfiles(limit = 5) {
  return getPropertyHistory().slice(0, limit);
}

/**
 * Format date for display (Vietnamese)
 * @param {string} isoDate - ISO date string
 * @returns {string} Formatted date
 */
export function formatDate(isoDate) {
  const date = new Date(isoDate);
  const now = new Date();
  const diffMs = now - date;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'Vừa xong';
  if (diffMins < 60) return `${diffMins} phút trước`;
  if (diffHours < 24) return `${diffHours} giờ trước`;
  if (diffDays < 7) return `${diffDays} ngày trước`;

  return date.toLocaleDateString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}
