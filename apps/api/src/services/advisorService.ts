/**
 * AI Advisor Service
 * Phase 5 - Real Estate AI Advisor with 4 specialized modules
 */

import OpenAI from 'openai';
import {
  PropertyInput,
  PricingAnalysis,
  BuyerPersonaAnalysis,
  MarketStrategy,
  MarketingContent,
  AdvisorReport
} from '../types';

// Lazy-load OpenAI client
let openaiClient: OpenAI | null = null;

function getOpenAI(): OpenAI {
  if (!openaiClient) {
    openaiClient = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
  }
  return openaiClient;
}

// ============================================
// MODULE 1: PRICING ENGINE
// ============================================

const PRICING_PROMPT = `Bạn là chuyên gia định giá bất động sản tại Việt Nam với 15+ năm kinh nghiệm.
Phân tích và đưa ra đánh giá định giá chuyên sâu cho bất động sản sau.

THÔNG TIN BẤT ĐỘNG SẢN:
- Địa chỉ: {address}
- Diện tích: {area}
- Giá đề xuất: {price}
- Số phòng ngủ: {bedrooms}
- Số phòng tắm: {bathrooms}
- Tình trạng: {condition}
- Pháp lý: {legal}
- Tiện ích xung quanh: {amenities}
- Ưu điểm: {pros}
- Nhược điểm: {cons}

YÊU CẦU PHÂN TÍCH:
1. Đánh giá giá đề xuất so với thị trường
2. Đưa ra dải giá hợp lý (min-max)
3. Biên độ đàm phán khuyến nghị
4. Rủi ro nếu đặt giá quá cao/thấp
5. Chiến lược định giá cụ thể

Trả về JSON với format:
{
  "suggestedPriceRange": {
    "min": "số tiền (VD: 5.2 tỷ)",
    "max": "số tiền (VD: 5.6 tỷ)"
  },
  "negotiationMargin": "biên độ đàm phán (VD: 80-120 triệu)",
  "marketComparison": "so sánh với thị trường (2-3 câu)",
  "pricingStrategy": "chiến lược định giá chi tiết (3-4 câu)",
  "risks": {
    "tooHigh": "rủi ro nếu đặt giá cao (2 câu)",
    "tooLow": "rủi ro nếu đặt giá thấp (2 câu)"
  },
  "recommendation": "khuyến nghị cụ thể cho môi giới (2-3 câu)"
}`;

export async function analyzePricing(property: PropertyInput): Promise<PricingAnalysis> {
  const openai = getOpenAI();

  const prompt = PRICING_PROMPT
    .replace('{address}', property.address)
    .replace('{area}', property.area)
    .replace('{price}', property.price)
    .replace('{bedrooms}', property.bedrooms)
    .replace('{bathrooms}', property.bathrooms)
    .replace('{condition}', property.condition)
    .replace('{legal}', property.legal)
    .replace('{amenities}', property.amenities || 'Không có thông tin')
    .replace('{pros}', property.pros || 'Không có thông tin')
    .replace('{cons}', property.cons || 'Không có thông tin');

  const response = await openai.chat.completions.create({
    model: 'gpt-4-turbo-preview',
    messages: [
      {
        role: 'system',
        content: 'Bạn là AI chuyên gia định giá BĐS Việt Nam. Luôn trả về JSON hợp lệ, không markdown.'
      },
      { role: 'user', content: prompt }
    ],
    temperature: 0.7,
    response_format: { type: 'json_object' }
  });

  const result = JSON.parse(response.choices[0].message.content || '{}');
  return result as PricingAnalysis;
}

// ============================================
// MODULE 2: BUYER PERSONA ENGINE
// ============================================

