# RealEstate Auto-Profile Studio (RAPS)

**Công cụ AI tạo trọn bộ hồ sơ bán bất động sản trong vài phút**

Dành cho môi giới bất động sản, team sale/marketing, nhà đầu tư tự bán tài sản.

---

## Tính năng MVP Phase 1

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

---

## Cài đặt & Chạy

### 1. Cài đặt dependencies

```bash
npm install
```

### 2. Setup OpenAI API Key

Tạo file `.env` từ file `.env.example`:

```bash
cp .env.example .env
```

Mở file `.env` và thay thế API key của bạn:

```
VITE_OPENAI_API_KEY=sk-your-real-api-key-here
```

Lấy API key tại: https://platform.openai.com/api-keys

### 3. Chạy development server

```bash
npm run dev
```

Mở trình duyệt tại: http://localhost:5173

---

## Cách sử dụng

1. **Điền form** bên trái với thông tin bất động sản:
   - Địa chỉ, diện tích, giá, số phòng
   - Tình trạng nhà, pháp lý
   - Tiện ích xung quanh, ưu/nhược điểm
   - Bối cảnh chủ nhà & mục tiêu bán

2. **Nhấn "Tạo hồ sơ bất động sản"**

3. **Đợi AI generate** (10-30 giây)

4. **Xem kết quả** bên phải:
   - Copy mô tả ngắn cho ads
   - Copy mô tả dài gửi khách
   - USP, Buyer Persona, Phân tích vị trí, Chiến lược giá

5. **Xuất Landing Page**:
   - Nhấn nút "Xuất Landing Page"
   - File HTML sẽ tự động download
   - Mở file HTML trong trình duyệt hoặc host lên server

---

## Tech Stack

- **Frontend**: React + Vite
- **Styling**: Tailwind CSS
- **AI**: OpenAI GPT-4 Turbo
- **Export**: Static HTML generation

---

## Roadmap (Phase 2+)

- [ ] PDF Generator (jsPDF)
- [ ] AI Image Generation (DALL-E 3)
- [ ] Price Strategy Engine nâng cao
- [ ] Template system (chọn theme landing page)
- [ ] Lưu lịch sử bất động sản
- [ ] Backend API (để ẩn API key)

---

## Lưu ý quan trọng

**Bảo mật API Key:**

Phiên bản MVP này sử dụng `dangerouslyAllowBrowser: true` để gọi OpenAI trực tiếp từ browser. Điều này **không an toàn cho production**.

Trong production, bạn nên:
- Tạo backend API (Node.js/Express)
- Gọi OpenAI từ server
- Client chỉ gọi API của bạn

**Cost:**

Mỗi lần generate tiêu tốn ~500-1000 tokens GPT-4 (~$0.01-0.03/request). Hãy theo dõi usage tại: https://platform.openai.com/usage

---

## Hỗ trợ

Báo lỗi hoặc đề xuất tính năng tại: [Issues](https://github.com/anthropics/claude-code/issues)

---

## License

MIT License - Free to use for commercial projects.

---

**Powered by OpenAI GPT-4 | Built with Claude Code**
