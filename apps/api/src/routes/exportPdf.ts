import { Router, Request, Response } from 'express';
import { PropertyInput, RealEstateProfile, BrandingConfig } from '../types';
import { generateProfilePdf, generatePdfFilename, PdfTheme } from '../pdf/pdfService';
import { PropertyImages } from '../pdf/classicTemplate';

const router = Router();

export interface ExportPdfRequest {
  property: PropertyInput;
  profile: RealEstateProfile;
  branding: BrandingConfig;
  images?: PropertyImages;
  theme?: PdfTheme;
}

// POST /api/export-pdf
router.post('/export-pdf', async (req: Request, res: Response) => {
  try {
    const { property, profile, branding, images, theme }: ExportPdfRequest = req.body;

    // Validation
    if (!property || !profile || !branding) {
      return res.status(400).json({
        error: 'Missing required fields',
        required: ['property', 'profile', 'branding']
      });
    }

    // Validate required branding fields
    if (!branding.agentName || !branding.agentPhone || !branding.brandName) {
      return res.status(400).json({
        error: 'Missing required branding fields',
        required: ['agentName', 'agentPhone', 'brandName']
      });
    }

    // Validate theme if provided
    const validThemes: PdfTheme[] = ['classic', 'modern', 'luxury'];
    const selectedTheme = theme && validThemes.includes(theme) ? theme : 'classic';

    console.log('📋 Exporting PDF for:', property.address);
    console.log('🎨 Using theme:', selectedTheme);
    if (images) {
      console.log('🖼️ Including AI images:', Object.keys(images).filter(k => images[k as keyof PropertyImages]));
    }

    // Generate PDF with theme
    const pdfBuffer = await generateProfilePdf(property, profile, branding, { theme: selectedTheme }, images);

    // Generate filename
    const filename = generatePdfFilename(property);

    // Set response headers
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    res.setHeader('Content-Length', pdfBuffer.length);

    // Send PDF
    res.send(pdfBuffer);

    console.log('✅ PDF exported successfully:', filename);

  } catch (error: any) {
    console.error('❌ Error exporting PDF:', error);

    // Check if it's a Puppeteer-specific error
    if (error.message?.includes('Puppeteer')) {
      return res.status(500).json({
        error: 'PDF generation failed',
        message: 'Failed to initialize PDF renderer. Please try again.',
        details: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }

    // Generic error
    res.status(500).json({
      error: 'Failed to export PDF',
      message: error.message || 'An unexpected error occurred',
      details: process.env.NODE_ENV === 'development' ? error.stack : undefined
    });
  }
});

export { router as exportPdfRouter };
