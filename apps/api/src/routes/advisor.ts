/**
 * AI Advisor Routes
 * Phase 5 - Real Estate AI Advisor API endpoints
 */

import { Router, Request, Response } from 'express';
import { PropertyInput } from '../types';
import {
  analyzePricing,
  analyzeBuyerPersona,
  analyzeMarketStrategy,
  generateMarketingContent,
  generateFullAdvisorReport
} from '../services/advisorService';

const router = Router();

// POST /api/advisor/pricing - Pricing Engine
router.post('/pricing', async (req: Request, res: Response) => {
  try {
    const property: PropertyInput = req.body.property;

    if (!property || !property.address) {
      return res.status(400).json({
        error: 'Missing property data',
        required: ['property.address']
      });
    }

    console.log('💰 Analyzing pricing for:', property.address);
    const result = await analyzePricing(property);

    res.json({
      success: true,
      data: result
    });

  } catch (error: any) {
    console.error('❌ Pricing analysis failed:', error);
    res.status(500).json({
      error: 'Pricing analysis failed',
      message: error.message
    });
  }
});

// POST /api/advisor/buyer - Buyer Persona Engine
router.post('/buyer', async (req: Request, res: Response) => {
  try {
    const property: PropertyInput = req.body.property;

    if (!property || !property.address) {
      return res.status(400).json({
        error: 'Missing property data',
        required: ['property.address']
      });
    }

    console.log('👥 Analyzing buyer persona for:', property.address);
    const result = await analyzeBuyerPersona(property);

    res.json({
      success: true,
      data: result
    });

  } catch (error: any) {
    console.error('❌ Buyer persona analysis failed:', error);
    res.status(500).json({
      error: 'Buyer persona analysis failed',
      message: error.message
    });
  }
});

// POST /api/advisor/strategy - Market Strategy Engine
router.post('/strategy', async (req: Request, res: Response) => {
  try {
    const property: PropertyInput = req.body.property;

    if (!property || !property.address) {
      return res.status(400).json({
        error: 'Missing property data',
        required: ['property.address']
      });
    }

    console.log('📊 Analyzing market strategy for:', property.address);
    const result = await analyzeMarketStrategy(property);

    res.json({
      success: true,
      data: result
    });

  } catch (error: any) {
    console.error('❌ Market strategy analysis failed:', error);
    res.status(500).json({
      error: 'Market strategy analysis failed',
      message: error.message
    });
  }
});

// POST /api/advisor/marketing - Marketing Content Engine
router.post('/marketing', async (req: Request, res: Response) => {
  try {
    const property: PropertyInput = req.body.property;

    if (!property || !property.address) {
      return res.status(400).json({
        error: 'Missing property data',
        required: ['property.address']
      });
    }

    console.log('📝 Generating marketing content for:', property.address);
    const result = await generateMarketingContent(property);

    res.json({
      success: true,
      data: result
    });

  } catch (error: any) {
    console.error('❌ Marketing content generation failed:', error);
    res.status(500).json({
      error: 'Marketing content generation failed',
      message: error.message
    });
  }
});

// POST /api/advisor/full - Full Advisor Report (All 4 modules)
router.post('/full', async (req: Request, res: Response) => {
  try {
    const property: PropertyInput = req.body.property;

    if (!property || !property.address) {
      return res.status(400).json({
        error: 'Missing property data',
        required: ['property.address']
      });
    }

    console.log('🧠 Generating full AI Advisor report for:', property.address);
    const result = await generateFullAdvisorReport(property);

    res.json({
      success: true,
      data: result
    });

  } catch (error: any) {
    console.error('❌ Full advisor report generation failed:', error);
    res.status(500).json({
      error: 'Full advisor report generation failed',
      message: error.message
    });
  }
});

export { router as advisorRouter };
