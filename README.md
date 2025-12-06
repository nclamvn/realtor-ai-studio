# RealEstate Auto-Profile Studio (RAPS)

**Công cụ AI tạo trọn bộ hồ sơ bán bất động sản trong vài phút**

Dành cho môi giới bất động sản, team sale/marketing, nhà đầu tư tự bán tài sản.

---

## Tính năng

### Phase 1 (MVP) ✅
- ✅ Form nhập thông tin bất động sản chi tiết
- ✅ AI Description Generator (GPT-4)
  - Mô tả ngắn (80-120 từ) cho Facebook Ads
  - Mô tả dài (250-450 từ) gửi khách hàng
- ✅ Generate USP (Unique Selling Points)
- ✅ Buyer Persona Analysis
- ✅ Phân tích vị trí (điểm mạnh, yếu, phù hợp với ai)
- ✅ Chiến lược giá & thương lượng
- ✅ Export Landing Page HTML tĩnh
- ✅ Preview UI với copy clipboard

### Phase 2A (Backend & Security) ✅
- ✅ Backend Express + TypeScript API
- ✅ Monorepo structure (apps/web + apps/api)
- ✅ Secure OpenAI integration (API key on server)
- ✅ CORS & rate limiting

### Phase 2B-C (Coming Soon)
- [ ] PDF Generator với branding cá nhân
- [ ] AI Image Generation (DALL-E 3)
- [ ] Property History Database
- [ ] Template system

---

## Cấu trúc dự án

```
realtor-ai-studio/
├── apps/
│   ├── web/          # Frontend (Vite + React)
│   └── api/          # Backend (Express + TypeScript)
├── docs/
├── jobs/
└── README.md
```

---

## Cài đặt & Chạy

### 1. Clone và cài đặt dependencies

```bash
git clone <repo-url>
cd realtor-ai-studio
npm install
```

### 2. Setup Backend (API)

```bash
cd apps/api
cp .env.example .env
```

Mở `apps/api/.env` và thêm OpenAI API key:

```
OPENAI_API_KEY=sk-your-real-api-key-here
PORT=4000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

Lấy API key tại: https://platform.openai.com/api-keys

### 3. Chạy development (Frontend + Backend)

**Option 1: Chạy cả hai cùng lúc (Recommended)**

```bash
# Từ root directory
npm run dev
```

**Option 2: Chạy riêng từng service**

Terminal 1 (Backend):
```bash
npm run dev:api
```

Terminal 2 (Frontend):
```bash
npm run dev:web
```

### 4. Truy cập ứng dụng

- Frontend: http://localhost:5173
- Backend API: http://localhost:4000
- Health check: http://localhost:4000/health

---

## Cách sử dụng

1. **Điền form** với thông tin bất động sản:
   - Địa chỉ, diện tích, giá, số phòng
   - Tình trạng nhà, pháp lý
   - Tiện ích xung quanh, ưu/nhược điểm
   - Bối cảnh chủ nhà & mục tiêu bán

2. **Nhấn "Tạo hồ sơ bất động sản"**
   - Backend sẽ gọi OpenAI API
   - Đợi 10-30 giây

3. **Xem kết quả**:
   - Copy mô tả ngắn cho ads
   - Copy mô tả dài gửi khách
   - USP, Buyer Persona, Phân tích vị trí, Chiến lược giá

4. **Xuất Landing Page**:
   - Nhấn "Xuất Landing Page"
   - File HTML tự động download
   - Mở trong browser hoặc deploy lên hosting

---

## Tech Stack

### Frontend (`apps/web`)
- **Framework**: React 19 + Vite
- **Styling**: Tailwind CSS
- **HTTP Client**: Native Fetch API

### Backend (`apps/api`)
- **Runtime**: Node.js
- **Framework**: Express + TypeScript
- **AI**: OpenAI GPT-4 Turbo
- **Security**: CORS, Rate Limiting

---

## API Endpoints

### Backend API

**Base URL:** `http://localhost:4000`

#### Health Check
```
GET /health
Response: { status: "ok", message: "RealEstate API is running" }
```

#### Generate Property Profile
```
POST /api/generate-profile
Content-Type: application/json

Request Body:
{
  "address": "string",
  "area": "string",
  "price": "string",
  "bedrooms": "string",
  "bathrooms": "string",
  "condition": "string",
  "legal": "string",
  "amenities": "string",
  "pros": "string",
  "cons": "string",
  "context": "string",
  "sellerGoal": "string"
}

Response:
{
  "shortDescription": "string",
  "longDescription": "string",
  "usp": ["string"],
  "buyerPersona": "string",
  "locationAnalysis": {
    "strengths": "string",
    "weaknesses": "string",
    "suitableFor": "string",
    "transportation": "string"
  },
  "priceStrategy": {
    "assessment": "string",
    "recommendation": "string",
    "negotiationTips": "string"
  }
}
```

---

## Development Scripts

### Root
- `npm run dev` - Run both frontend and backend concurrently
- `npm run dev:web` - Run frontend only
- `npm run dev:api` - Run backend only
- `npm run build:web` - Build frontend for production
- `npm run build:api` - Build backend for production

### Frontend (`apps/web`)
- `npm run dev` - Start Vite dev server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

### Backend (`apps/api`)
- `npm run dev` - Start Express dev server with hot reload
- `npm run build` - Compile TypeScript to JavaScript
- `npm start` - Run production build

---

## Security

### API Key Protection ✅
- OpenAI API key is stored on backend (`apps/api/.env`)
- Frontend NEVER exposes API key
- All AI requests go through backend API

### CORS Configuration
- Backend only accepts requests from `http://localhost:5173` (configurable)
- Credentials support enabled

### Rate Limiting (Coming Soon)
- IP-based rate limiting
- Prevents API abuse

---

## Cost Estimation

Mỗi lần generate profile:
- ~500-1000 tokens GPT-4 Turbo
- ~$0.01-0.03 per request
- Theo dõi usage: https://platform.openai.com/usage

---

## Troubleshooting

### Backend không chạy được
- Kiểm tra `apps/api/.env` có `OPENAI_API_KEY` hợp lệ
- Port 4000 có bị chiếm không: `lsof -i :4000`

### Frontend không connect được backend
- Kiểm tra backend đang chạy: http://localhost:4000/health
- Check CORS configuration trong `apps/api/src/index.ts`

### OpenAI API errors
- Check API key validity
- Check quota & billing: https://platform.openai.com/account/usage
- Review error logs in backend terminal

---

## Contributing

Báo lỗi hoặc đề xuất tính năng tại: [Issues](https://github.com/anthropics/claude-code/issues)

---

## License

MIT License - Free to use for commercial projects.

---

**Powered by OpenAI GPT-4 | Built with Claude Code | Phase 2A Complete ✅**
