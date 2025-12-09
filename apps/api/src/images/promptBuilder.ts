/**
 * AI Image Prompt Builder for Real Estate
 * Generates optimized prompts for facade, interior, and neighborhood images
 */

export type PropertyType = 'house' | 'apartment' | 'villa' | 'land' | 'shophouse';
export type StyleType = 'classic' | 'modern' | 'luxury' | 'minimal';
export type ToneType = 'bright' | 'neutral' | 'warm';
export type ImageSlot = 'facade' | 'interior' | 'neighborhood';

export interface PropertyImageInput {
  address: string;
  type: PropertyType;
  area: number;
  price: number;
  bedrooms?: number;
  bathrooms?: number;
  style?: StyleType;
  tone?: ToneType;
  usage?: 'family' | 'office' | 'investment';
  locale?: string;
}

export interface ImagePrompt {
  slot: ImageSlot;
  prompt: string;
  negativePrompt: string;
}

/**
 * Extract district/area info from Vietnamese address
 */
function extractLocationContext(address: string): string {
  const lowerAddr = address.toLowerCase();

  // Check for premium districts
  if (lowerAddr.includes('quận 1') || lowerAddr.includes('q.1') || lowerAddr.includes('q1')) {
    return 'premium downtown district, high-rise buildings nearby';
  }
  if (lowerAddr.includes('quận 2') || lowerAddr.includes('q.2') || lowerAddr.includes('thủ đức')) {
    return 'modern urban area, new development zone';
  }
  if (lowerAddr.includes('quận 7') || lowerAddr.includes('q.7') || lowerAddr.includes('phú mỹ hưng')) {
    return 'planned urban area, wide boulevards, international community';
  }
  if (lowerAddr.includes('bình thạnh') || lowerAddr.includes('phú nhuận')) {
    return 'established residential area, tree-lined streets';
  }
  if (lowerAddr.includes('hà nội') || lowerAddr.includes('hanoi')) {
    return 'Hanoi urban context, mix of old and new architecture';
  }

  // Default Vietnamese urban context
  return 'Vietnamese urban residential area';
}

/**
 * Get property type description for prompts
 */
function getPropertyTypeDesc(type: PropertyType): {
  facade: string;
  interior: string;
  neighborhood: string;
} {
  const typeMap: Record<PropertyType, { facade: string; interior: string; neighborhood: string }> = {
    house: {
      facade: 'modern townhouse facade, 3-4 stories, narrow frontage typical Vietnamese style',
      interior: 'spacious living room, open floor plan, natural light',
      neighborhood: 'residential neighborhood, narrow streets, local shops'
    },
    apartment: {
      facade: 'luxury apartment building exterior, glass balconies, modern architecture',
      interior: 'high-rise apartment living room, city view through large windows',
      neighborhood: 'urban high-rise area, parks, amenities nearby'
    },
    villa: {
      facade: 'luxury villa facade, gated entrance, manicured garden, premium materials',
      interior: 'grand villa living space, high ceilings, premium furnishings, chandelier',
      neighborhood: 'exclusive gated community, wide roads, luxury cars'
    },
    land: {
      facade: 'vacant land plot with clear boundaries, corner lot, paved road access',
      interior: 'aerial view of land plot, surrounding development',
      neighborhood: 'developing area, new infrastructure, growth potential'
    },
    shophouse: {
      facade: 'commercial shophouse facade, ground floor retail, upper floors residential',
      interior: 'modern retail space ground floor, bright and welcoming',
      neighborhood: 'busy commercial street, pedestrian traffic, vibrant area'
    }
  };

  return typeMap[type] || typeMap.house;
}

/**
 * Get style modifiers for prompts
 */
function getStyleModifiers(style?: StyleType, tone?: ToneType): string {
  const styleMap: Record<StyleType, string> = {
    classic: 'classic elegant design, timeless aesthetics, warm wood tones',
    modern: 'contemporary modern design, clean lines, minimalist',
    luxury: 'ultra luxury premium design, designer furniture, high-end materials',
    minimal: 'minimalist Scandinavian design, white and neutral colors, simple forms'
  };

  const toneMap: Record<ToneType, string> = {
    bright: 'bright natural lighting, sunny atmosphere, white and light colors',
    neutral: 'neutral balanced lighting, earth tones, calm atmosphere',
    warm: 'warm golden hour lighting, cozy atmosphere, amber accents'
  };

  const styleStr = style ? styleMap[style] : styleMap.modern;
  const toneStr = tone ? toneMap[tone] : toneMap.bright;

  return `${styleStr}, ${toneStr}`;
}

/**
 * Build negative prompt to avoid common issues
 */
function buildNegativePrompt(): string {
  return 'text, watermark, logo, signature, blurry, low quality, distorted, unrealistic proportions, cartoon, anime, illustration, painting, sketch, people, humans, faces, cars in focus, clutter, messy, dark, gloomy, oversaturated';
}

/**
 * Build all 3 image prompts for a property
 */
export function buildImagePrompts(input: PropertyImageInput): ImagePrompt[] {
  const locationContext = extractLocationContext(input.address);
  const typeDesc = getPropertyTypeDesc(input.type);
  const styleModifiers = getStyleModifiers(input.style, input.tone);
  const negativePrompt = buildNegativePrompt();

  // Price tier affects luxury level
  const priceInBillion = input.price / 1_000_000_000;
  const luxuryLevel = priceInBillion > 10 ? 'ultra luxury' :
                      priceInBillion > 5 ? 'premium luxury' :
                      priceInBillion > 2 ? 'upscale' : 'modern quality';

  // Area affects scale description
  const sizeDesc = input.area > 200 ? 'spacious expansive' :
                   input.area > 100 ? 'generous sized' : 'efficient well-designed';

  const prompts: ImagePrompt[] = [
    {
      slot: 'facade',
      prompt: `Professional real estate photography, ${typeDesc.facade}, ${luxuryLevel} property, ${locationContext}, ${styleModifiers}, front elevation view, clear blue sky, well-maintained, architectural photography, 4K resolution, ultra realistic, sharp details, professional lighting, wide angle lens`,
      negativePrompt
    },
    {
      slot: 'interior',
      prompt: `Professional interior photography, ${typeDesc.interior}, ${sizeDesc} ${input.area}sqm space, ${luxuryLevel} finishes, ${styleModifiers}, ${input.bedrooms ? `${input.bedrooms} bedroom property` : ''}, staged for sale, magazine quality, 4K resolution, ultra realistic, sharp focus, natural and artificial lighting blend, wide angle interior shot`,
      negativePrompt
    },
    {
      slot: 'neighborhood',
      prompt: `Aerial street photography, ${typeDesc.neighborhood}, ${locationContext}, Vietnam urban landscape, tree-lined streets, clean infrastructure, lifestyle atmosphere, daytime sunny weather, 4K resolution, realistic photography, establishing shot, drone perspective or street level`,
      negativePrompt
    }
  ];

  return prompts;
}

/**
 * Build a single prompt for regeneration
 */
export function buildSinglePrompt(input: PropertyImageInput, slot: ImageSlot): ImagePrompt {
  const allPrompts = buildImagePrompts(input);
  const prompt = allPrompts.find(p => p.slot === slot);

  if (!prompt) {
    throw new Error(`Invalid slot: ${slot}`);
  }

  return prompt;
}
