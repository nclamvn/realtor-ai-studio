import OpenAI from 'openai';

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY,
  dangerouslyAllowBrowser: true // For MVP - production should use backend
});

export async function generatePropertyDescription(propertyData) {
  const {
    address,
    area,
    price,
    bedrooms,
    bathrooms,
    condition,
    legal,
    amenities,
    pros,
    cons,
    context,
    sellerGoal
  } = propertyData;

  const prompt = `Bạn là một chuyên gia marketing bất động sản chuyên nghiệp tại Việt Nam.

THÔNG TIN BẤT ĐỘNG SẢN:
- Địa chỉ: ${address}
- Diện tích: ${area} m²
- Giá bán: ${price}
- Số phòng ngủ: ${bedrooms}
- Số phòng tắm: ${bathrooms}
- Tình trạng: ${condition}
- Pháp lý: ${legal}
- Tiện ích xung quanh: ${amenities}
- Ưu điểm: ${pros}
- Nhược điểm: ${cons}
- Bối cảnh chủ nhà: ${context}
- Mục tiêu người bán: ${sellerGoal}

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

  try {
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
    return JSON.parse(content);
  } catch (error) {
    console.error('AI Generation Error:', error);
    throw new Error('Không thể tạo mô tả. Vui lòng kiểm tra API key.');
  }
}