const BUYER_PERSONA_PROMPT = `Bạn là chuyên gia phân tích khách hàng BĐS với hiểu biết sâu về tâm lý người mua nhà Việt Nam.
Phân tích và xác định chân dung khách hàng phù hợp nhất cho bất động sản sau.

THÔNG TIN BẤT ĐỘNG SẢN:
- Địa chỉ: {address}
- Diện tích: {area}
- Giá: {price}
- Số phòng ngủ: {bedrooms}
- Số phòng tắm: {bathrooms}
- Tình trạng: {condition}
- Pháp lý: {legal}
- Tiện ích xung quanh: {amenities}
- Ưu điểm: {pros}
- Nhược điểm: {cons}

YÊU CẦU PHÂN TÍCH:
1. Xác định nhóm khách hàng chính phù hợp nhất
2. Phân tích tâm lý, động lực, lo ngại của họ
3. Xác định các "trigger" khiến họ quyết định mua
4. Gợi ý nhóm khách hàng phụ
5. Chiến lược tiếp cận và thông điệp chính

Trả về JSON với format:
{
  "primaryBuyer": {
    "type": "loại khách hàng (VD: Gia đình trẻ 2 con)",
    "ageRange": "độ tuổi (VD: 30-40 tuổi)",
    "income": "thu nhập ước tính (VD: 40-60 triệu/tháng)",
    "motivation": "động lực mua nhà (2-3 câu)",
    "concerns": ["lo ngại 1", "lo ngại 2", "lo ngại 3"],
    "triggers": ["trigger 1", "trigger 2", "trigger 3"]
  },
  "secondaryBuyers": [
    {"type": "nhóm khách phụ 1", "reason": "lý do phù hợp"},
    {"type": "nhóm khách phụ 2", "reason": "lý do phù hợp"}
  ],
  "approachStrategy": "chiến lược tiếp cận nhóm khách chính (3-4 câu)",
  "keyMessages": ["thông điệp 1", "thông điệp 2", "thông điệp 3"]
}`;

export async function analyzeBuyerPersona(property: PropertyInput): Promise<BuyerPersonaAnalysis> {
  const openai = getOpenAI();

  const prompt = BUYER_PERSONA_PROMPT
    .replace('{address}', property.address)
    .replace('{area}', property.area)
    .replace('{price}', property.price)
    .replace('{bedrooms}', property.bedrooms)
    .replace('{bathrooms}', property.bathrooms)
    .replace('{condition}', property.condition)
    .replace('{legal}', property.legal)
    .replace('{amenities}', property.amenities || 'Không có thông tin')
    .replace('{pros}', property.pros || 'Không có thông tin')
    .replace('{cons}', property.cons || 'Không có thông tin');

  const response = await openai.chat.completions.create({
    model: 'gpt-4-turbo-preview',
    messages: [
      {
        role: 'system',
        content: 'Bạn là AI chuyên gia phân tích khách hàng BĐS Việt Nam. Luôn trả về JSON hợp lệ, không markdown.'
      },
      { role: 'user', content: prompt }
    ],
    temperature: 0.7,
    response_format: { type: 'json_object' }
  });

  const result = JSON.parse(response.choices[0].message.content || '{}');
  return result as BuyerPersonaAnalysis;
}

// ============================================
// MODULE 3: MARKET STRATEGY ENGINE
// ============================================

const MARKET_STRATEGY_PROMPT = `Bạn là chuyên gia marketing BĐS với kinh nghiệm bán hàng trăm căn nhà tại Việt Nam.
Xây dựng chiến lược marketing và bán hàng cho bất động sản sau.

THÔNG TIN BẤT ĐỘNG SẢN:
- Địa chỉ: {address}
- Diện tích: {area}
- Giá: {price}
- Số phòng ngủ: {bedrooms}
- Số phòng tắm: {bathrooms}
- Tình trạng: {condition}
- Pháp lý: {legal}
- Tiện ích xung quanh: {amenities}
- Ưu điểm: {pros}
- Nhược điểm: {cons}

YÊU CẦU:
1. 5 USP mạnh nhất (điểm bán hàng độc đáo)
2. Tiêu đề bài đăng hấp dẫn
3. Từ khóa SEO cho tin rao
4. Điểm cần highlight khi dẫn khách xem nhà
5. Gợi ý góc chụp ảnh
6. Câu mở đầu khi nhắn tin khách
7. Gợi ý staging/decor nếu cần

Trả về JSON với format:
{
  "topUSPs": ["USP 1", "USP 2", "USP 3", "USP 4", "USP 5"],
  "suggestedTitle": "tiêu đề bài đăng hấp dẫn",
  "seoKeywords": ["keyword1", "keyword2", "keyword3", "keyword4", "keyword5"],
  "highlightPoints": ["điểm highlight 1", "điểm highlight 2", "điểm highlight 3"],
  "photoSuggestions": ["góc chụp 1", "góc chụp 2", "góc chụp 3", "góc chụp 4"],
  "openingMessage": "câu nhắn tin mở đầu cho khách tiềm năng",
  "stagingTips": ["tip staging 1", "tip staging 2", "tip staging 3"]
}`;

