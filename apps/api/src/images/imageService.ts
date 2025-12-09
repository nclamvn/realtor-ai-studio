/**
 * AI Image Generation Service
 * Provider-agnostic architecture for generating real estate images
 */

import OpenAI from 'openai';
import {
  PropertyImageInput,
  ImageSlot,
  buildImagePrompts,
  buildSinglePrompt
} from './promptBuilder';

// Types
export interface GeneratedImage {
  slot: ImageSlot;
  url: string;
  prompt: string;
  revisedPrompt?: string;
  seed?: number;
}

export interface ImageGenerationResult {
  success: boolean;
  images: GeneratedImage[];
  errors?: string[];
  totalTime?: number;
}

export interface ImageProviderConfig {
  provider: 'openai' | 'stability' | 'midjourney';
  model?: string;
  size?: string;
  quality?: string;
}

// Default config
const DEFAULT_CONFIG: ImageProviderConfig = {
  provider: 'openai',
  model: 'dall-e-3',
  size: '1792x1024', // Landscape for real estate
  quality: 'standard' // 'hd' for higher quality but 2x cost
};

// Rate limiting simple in-memory store
const rateLimitStore: Map<string, { count: number; resetTime: number }> = new Map();
const RATE_LIMIT_MAX = 10; // Max requests per hour
const RATE_LIMIT_WINDOW = 60 * 60 * 1000; // 1 hour in ms

/**
 * Check rate limit for IP
 */
function checkRateLimit(ip: string): { allowed: boolean; remaining: number } {
  const now = Date.now();
  const entry = rateLimitStore.get(ip);

  if (!entry || now > entry.resetTime) {
    rateLimitStore.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW });
    return { allowed: true, remaining: RATE_LIMIT_MAX - 1 };
  }

  if (entry.count >= RATE_LIMIT_MAX) {
    return { allowed: false, remaining: 0 };
  }

  entry.count++;
  return { allowed: true, remaining: RATE_LIMIT_MAX - entry.count };
}

/**
 * Initialize OpenAI client lazily
 */
let openaiClient: OpenAI | null = null;

function getOpenAIClient(): OpenAI {
  if (!openaiClient) {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      throw new Error('OPENAI_API_KEY is not configured');
    }
    openaiClient = new OpenAI({ apiKey });
  }
  return openaiClient;
}

/**
 * Generate a single image using OpenAI DALL-E
 */
async function generateWithOpenAI(
  prompt: string,
  config: ImageProviderConfig
): Promise<{ url: string; revisedPrompt?: string }> {
  const client = getOpenAIClient();

  try {
    const response = await client.images.generate({
      model: config.model || 'dall-e-3',
      prompt: prompt,
      n: 1,
      size: (config.size as '1024x1024' | '1792x1024' | '1024x1792') || '1792x1024',
      quality: (config.quality as 'standard' | 'hd') || 'standard',
      response_format: 'url'
    });

    if (!response.data || response.data.length === 0) {
      throw new Error('No image data in response');
    }

    const imageData = response.data[0];
    if (!imageData?.url) {
      throw new Error('No image URL in response');
    }

    return {
      url: imageData.url,
      revisedPrompt: imageData.revised_prompt
    };
  } catch (error: any) {
    console.error('OpenAI image generation error:', error.message);
    throw error;
  }
}

/**
 * Generate all 3 images for a property
 */
export async function generatePropertyImages(
  input: PropertyImageInput,
  config: Partial<ImageProviderConfig> = {},
  clientIp?: string
): Promise<ImageGenerationResult> {
  const startTime = Date.now();
  const finalConfig = { ...DEFAULT_CONFIG, ...config };

  // Check rate limit
  if (clientIp) {
    const rateCheck = checkRateLimit(clientIp);
    if (!rateCheck.allowed) {
      return {
        success: false,
        images: [],
        errors: ['Rate limit exceeded. Please try again later.']
      };
    }
  }

  // Build prompts
  const prompts = buildImagePrompts(input);
  const images: GeneratedImage[] = [];
  const errors: string[] = [];

  // Generate images in parallel (with some delay to avoid rate limits)
  const generatePromises = prompts.map(async (promptData, index) => {
    // Stagger requests slightly
    await new Promise(resolve => setTimeout(resolve, index * 500));

    try {
      const result = await generateWithOpenAI(promptData.prompt, finalConfig);

      return {
        slot: promptData.slot,
        url: result.url,
        prompt: promptData.prompt,
        revisedPrompt: result.revisedPrompt
      } as GeneratedImage;
    } catch (error: any) {
      errors.push(`Failed to generate ${promptData.slot}: ${error.message}`);
      return null;
    }
  });

  const results = await Promise.all(generatePromises);

  // Filter successful results
  for (const result of results) {
    if (result) {
      images.push(result);
    }
  }

  const totalTime = Date.now() - startTime;

  return {
    success: images.length > 0,
    images,
    errors: errors.length > 0 ? errors : undefined,
    totalTime
  };
}

/**
 * Regenerate a single image slot
 */
export async function regenerateImage(
  input: PropertyImageInput,
  slot: ImageSlot,
  config: Partial<ImageProviderConfig> = {},
  clientIp?: string
): Promise<GeneratedImage | null> {
  const finalConfig = { ...DEFAULT_CONFIG, ...config };

  // Check rate limit
  if (clientIp) {
    const rateCheck = checkRateLimit(clientIp);
    if (!rateCheck.allowed) {
      throw new Error('Rate limit exceeded. Please try again later.');
    }
  }

  const promptData = buildSinglePrompt(input, slot);

  try {
    const result = await generateWithOpenAI(promptData.prompt, finalConfig);

    return {
      slot: promptData.slot,
      url: result.url,
      prompt: promptData.prompt,
      revisedPrompt: result.revisedPrompt
    };
  } catch (error: any) {
    console.error(`Failed to regenerate ${slot}:`, error.message);
    return null;
  }
}

/**
 * Validate input for image generation
 */
export function validateImageInput(input: any): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (!input.address || typeof input.address !== 'string') {
    errors.push('Address is required');
  }

  if (!input.type || !['house', 'apartment', 'villa', 'land', 'shophouse'].includes(input.type)) {
    errors.push('Valid property type is required (house, apartment, villa, land, shophouse)');
  }

  if (!input.area || typeof input.area !== 'number' || input.area <= 0) {
    errors.push('Valid area (positive number) is required');
  }

  if (!input.price || typeof input.price !== 'number' || input.price <= 0) {
    errors.push('Valid price (positive number) is required');
  }

  return {
    valid: errors.length === 0,
    errors
  };
}

/**
 * Get service status and configuration
 */
export function getImageServiceStatus(): {
  enabled: boolean;
  provider: string;
  model: string;
  rateLimit: number;
} {
  const hasApiKey = !!process.env.OPENAI_API_KEY;

  return {
    enabled: hasApiKey,
    provider: DEFAULT_CONFIG.provider,
    model: DEFAULT_CONFIG.model || 'dall-e-3',
    rateLimit: RATE_LIMIT_MAX
  };
}
