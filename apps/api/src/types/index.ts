// Shared types for RealEstate Auto-Profile Studio

export interface PropertyInput {
  address: string;
  area: string;
  price: string;
  bedrooms: string;
  bathrooms: string;
  condition: string;
  legal: string;
  amenities: string;
  pros: string;
  cons: string;
  context: string;
  sellerGoal: string;
}

export interface LocationAnalysis {
  strengths: string;
  weaknesses: string;
  suitableFor: string;
  transportation: string;
}

export interface PriceStrategy {
  assessment: string;
  recommendation: string;
  negotiationTips: string;
}

export interface RealEstateProfile {
  shortDescription: string;    // 80-120 words for ads
  longDescription: string;      // 250-450 words for clients
  usp: string[];                // 3-5 unique selling points
  buyerPersona: string;         // Target customer description
  locationAnalysis: LocationAnalysis;
  priceStrategy: PriceStrategy;
}

export interface BrandingConfig {
  // Agent Information
  agentName: string;
  agentPhone: string;
  agentEmail?: string;
  agentTitle?: string;          // e.g., "Chuyên gia BĐS khu Nam"
  agentAvatarUrl?: string;

  // Brand Information
  brandName: string;
  brandLogoUrl?: string;
  tagline?: string;

  // Colors (Vibecode UI compatible)
  primaryColor?: string;        // hex, default: #7c3aed (violet)
  accentColor?: string;         // hex, default: #6366f1 (indigo)
  textColor?: string;           // hex, default: #1f2937 (gray-800)
  backgroundColor?: string;     // hex, default: #ffffff

  // Typography
  headingFont?: string;
  bodyFont?: string;
}

export interface ExportPdfRequest {
  property: PropertyInput;
  profile: RealEstateProfile;
  branding: BrandingConfig;
}

// Default branding config
export const DEFAULT_BRANDING: Partial<BrandingConfig> = {
  primaryColor: '#7c3aed',      // Vibecode violet
  accentColor: '#6366f1',       // Vibecode indigo
  textColor: '#1f2937',         // Gray-800
  backgroundColor: '#ffffff',
  headingFont: 'system-ui, -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
  bodyFont: 'system-ui, -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
  tagline: 'RealEstate Auto-Profile Studio',
};

// ============================================
// AI ADVISOR TYPES (Phase 5)
// ============================================

// Module 1: Pricing Engine
export interface PricingAnalysis {
  suggestedPriceRange: {
    min: string;
    max: string;
  };
  negotiationMargin: string;
  marketComparison: string;
  pricingStrategy: string;
  risks: {
    tooHigh: string;
    tooLow: string;
  };
  recommendation: string;
}

// Module 2: Buyer Persona Engine
export interface BuyerPersonaAnalysis {
  primaryBuyer: {
    type: string;
    ageRange: string;
    income: string;
    motivation: string;
    concerns: string[];
    triggers: string[];
  };
  secondaryBuyers: Array<{
    type: string;
    reason: string;
  }>;
  approachStrategy: string;
  keyMessages: string[];
}

// Module 3: Market Strategy Engine
export interface MarketStrategy {
  topUSPs: string[];
  suggestedTitle: string;
  seoKeywords: string[];
  highlightPoints: string[];
  photoSuggestions: string[];
  openingMessage: string;
  stagingTips: string[];
}

// Module 4: Marketing Engine
export interface MarketingContent {
  facebookAd: string;
  zaloPost: string;
  groupPost: string;
  seoDescription: string;
  shortCaptions: string[];
  hashtags: string[];
  luxuryDescription: string;
}

// Full Advisor Report
export interface AdvisorReport {
  pricing: PricingAnalysis;
  buyerPersona: BuyerPersonaAnalysis;
  strategy: MarketStrategy;
  marketing: MarketingContent;
  generatedAt: string;
}