export async function analyzeMarketStrategy(property: PropertyInput): Promise<MarketStrategy> {
  const openai = getOpenAI();

  const prompt = MARKET_STRATEGY_PROMPT
    .replace('{address}', property.address)
    .replace('{area}', property.area)
    .replace('{price}', property.price)
    .replace('{bedrooms}', property.bedrooms)
    .replace('{bathrooms}', property.bathrooms)
    .replace('{condition}', property.condition)
    .replace('{legal}', property.legal)
    .replace('{amenities}', property.amenities || 'Không có thông tin')
    .replace('{pros}', property.pros || 'Không có thông tin')
    .replace('{cons}', property.cons || 'Không có thông tin');

  const response = await openai.chat.completions.create({
    model: 'gpt-4-turbo-preview',
    messages: [
      {
        role: 'system',
        content: 'Bạn là AI chuyên gia marketing BĐS Việt Nam. Luôn trả về JSON hợp lệ, không markdown.'
      },
      { role: 'user', content: prompt }
    ],
    temperature: 0.7,
    response_format: { type: 'json_object' }
  });

  const result = JSON.parse(response.choices[0].message.content || '{}');
  return result as MarketStrategy;
}

// ============================================
// MODULE 4: MARKETING ENGINE
// ============================================

const MARKETING_CONTENT_PROMPT = `Bạn là copywriter chuyên viết nội dung BĐS cao cấp với phong cách thuyết phục và chuyên nghiệp.
Tạo bộ nội dung marketing đa kênh cho bất động sản sau.

THÔNG TIN BẤT ĐỘNG SẢN:
- Địa chỉ: {address}
- Diện tích: {area}
- Giá: {price}
- Số phòng ngủ: {bedrooms}
- Số phòng tắm: {bathrooms}
- Tình trạng: {condition}
- Pháp lý: {legal}
- Tiện ích xung quanh: {amenities}
- Ưu điểm: {pros}

YÊU CẦU TẠO NỘI DUNG:
1. Bài đăng Facebook Ads (150-200 từ, có emoji, CTA rõ)
2. Bài đăng Zalo (100-150 từ, thân thiện)
3. Bài đăng Group BĐS (80-120 từ, trực tiếp)
4. Mô tả SEO cho tin rao (200-250 từ)
5. 3 caption ngắn (mỗi cái 20-30 từ)
6. 5 hashtags mạnh
7. Mô tả phong cách luxury (100-150 từ)

Trả về JSON với format:
{
  "facebookAd": "nội dung Facebook Ads",
  "zaloPost": "nội dung Zalo",
  "groupPost": "nội dung Group BĐS",
  "seoDescription": "mô tả SEO",
  "shortCaptions": ["caption 1", "caption 2", "caption 3"],
  "hashtags": ["#hashtag1", "#hashtag2", "#hashtag3", "#hashtag4", "#hashtag5"],
  "luxuryDescription": "mô tả phong cách luxury"
}`;

export async function generateMarketingContent(property: PropertyInput): Promise<MarketingContent> {
  const openai = getOpenAI();

  const prompt = MARKETING_CONTENT_PROMPT
    .replace('{address}', property.address)
    .replace('{area}', property.area)
    .replace('{price}', property.price)
    .replace('{bedrooms}', property.bedrooms)
    .replace('{bathrooms}', property.bathrooms)
    .replace('{condition}', property.condition)
    .replace('{legal}', property.legal)
    .replace('{amenities}', property.amenities || 'Không có thông tin')
    .replace('{pros}', property.pros || 'Không có thông tin');

  const response = await openai.chat.completions.create({
    model: 'gpt-4-turbo-preview',
    messages: [
      {
        role: 'system',
        content: 'Bạn là AI copywriter BĐS cao cấp Việt Nam. Luôn trả về JSON hợp lệ, không markdown.'
      },
      { role: 'user', content: prompt }
    ],
    temperature: 0.8,
    response_format: { type: 'json_object' }
  });

  const result = JSON.parse(response.choices[0].message.content || '{}');
  return result as MarketingContent;
}

// ============================================
// FULL ADVISOR REPORT (All 4 modules)
// ============================================

export async function generateFullAdvisorReport(property: PropertyInput): Promise<AdvisorReport> {
  console.log('🧠 Generating full AI Advisor report...');

  // Run all 4 modules in parallel for speed
  const [pricing, buyerPersona, strategy, marketing] = await Promise.all([
    analyzePricing(property),
    analyzeBuyerPersona(property),
    analyzeMarketStrategy(property),
    generateMarketingContent(property)
  ]);

  console.log('✅ AI Advisor report generated successfully');

  return {
    pricing,
    buyerPersona,
    strategy,
    marketing,
    generatedAt: new Date().toISOString()
  };
}
