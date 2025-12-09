import puppeteer, { Browser, Page } from 'puppeteer';
import { PropertyInput, RealEstateProfile, BrandingConfig } from '../types';
import { buildClassicTemplateHtml, PropertyImages } from './classicTemplate';
import { buildModernTemplateHtml } from './modernTemplate';
import { buildLuxuryTemplateHtml } from './luxuryTemplate';

export type PdfTheme = 'classic' | 'modern' | 'luxury';

export interface PdfOptions {
  format?: 'A4' | 'Letter';
  margin?: {
    top?: string;
    right?: string;
    bottom?: string;
    left?: string;
  };
  timeout?: number;
  theme?: PdfTheme;
}

const DEFAULT_PDF_OPTIONS: PdfOptions = {
  format: 'A4',
  margin: {
    top: '0.5in',
    right: '0.5in',
    bottom: '0.5in',
    left: '0.5in'
  },
  timeout: 30000, // 30 seconds
  theme: 'classic'
};

/**
 * Build HTML based on selected theme
 */
function buildTemplateHtml(
  theme: PdfTheme,
  property: PropertyInput,
  profile: RealEstateProfile,
  branding: BrandingConfig,
  images?: PropertyImages
): string {
  switch (theme) {
    case 'modern':
      return buildModernTemplateHtml(property, profile, branding, images);
    case 'luxury':
      return buildLuxuryTemplateHtml(property, profile, branding, images);
    case 'classic':
    default:
      return buildClassicTemplateHtml(property, profile, branding, images);
  }
}

// Validate required fields before PDF generation
function validateInputs(
  property: PropertyInput,
  profile: RealEstateProfile,
  branding: BrandingConfig
): void {
  if (!property?.address) {
    throw new Error('Property address is required');
  }
  if (!profile?.longDescription) {
    throw new Error('Profile description is required');
  }
  if (!branding?.agentName || !branding?.agentPhone || !branding?.brandName) {
    throw new Error('Branding info (agentName, agentPhone, brandName) is required');
  }
}

/**
 * Generate PDF from property profile using Puppeteer
 * @param property - Property input data
 * @param profile - AI-generated real estate profile
 * @param branding - Branding configuration
 * @param options - PDF generation options
 * @param images - Optional AI-generated images
 * @returns PDF as Buffer
 */
export async function generateProfilePdf(
  property: PropertyInput,
  profile: RealEstateProfile,
  branding: BrandingConfig,
  options: PdfOptions = {},
  images?: PropertyImages
): Promise<Buffer> {
  // Validate inputs first
  validateInputs(property, profile, branding);

  let browser: Browser | null = null;
  let page: Page | null = null;

  // Merge options with defaults
  const pdfOptions = { ...DEFAULT_PDF_OPTIONS, ...options };
  const timeout = pdfOptions.timeout || 30000;

  try {
    console.log('🚀 Launching Puppeteer browser...');

    // Launch headless Chrome with timeout
    browser = await Promise.race([
      puppeteer.launch({
        headless: true,
        args: [
          '--no-sandbox',
          '--disable-setuid-sandbox',
          '--disable-dev-shm-usage',
          '--disable-accelerated-2d-canvas',
          '--disable-gpu',
          '--font-render-hinting=none', // Better font rendering
        ]
      }),
      new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error('Browser launch timeout')), timeout)
      )
    ]);

    console.log('📄 Creating new page...');
    page = await browser.newPage();

    // Set viewport for consistent rendering
    await page.setViewport({ width: 1200, height: 1600 });

    // Build HTML from template based on theme
    const theme = pdfOptions.theme || 'classic';
    console.log(`🎨 Building ${theme} HTML template...`);
    const html = buildTemplateHtml(theme, property, profile, branding, images);

    // Set content with proper wait
    await page.setContent(html, {
      waitUntil: ['networkidle0', 'domcontentloaded'],
      timeout: timeout
    });

    // Wait for fonts to load (for Vietnamese characters)
    await page.evaluateHandle('document.fonts.ready');

    console.log('📥 Generating PDF...');

    // Generate PDF with enhanced options for better compatibility
    const pdfUint8Array = await page.pdf({
      format: pdfOptions.format,
      margin: pdfOptions.margin,
      printBackground: true,
      preferCSSPageSize: false,
      displayHeaderFooter: false,
      tagged: true,
      omitBackground: false,
      timeout: timeout
    });

    // Convert Uint8Array to Buffer
    const pdfBuffer = Buffer.from(pdfUint8Array);

    console.log('✅ PDF generated successfully');
    console.log(`📦 PDF size: ${pdfBuffer.length} bytes`);

    return pdfBuffer;

  } catch (error: any) {
    console.error('❌ Error generating PDF:', error);

    // Provide more specific error messages
    if (error.message.includes('timeout')) {
      throw new Error('PDF generation timed out. Please try again.');
    }
    if (error.message.includes('Browser')) {
      throw new Error('Failed to initialize PDF renderer. Please try again.');
    }

    throw new Error(`Failed to generate PDF: ${error.message}`);
  } finally {
    // Cleanup: close page first, then browser
    try {
      if (page) {
        await page.close();
      }
      if (browser) {
        await browser.close();
        console.log('🔒 Browser closed');
      }
    } catch (cleanupError) {
      console.error('⚠️ Error during cleanup:', cleanupError);
    }
  }
}

/**
 * Generate filename for PDF export
 * @param property - Property data
 * @returns Sanitized filename
 */
export function generatePdfFilename(property: PropertyInput): string {
  // Sanitize address for filename (keep Vietnamese characters)
  const sanitized = property.address
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // Remove diacritics for file compatibility
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .replace(/[^a-zA-Z0-9-_\s]/g, '')
    .replace(/\s+/g, '_')
    .substring(0, 50)
    .trim();

  const timestamp = new Date().toISOString().split('T')[0];

  return `HoSo_BDS_${sanitized || 'Property'}_${timestamp}.pdf`;
}
