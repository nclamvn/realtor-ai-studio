import { Router, Request, Response } from 'express';
import OpenAI from 'openai';

const router = Router();

// Helper function to get OpenAI client (lazy initialization)
function getOpenAIClient() {
  return new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
  });
}

// TypeScript interfaces
interface PropertyInput {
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

interface ProfileOutput {
  shortDescription: string;
  longDescription: string;
  usp: string[];
  buyerPersona: string;
  locationAnalysis: {
    strengths: string;
    weaknesses: string;
    suitableFor: string;
    transportation: string;
  };
  priceStrategy: {
    assessment: string;
    recommendation: string;
    negotiationTips: string;
  };
}

// POST /api/generate-profile
router.post('/generate-profile', async (req: Request, res: Response) => {
  try {
    const propertyData: PropertyInput = req.body;

    // Basic validation
    if (!propertyData.address || !propertyData.area || !propertyData.price) {
      return res.status(400).json({
        error: 'Missing required fields',
        required: ['address', 'area', 'price']
      });
    }

    // Check OpenAI API key
    if (!process.env.OPENAI_API_KEY) {
      return res.status(500).json({
        error: 'Server configuration error',
        message: 'OpenAI API key not configured'
      });
    }

    // Construct prompt
    const prompt = `Bạn là một chuyên gia marketing bất động sản chuyên nghiệp tại Việt Nam.

THÔNG TIN BẤT ĐỘNG SẢN:
- Địa chỉ: ${propertyData.address}
- Diện tích: ${propertyData.area} m²
- Giá bán: ${propertyData.price}
- Số phòng ngủ: ${propertyData.bedrooms}
- Số phòng tắm: ${propertyData.bathrooms}
- Tình trạng: ${propertyData.condition}
- Pháp lý: ${propertyData.legal}
- Tiện ích xung quanh: ${propertyData.amenities}
- Ưu điểm: ${propertyData.pros}
- Nhược điểm: ${propertyData.cons}
- Bối cảnh chủ nhà: ${propertyData.context}
- Mục tiêu người bán: ${propertyData.sellerGoal}

Hãy tạo:

1. MÔ TẢ NGẮN (80-120 từ) - để chạy Facebook Ads:
[Viết mô tả hấp dẫn, ngắn gọn, tập trung vào điểm nổi bật nhất]

2. MÔ TẢ DÀI (250-450 từ) - để gửi khách hàng:
[Viết mô tả chi tiết, chuyên nghiệp, có cấu trúc rõ ràng]

3. USP (Unique Selling Points) - 3-5 điểm:
[Liệt kê các điểm bán hàng độc đáo]

4. BUYER PERSONA - Khách hàng lý tưởng:
[Mô tả chi tiết 2-3 nhóm khách hàng phù hợp nhất]

5. PHÂN TÍCH VỊ TRÍ:
- Điểm mạnh về vị trí
- Điểm yếu về vị trí
- Phù hợp với ai
- Giao thông & tiện ích

6. CHIẾN LƯỢC GIÁ:
- Đánh giá giá hiện tại (cao/hợp lý/thấp)
- Giá đề xuất (nếu cần điều chỉnh)
- Chiến lược thương lượng

Trả về dưới dạng JSON với cấu trúc:
{
  "shortDescription": "...",
  "longDescription": "...",
  "usp": ["...", "...", "..."],
  "buyerPersona": "...",
  "locationAnalysis": {
    "strengths": "...",
    "weaknesses": "...",
    "suitableFor": "...",
    "transportation": "..."
  },
  "priceStrategy": {
    "assessment": "...",
    "recommendation": "...",
    "negotiationTips": "..."
  }
}`;

    console.log('🤖 Calling OpenAI API...');

    // Call OpenAI
    const openai = getOpenAIClient();
    const response = await openai.chat.completions.create({
      model: "gpt-4-turbo-preview",
      messages: [
        {
          role: "system",
          content: "Bạn là chuyên gia marketing bất động sản hàng đầu Việt Nam. Trả về JSON hợp lệ."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      response_format: { type: "json_object" },
      temperature: 0.8
    });

    const content = response.choices[0].message.content;

    if (!content) {
      throw new Error('OpenAI returned empty response');
    }

    // Parse JSON response
    const profile: ProfileOutput = JSON.parse(content);

    console.log('✅ Profile generated successfully');

    // Return profile
    res.json(profile);

  } catch (error: any) {
    console.error('❌ Error generating profile:', error);

    // Handle OpenAI specific errors
    if (error.code === 'invalid_api_key') {
      return res.status(401).json({
        error: 'Invalid OpenAI API key',
        message: 'Please check your OPENAI_API_KEY configuration'
      });
    }

    if (error.code === 'insufficient_quota') {
      return res.status(402).json({
        error: 'OpenAI quota exceeded',
        message: 'Please check your OpenAI account billing'
      });
    }

    // Handle JSON parse errors
    if (error instanceof SyntaxError) {
      return res.status(500).json({
        error: 'Failed to parse AI response',
        message: 'The AI returned an invalid response format'
      });
    }

    // Generic error
    res.status(500).json({
      error: 'Failed to generate profile',
      message: error.message || 'An unexpected error occurred'
    });
  }
});

export { router as generateProfileRouter };
