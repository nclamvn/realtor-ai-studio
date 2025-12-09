import { PropertyInput, RealEstateProfile, BrandingConfig, DEFAULT_BRANDING } from '../types';

/**
 * AI Generated Images for PDF
 */
export interface PropertyImages {
  facade?: string;
  interior?: string;
  neighborhood?: string;
}

/**
 * Escape HTML special characters to prevent XSS
 */
function escapeHtml(text: string): string {
  if (!text) return '';
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/**
 * Format price for display (Vietnamese format)
 */
function formatPrice(price: string): string {
  if (!price) return '';
  // If already formatted, return as is
  if (price.includes('tỷ') || price.includes('triệu')) return price;
  return price;
}

/**
 * Build image gallery HTML section
 */
function buildImageSection(images: PropertyImages, primaryColor: string): string {
  const hasImages = images.facade || images.interior || images.neighborhood;
  if (!hasImages) return '';

  const imageCards: string[] = [];

  if (images.facade) {
    imageCards.push(`
      <div class="image-card">
        <img src="${escapeHtml(images.facade)}" alt="Mặt tiền" />
        <div class="image-label">Mặt tiền</div>
      </div>
    `);
  }

  if (images.interior) {
    imageCards.push(`
      <div class="image-card">
        <img src="${escapeHtml(images.interior)}" alt="Nội thất" />
        <div class="image-label">Nội thất</div>
      </div>
    `);
  }

  if (images.neighborhood) {
    imageCards.push(`
      <div class="image-card">
        <img src="${escapeHtml(images.neighborhood)}" alt="Khu vực" />
        <div class="image-label">Khu vực</div>
      </div>
    `);
  }

  return `
    <section class="section image-section">
      <h2>Hình ảnh minh họa</h2>
      <div class="image-gallery image-gallery-${imageCards.length}">
        ${imageCards.join('')}
      </div>
      <p class="image-note">* Hình ảnh được tạo bởi AI, chỉ mang tính minh họa</p>
    </section>
  `;
}

export function buildClassicTemplateHtml(
  property: PropertyInput,
  profile: RealEstateProfile,
  branding: BrandingConfig,
  images?: PropertyImages
): string {
  // Merge with defaults
  const config = { ...DEFAULT_BRANDING, ...branding };

  const {
    agentName,
    agentPhone,
    agentEmail,
    agentTitle,
    brandName,
    brandLogoUrl,
    tagline,
    primaryColor,
    accentColor,
    textColor,
    backgroundColor,
    headingFont,
    bodyFont,
  } = config;

  return `
<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Hồ sơ Bất Động Sản - ${escapeHtml(property.address)}</title>
  <!-- Google Fonts for Vietnamese support -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&display=swap" rel="stylesheet">
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      background: ${backgroundColor};
      color: ${textColor};
      font-family: 'Be Vietnam Pro', ${bodyFont};
      font-size: 11pt;
      line-height: 1.6;
      padding: 24pt;
      -webkit-font-smoothing: antialiased;
    }

    .container {
      max-width: 720pt;
      margin: 0 auto;
    }

    /* Header */
    .header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      border-bottom: 2pt solid #e5e7eb;
      padding-bottom: 16pt;
      margin-bottom: 24pt;
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 12pt;
    }

    .brand-logo {
      width: 48pt;
      height: 48pt;
      border-radius: 12pt;
      background: linear-gradient(135deg, ${primaryColor}, ${accentColor});
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-weight: 700;
      font-size: 20pt;
    }

    .brand-info {
      flex: 1;
    }

    .brand-name {
      font-weight: 700;
      font-size: 13pt;
      color: ${primaryColor};
      letter-spacing: 0.05em;
      text-transform: uppercase;
      margin-bottom: 2pt;
    }

    .brand-tagline {
      font-size: 9pt;
      color: #6b7280;
      font-style: italic;
    }

    .agent-info {
      text-align: right;
      font-size: 10pt;
      line-height: 1.5;
      color: #4b5563;
    }

    .agent-name {
      font-weight: 600;
      color: ${textColor};
      margin-bottom: 2pt;
    }

    /* Property Title */
    .property-title {
      margin-bottom: 24pt;
    }

    .property-subtitle {
      font-size: 10pt;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      color: ${accentColor};
      font-weight: 600;
      margin-bottom: 8pt;
    }

    h1 {
      font-family: 'Be Vietnam Pro', ${headingFont};
      font-size: 24pt;
      font-weight: 700;
      color: ${textColor};
      margin-bottom: 12pt;
      line-height: 1.2;
    }

    h2, h3, h4 {
      font-family: 'Be Vietnam Pro', ${headingFont};
    }

    .property-meta {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 12pt;
      background: #f9fafb;
      padding: 16pt;
      border-radius: 12pt;
      margin-bottom: 24pt;
    }

    .meta-item {
      text-align: center;
    }

    .meta-label {
      font-size: 9pt;
      color: #6b7280;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      margin-bottom: 4pt;
    }

    .meta-value {
      font-size: 13pt;
      font-weight: 700;
      color: ${primaryColor};
    }

    /* Sections */
    .section {
      margin-bottom: 24pt;
      page-break-inside: avoid;
    }

    h2 {
      font-family: ${headingFont};
      font-size: 14pt;
      font-weight: 700;
      color: ${accentColor};
      text-transform: uppercase;
      letter-spacing: 0.08em;
      margin-bottom: 12pt;
      padding-bottom: 8pt;
      border-bottom: 1pt solid #e5e7eb;
    }

    p {
      margin-bottom: 12pt;
      text-align: justify;
    }

    /* USP List */
    .usp-list {
      list-style: none;
      padding: 0;
    }

    .usp-item {
      display: flex;
      align-items: flex-start;
      margin-bottom: 10pt;
      padding: 12pt;
      background: linear-gradient(135deg, #f9fafb 0%, #f3f4f6 100%);
      border-radius: 8pt;
      border-left: 3pt solid ${primaryColor};
    }

    .usp-icon {
      flex-shrink: 0;
      width: 20pt;
      height: 20pt;
      background: ${primaryColor};
      color: white;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 700;
      font-size: 10pt;
      margin-right: 12pt;
    }

    .usp-text {
      flex: 1;
      font-size: 11pt;
      line-height: 1.5;
    }

    /* Location Analysis */
    .location-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16pt;
      margin-top: 12pt;
    }

    .location-box {
      padding: 14pt;
      background: #f9fafb;
      border-radius: 10pt;
      border: 1pt solid #e5e7eb;
    }

    .location-box h3 {
      font-size: 11pt;
      font-weight: 700;
      color: ${accentColor};
      margin-bottom: 8pt;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }

    .location-box p {
      font-size: 10pt;
      margin-bottom: 6pt;
      text-align: left;
    }

    /* Price Strategy */
    .price-box {
      background: linear-gradient(135deg, ${primaryColor}15 0%, ${accentColor}10 100%);
      padding: 16pt;
      border-radius: 12pt;
      border: 2pt solid ${primaryColor}30;
      margin-top: 12pt;
    }

    .price-highlight {
      font-size: 12pt;
      font-weight: 700;
      color: ${primaryColor};
      margin-bottom: 8pt;
    }

    /* Footer */
    .footer {
      margin-top: 32pt;
      padding-top: 16pt;
      border-top: 2pt solid #e5e7eb;
      text-align: center;
      font-size: 9pt;
      color: #6b7280;
      line-height: 1.6;
    }

    .footer-agent {
      font-weight: 600;
      color: ${textColor};
      margin-bottom: 4pt;
    }

    /* Image Gallery */
    .image-section {
      page-break-inside: avoid;
    }

    .image-gallery {
      display: grid;
      gap: 16pt;
      margin-top: 12pt;
    }

    .image-gallery-1 {
      grid-template-columns: 1fr;
    }

    .image-gallery-2 {
      grid-template-columns: 1fr 1fr;
    }

    .image-gallery-3 {
      grid-template-columns: 1fr 1fr;
    }

    .image-gallery-3 .image-card:first-child {
      grid-column: 1 / -1;
    }

    .image-card {
      position: relative;
      border-radius: 12pt;
      overflow: hidden;
      background: #f3f4f6;
    }

    .image-card img {
      width: 100%;
      height: auto;
      display: block;
      object-fit: cover;
    }

    .image-gallery-3 .image-card:first-child img {
      max-height: 280pt;
    }

    .image-gallery-3 .image-card:not(:first-child) img {
      height: 160pt;
    }

    .image-gallery-2 .image-card img {
      height: 200pt;
    }

    .image-gallery-1 .image-card img {
      max-height: 320pt;
    }

    .image-label {
      position: absolute;
      bottom: 8pt;
      left: 8pt;
      background: rgba(0,0,0,0.7);
      color: white;
      font-size: 9pt;
      padding: 4pt 10pt;
      border-radius: 6pt;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }

    .image-note {
      font-size: 8pt;
      color: #9ca3af;
      text-align: center;
      margin-top: 8pt;
      font-style: italic;
    }

    /* Print-specific */
    @media print {
      body {
        padding: 0;
      }
      .section {
        page-break-inside: avoid;
      }
      .image-section {
        page-break-before: auto;
      }
    }
  </style>
</head>
<body>
  <div class="container">
    <!-- Header -->
    <header class="header">
      <div class="brand">
        <div class="brand-logo">
          ${brandLogoUrl ? `<img src="${escapeHtml(brandLogoUrl)}" alt="${escapeHtml(brandName)}" style="width:100%;height:100%;object-fit:cover;border-radius:12pt;" />` : escapeHtml(brandName).charAt(0).toUpperCase()}
        </div>
        <div class="brand-info">
          <div class="brand-name">${escapeHtml(brandName)}</div>
          <div class="brand-tagline">${escapeHtml(tagline || 'Hồ sơ bất động sản')}</div>
        </div>
      </div>
      <div class="agent-info">
        <div class="agent-name">${escapeHtml(agentName)}</div>
        ${agentTitle ? `<div>${escapeHtml(agentTitle)}</div>` : ''}
        <div>${escapeHtml(agentPhone)}</div>
        ${agentEmail ? `<div>${escapeHtml(agentEmail)}</div>` : ''}
      </div>
    </header>

    <!-- Property Title -->
    <div class="property-title">
      <div class="property-subtitle">Thông tin bất động sản</div>
      <h1>${escapeHtml(property.address)}</h1>
    </div>

    <!-- Property Meta -->
    <div class="property-meta">
      <div class="meta-item">
        <div class="meta-label">Diện tích</div>
        <div class="meta-value">${escapeHtml(property.area)}</div>
      </div>
      <div class="meta-item">
        <div class="meta-label">Giá bán</div>
        <div class="meta-value">${escapeHtml(formatPrice(property.price))}</div>
      </div>
      <div class="meta-item">
        <div class="meta-label">Phòng ngủ</div>
        <div class="meta-value">${escapeHtml(property.bedrooms)} PN</div>
      </div>
      <div class="meta-item">
        <div class="meta-label">Phòng tắm</div>
        <div class="meta-value">${escapeHtml(property.bathrooms)} PT</div>
      </div>
    </div>

    <!-- AI Generated Images -->
    ${images ? buildImageSection(images, primaryColor || '#7c3aed') : ''}

    <!-- Long Description -->
    <section class="section">
      <h2>Mô tả tổng quan</h2>
      <p>${escapeHtml(profile.longDescription)}</p>
    </section>

    <!-- USP -->
    <section class="section">
      <h2>Điểm nổi bật (USP)</h2>
      <ul class="usp-list">
        ${profile.usp.map((item, index) => `
          <li class="usp-item">
            <div class="usp-icon">✓</div>
            <div class="usp-text">${escapeHtml(item)}</div>
          </li>
        `).join('')}
      </ul>
    </section>

    <!-- Buyer Persona -->
    <section class="section">
      <h2>Khách hàng phù hợp</h2>
      <p>${escapeHtml(profile.buyerPersona)}</p>
    </section>

    <!-- Location Analysis -->
    <section class="section">
      <h2>Phân tích vị trí</h2>
      <div class="location-grid">
        <div class="location-box">
          <h3>Điểm mạnh</h3>
          <p>${escapeHtml(profile.locationAnalysis.strengths)}</p>
        </div>
        <div class="location-box">
          <h3>Điểm yếu</h3>
          <p>${escapeHtml(profile.locationAnalysis.weaknesses)}</p>
        </div>
        <div class="location-box">
          <h3>Phù hợp với</h3>
          <p>${escapeHtml(profile.locationAnalysis.suitableFor)}</p>
        </div>
        <div class="location-box">
          <h3>Giao thông & Tiện ích</h3>
          <p>${escapeHtml(profile.locationAnalysis.transportation)}</p>
        </div>
      </div>
    </section>

    <!-- Price Strategy -->
    <section class="section">
      <h2>Chiến lược giá & Đàm phán</h2>
      <div class="price-box">
        <div class="price-highlight">Đánh giá giá: ${escapeHtml(profile.priceStrategy.assessment)}</div>
        <p><strong>Đề xuất:</strong> ${escapeHtml(profile.priceStrategy.recommendation)}</p>
        <p><strong>Chiến lược thương lượng:</strong> ${escapeHtml(profile.priceStrategy.negotiationTips)}</p>
      </div>
    </section>

    <!-- Additional Info -->
    <section class="section">
      <h2>Thông tin bổ sung</h2>
      <div class="location-grid">
        <div class="location-box">
          <h3>Tình trạng</h3>
          <p>${escapeHtml(property.condition)}</p>
        </div>
        <div class="location-box">
          <h3>Pháp lý</h3>
          <p>${escapeHtml(property.legal)}</p>
        </div>
      </div>
      ${property.amenities ? `<p style="margin-top: 12pt;"><strong>Tiện ích xung quanh:</strong> ${escapeHtml(property.amenities)}</p>` : ''}
      ${property.pros ? `<p><strong>Ưu điểm:</strong> ${escapeHtml(property.pros)}</p>` : ''}
      ${property.cons ? `<p><strong>Nhược điểm:</strong> ${escapeHtml(property.cons)}</p>` : ''}
    </section>

    <!-- Footer -->
    <footer class="footer">
      <div class="footer-agent">Hồ sơ được tạo bởi ${escapeHtml(agentName)} – ${escapeHtml(brandName)}</div>
      <div>Sử dụng nội bộ cho mục đích tư vấn bất động sản</div>
      <div style="margin-top: 8pt; font-size: 8pt;">
        Powered by RealEstate Auto-Profile Studio | ${new Date().toLocaleDateString('vi-VN')}
      </div>
    </footer>
  </div>
</body>
</html>
  `;
}
