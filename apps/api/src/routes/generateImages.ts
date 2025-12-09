/**
 * Route: /api/generate-images
 * Generates AI images for real estate properties
 */

import { Router, Request, Response } from 'express';
import {
  generatePropertyImages,
  regenerateImage,
  validateImageInput,
  getImageServiceStatus
} from '../images/imageService';
import { PropertyImageInput, ImageSlot } from '../images/promptBuilder';

const router = Router();

/**
 * POST /api/generate-images
 * Generate all 3 images for a property
 */
router.post('/', async (req: Request, res: Response) => {
  try {
    const input = req.body;

    // Parse numeric fields if they come as strings
    if (typeof input.area === 'string') {
      input.area = parseFloat(input.area);
    }
    if (typeof input.price === 'string') {
      // Handle Vietnamese price format "5.8 tỷ" -> 5800000000
      const priceStr = input.price.toLowerCase().replace(/\s/g, '');
      if (priceStr.includes('tỷ') || priceStr.includes('ty')) {
        const num = parseFloat(priceStr.replace(/[^\d.]/g, ''));
        input.price = num * 1_000_000_000;
      } else if (priceStr.includes('triệu') || priceStr.includes('trieu')) {
        const num = parseFloat(priceStr.replace(/[^\d.]/g, ''));
        input.price = num * 1_000_000;
      } else {
        input.price = parseFloat(priceStr.replace(/[^\d.]/g, ''));
      }
    }
    if (typeof input.bedrooms === 'string') {
      input.bedrooms = parseInt(input.bedrooms, 10);
    }
    if (typeof input.bathrooms === 'string') {
      input.bathrooms = parseInt(input.bathrooms, 10);
    }

    // Validate input
    const validation = validateImageInput(input);
    if (!validation.valid) {
      return res.status(400).json({
        success: false,
        errors: validation.errors
      });
    }

    // Get client IP for rate limiting
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';

    console.log('Generating images for property:', {
      address: input.address,
      type: input.type,
      area: input.area,
      price: input.price
    });

    // Generate images
    const result = await generatePropertyImages(input as PropertyImageInput, {}, clientIp);

    if (!result.success && result.errors?.includes('Rate limit exceeded')) {
      return res.status(429).json({
        success: false,
        message: 'Đã vượt quá giới hạn yêu cầu. Vui lòng thử lại sau.',
        errors: result.errors
      });
    }

    console.log(`Generated ${result.images.length} images in ${result.totalTime}ms`);

    res.json({
      success: result.success,
      images: result.images,
      errors: result.errors,
      totalTime: result.totalTime
    });

  } catch (error: any) {
    console.error('Image generation error:', error);

    // Handle specific OpenAI errors
    if (error.code === 'content_policy_violation') {
      return res.status(400).json({
        success: false,
        message: 'Nội dung không phù hợp với chính sách. Vui lòng thử lại với thông tin khác.',
        errors: ['Content policy violation']
      });
    }

    if (error.code === 'rate_limit_exceeded') {
      return res.status(429).json({
        success: false,
        message: 'Hệ thống đang bận. Vui lòng thử lại sau ít phút.',
        errors: ['API rate limit exceeded']
      });
    }

    res.status(500).json({
      success: false,
      message: 'Không thể tạo ảnh. Vui lòng thử lại sau.',
      errors: [error.message]
    });
  }
});

/**
 * POST /api/generate-images/regenerate
 * Regenerate a single image slot
 */
router.post('/regenerate', async (req: Request, res: Response) => {
  try {
    const { slot, ...propertyInput } = req.body;

    // Validate slot
    if (!slot || !['facade', 'interior', 'neighborhood'].includes(slot)) {
      return res.status(400).json({
        success: false,
        errors: ['Valid slot is required (facade, interior, neighborhood)']
      });
    }

    // Parse numeric fields
    if (typeof propertyInput.area === 'string') {
      propertyInput.area = parseFloat(propertyInput.area);
    }
    if (typeof propertyInput.price === 'string') {
      const priceStr = propertyInput.price.toLowerCase().replace(/\s/g, '');
      if (priceStr.includes('tỷ') || priceStr.includes('ty')) {
        const num = parseFloat(priceStr.replace(/[^\d.]/g, ''));
        propertyInput.price = num * 1_000_000_000;
      } else {
        propertyInput.price = parseFloat(priceStr.replace(/[^\d.]/g, ''));
      }
    }

    // Validate input
    const validation = validateImageInput(propertyInput);
    if (!validation.valid) {
      return res.status(400).json({
        success: false,
        errors: validation.errors
      });
    }

    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';

    console.log(`Regenerating ${slot} image for:`, propertyInput.address);

    const result = await regenerateImage(
      propertyInput as PropertyImageInput,
      slot as ImageSlot,
      {},
      clientIp
    );

    if (!result) {
      return res.status(500).json({
        success: false,
        message: 'Không thể tạo lại ảnh. Vui lòng thử lại.',
        errors: ['Regeneration failed']
      });
    }

    res.json({
      success: true,
      image: result
    });

  } catch (error: any) {
    console.error('Image regeneration error:', error);

    if (error.message?.includes('Rate limit')) {
      return res.status(429).json({
        success: false,
        message: 'Đã vượt quá giới hạn yêu cầu. Vui lòng thử lại sau.',
        errors: [error.message]
      });
    }

    res.status(500).json({
      success: false,
      message: 'Không thể tạo lại ảnh. Vui lòng thử lại sau.',
      errors: [error.message]
    });
  }
});

/**
 * GET /api/generate-images/status
 * Get image service status
 */
router.get('/status', (req: Request, res: Response) => {
  const status = getImageServiceStatus();
  res.json(status);
});

export default router;
