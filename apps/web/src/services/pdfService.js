const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000';

// Retry configuration
const MAX_RETRIES = 2;
const RETRY_DELAY = 1000; // 1 second

// Available PDF themes
export const PDF_THEMES = {
  classic: {
    id: 'classic',
    name: 'Classic',
    description: 'Chuyên nghiệp, truyền thống',
    icon: 'FileText'
  },
  modern: {
    id: 'modern',
    name: 'Modern',
    description: 'Hiện đại, tối giản',
    icon: 'Layout'
  },
  luxury: {
    id: 'luxury',
    name: 'Luxury',
    description: 'Sang trọng, cao cấp',
    icon: 'Crown'
  }
};

/**
 * Sleep for a specified duration
 */
const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Validate branding configuration before export
 */
function validateBranding(branding) {
  if (!branding) {
    throw new Error('Vui lòng cấu hình thương hiệu trước khi xuất PDF');
  }
  if (!branding.agentName || !branding.agentPhone || !branding.brandName) {
    throw new Error('Thiếu thông tin bắt buộc: Tên môi giới, Số điện thoại, Tên thương hiệu');
  }
}

/**
 * Export property profile as PDF with retry logic
 * @param {Object} property - Property input data
 * @param {Object} profile - AI-generated profile
 * @param {Object} branding - Branding configuration
 * @param {Object} images - Optional AI-generated images { facade, interior, neighborhood }
 * @param {string} theme - PDF theme: 'classic', 'modern', or 'luxury'
 * @returns {Promise<Blob>} PDF file as Blob
 */
export async function exportProfilePdf(property, profile, branding, images = null, theme = 'classic') {
  // Validate inputs first
  validateBranding(branding);

  if (!property?.address) {
    throw new Error('Thiếu thông tin địa chỉ bất động sản');
  }

  if (!profile?.longDescription) {
    throw new Error('Thiếu thông tin hồ sơ. Vui lòng tạo hồ sơ trước.');
  }

  let lastError = null;

  for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
    try {
      if (attempt > 0) {
        console.log(`🔄 Retry attempt ${attempt}/${MAX_RETRIES}...`);
        await sleep(RETRY_DELAY * attempt);
      }

      // Build request body
      const requestBody = {
        property,
        profile,
        branding,
        theme,
      };

      // Add images if provided
      if (images && Object.keys(images).length > 0) {
        requestBody.images = images;
        console.log('📸 Including AI images in PDF:', Object.keys(images));
      }
      console.log('🎨 Using PDF theme:', theme);

      const response = await fetch(`${API_BASE_URL}/api/export-pdf`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        const errorMessage = errorData.message || `Lỗi server: ${response.status}`;

        // Don't retry on validation errors (4xx)
        if (response.status >= 400 && response.status < 500) {
          throw new Error(errorMessage);
        }

        // Retry on server errors (5xx)
        throw new Error(errorMessage);
      }

      // Check content type
      const contentType = response.headers.get('content-type');
      if (!contentType || !contentType.includes('application/pdf')) {
        throw new Error('Server không trả về file PDF hợp lệ');
      }

      // Get PDF as blob with explicit type
      const pdfBlob = await response.blob();

      // Validate blob size
      if (pdfBlob.size < 100) {
        throw new Error('File PDF không hợp lệ (kích thước quá nhỏ)');
      }

      // Ensure proper MIME type
      const typedBlob = new Blob([pdfBlob], { type: 'application/pdf' });
      console.log('✅ PDF exported successfully:', pdfBlob.size, 'bytes');
      return typedBlob;

    } catch (error) {
      lastError = error;
      console.error(`❌ Export attempt ${attempt + 1} failed:`, error.message);

      // Don't retry on validation errors
      if (error.message.includes('Thiếu') || error.message.includes('Vui lòng')) {
        throw error;
      }

      // If this was the last attempt, throw the error
      if (attempt === MAX_RETRIES) {
        throw new Error(`Xuất PDF thất bại sau ${MAX_RETRIES + 1} lần thử: ${error.message}`);
      }
    }
  }

  throw lastError || new Error('Xuất PDF thất bại');
}

/**
 * Download PDF file
 * @param {Blob} pdfBlob - PDF blob data
 * @param {string} filename - Filename for download
 */
export function downloadPdf(pdfBlob, filename = 'RealEstate-Profile.pdf') {
  // Create download link
  const url = URL.createObjectURL(pdfBlob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;

  // Trigger download
  document.body.appendChild(link);
  link.click();

  // Cleanup
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Create object URL for PDF preview
 * @param {Blob} pdfBlob - PDF blob data
 * @returns {string} Object URL for iframe/embed
 */
export function createPdfPreviewUrl(pdfBlob) {
  return URL.createObjectURL(pdfBlob);
}

/**
 * Revoke PDF preview URL
 * @param {string} url - Object URL to revoke
 */
export function revokePdfPreviewUrl(url) {
  if (url) {
    URL.revokeObjectURL(url);
  }
}

/**
 * Generate filename from property address (Vietnamese-friendly)
 * @param {string} address - Property address
 * @returns {string} Sanitized filename
 */
export function generatePdfFilename(address) {
  // Remove Vietnamese diacritics for file compatibility
  const sanitized = address
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // Remove diacritics
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .replace(/[^a-zA-Z0-9-_\s]/g, '')
    .replace(/\s+/g, '_')
    .substring(0, 50)
    .trim();

  const date = new Date().toISOString().split('T')[0];
  return `HoSo_BDS_${sanitized || 'Property'}_${date}.pdf`;
}
