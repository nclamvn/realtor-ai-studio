import { PropertyInput, RealEstateProfile, BrandingConfig, DEFAULT_BRANDING } from '../types';
import { PropertyImages } from './classicTemplate';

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
  if (price.includes('tỷ') || price.includes('triệu')) return price;
  return price;
}

/**
 * Build image section for Modern template
 */
function buildImageSection(images: PropertyImages, primaryColor: string): string {
  const hasImages = images.facade || images.interior || images.neighborhood;
  if (!hasImages) return '';

  const imageCards: string[] = [];

  if (images.facade) {
    imageCards.push(`
      <div class="image-card">
        <img src="${escapeHtml(images.facade)}" alt="Mặt tiền" />
        <div class="image-overlay">
          <span class="image-label">Mặt tiền</span>
        </div>
      </div>
    `);
  }

  if (images.interior) {
    imageCards.push(`
      <div class="image-card">
        <img src="${escapeHtml(images.interior)}" alt="Nội thất" />
        <div class="image-overlay">
          <span class="image-label">Nội thất</span>
        </div>
      </div>
    `);
  }

  if (images.neighborhood) {
    imageCards.push(`
      <div class="image-card">
        <img src="${escapeHtml(images.neighborhood)}" alt="Khu vực" />
        <div class="image-overlay">
          <span class="image-label">Khu vực</span>
        </div>
      </div>
    `);
  }

  return `
    <section class="image-section">
      <div class="section-header">
        <div class="section-line"></div>
        <h2>Hình ảnh</h2>
        <div class="section-line"></div>
      </div>
      <div class="image-gallery image-gallery-${imageCards.length}">
        ${imageCards.join('')}
      </div>
      <p class="image-note">* Hình ảnh AI - Mang tính minh họa</p>
    </section>
  `;
}

/**
 * Modern Template - Clean, minimalist design with geometric accents
 */
export function buildModernTemplateHtml(
  property: PropertyInput,
  profile: RealEstateProfile,
  branding: BrandingConfig,
  images?: PropertyImages
): string {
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
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Hồ sơ BĐS - ${escapeHtml(property.address)}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      background: #ffffff;
      color: #1a1a1a;
      font-family: 'Inter', -apple-system, sans-serif;
      font-size: 10.5pt;
      line-height: 1.7;
      padding: 0;
    }

    .container {
      max-width: 100%;
      margin: 0 auto;
    }

    /* Hero Header */
    .hero {
      background: linear-gradient(135deg, ${primaryColor} 0%, ${accentColor} 100%);
      color: white;
      padding: 40pt 32pt;
      position: relative;
      overflow: hidden;
    }

    .hero::before {
      content: '';
      position: absolute;
      top: -50%;
      right: -20%;
      width: 60%;
      height: 200%;
      background: rgba(255,255,255,0.05);
      transform: rotate(15deg);
    }

    .hero-content {
      position: relative;
      z-index: 1;
    }

    .brand-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 32pt;
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 12pt;
    }

    .brand-logo {
      width: 44pt;
      height: 44pt;
      border-radius: 10pt;
      background: rgba(255,255,255,0.2);
      backdrop-filter: blur(10px);
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 700;
      font-size: 18pt;
    }

    .brand-name {
      font-weight: 600;
      font-size: 12pt;
      letter-spacing: 0.1em;
      text-transform: uppercase;
    }

    .agent-info {
      text-align: right;
      font-size: 9.5pt;
      opacity: 0.9;
    }

    .agent-name {
      font-weight: 600;
      font-size: 11pt;
      margin-bottom: 2pt;
    }

    .hero-title {
      max-width: 80%;
    }

    .hero-title h1 {
      font-size: 28pt;
      font-weight: 700;
      line-height: 1.2;
      margin-bottom: 16pt;
    }

    .price-badge {
      display: inline-block;
      background: rgba(255,255,255,0.2);
      backdrop-filter: blur(10px);
      padding: 10pt 20pt;
      border-radius: 8pt;
      font-size: 18pt;
      font-weight: 700;
    }

    /* Stats Bar */
    .stats-bar {
      display: flex;
      background: #f8f9fa;
      border-bottom: 1pt solid #eee;
    }

    .stat-item {
      flex: 1;
      padding: 16pt 20pt;
      text-align: center;
      border-right: 1pt solid #eee;
    }

    .stat-item:last-child {
      border-right: none;
    }

    .stat-value {
      font-size: 16pt;
      font-weight: 700;
      color: ${primaryColor};
    }

    .stat-label {
      font-size: 8pt;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      color: #666;
      margin-top: 4pt;
    }

    /* Content */
    .content {
      padding: 32pt;
    }

    .section {
      margin-bottom: 28pt;
    }

    .section-header {
      display: flex;
      align-items: center;
      gap: 16pt;
      margin-bottom: 16pt;
    }

    .section-line {
      flex: 1;
      height: 1pt;
      background: #eee;
    }

    h2 {
      font-size: 10pt;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.15em;
      color: ${accentColor};
      white-space: nowrap;
    }

    p {
      margin-bottom: 12pt;
      color: #444;
    }

    /* USP Cards */
    .usp-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 12pt;
    }

    .usp-card {
      background: #f8f9fa;
      padding: 16pt;
      border-radius: 10pt;
      border-left: 3pt solid ${primaryColor};
    }

    .usp-card p {
      margin: 0;
      font-size: 10pt;
    }

    /* Info Grid */
    .info-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 16pt;
    }

    .info-box {
      background: linear-gradient(135deg, #fafafa 0%, #f5f5f5 100%);
      padding: 18pt;
      border-radius: 12pt;
    }

    .info-box h3 {
      font-size: 9pt;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      color: ${accentColor};
      margin-bottom: 10pt;
    }

    .info-box p {
      font-size: 10pt;
      margin: 0;
    }

    /* Price Strategy */
    .price-strategy {
      background: linear-gradient(135deg, ${primaryColor}10 0%, ${accentColor}08 100%);
      padding: 20pt;
      border-radius: 12pt;
      border: 1pt solid ${primaryColor}20;
    }

    .price-assessment {
      font-size: 14pt;
      font-weight: 700;
      color: ${primaryColor};
      margin-bottom: 12pt;
    }

    /* Image Gallery */
    .image-section {
      margin-bottom: 28pt;
      page-break-inside: avoid;
    }

    .image-gallery {
      display: grid;
      gap: 12pt;
    }

    .image-gallery-1 { grid-template-columns: 1fr; }
    .image-gallery-2 { grid-template-columns: 1fr 1fr; }
    .image-gallery-3 { grid-template-columns: 1fr 1fr; }
    .image-gallery-3 .image-card:first-child { grid-column: 1 / -1; }

    .image-card {
      position: relative;
      border-radius: 12pt;
      overflow: hidden;
    }

    .image-card img {
      width: 100%;
      height: auto;
      display: block;
      object-fit: cover;
    }

    .image-gallery-3 .image-card:first-child img { max-height: 260pt; }
    .image-gallery-3 .image-card:not(:first-child) img { height: 150pt; }
    .image-gallery-2 .image-card img { height: 180pt; }
    .image-gallery-1 .image-card img { max-height: 300pt; }

    .image-overlay {
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      background: linear-gradient(transparent, rgba(0,0,0,0.7));
      padding: 20pt 12pt 10pt;
    }

    .image-label {
      color: white;
      font-size: 9pt;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }

    .image-note {
      font-size: 8pt;
      color: #999;
      text-align: center;
      margin-top: 8pt;
    }

    /* Footer */
    .footer {
      background: #1a1a1a;
      color: white;
      padding: 24pt 32pt;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .footer-brand {
      font-weight: 600;
      font-size: 11pt;
    }

    .footer-meta {
      font-size: 8pt;
      opacity: 0.6;
    }

    @media print {
      .hero { page-break-inside: avoid; }
      .section { page-break-inside: avoid; }
    }
  </style>
</head>
<body>
  <div class="container">
    <!-- Hero Header -->
    <header class="hero">
      <div class="hero-content">
        <div class="brand-row">
          <div class="brand">
            <div class="brand-logo">
              ${brandLogoUrl ? `<img src="${escapeHtml(brandLogoUrl)}" alt="${escapeHtml(brandName)}" style="width:100%;height:100%;object-fit:cover;border-radius:10pt;" />` : escapeHtml(brandName).charAt(0).toUpperCase()}
            </div>
            <div class="brand-name">${escapeHtml(brandName)}</div>
          </div>
          <div class="agent-info">
            <div class="agent-name">${escapeHtml(agentName)}</div>
            ${agentTitle ? `<div>${escapeHtml(agentTitle)}</div>` : ''}
            <div>${escapeHtml(agentPhone)}</div>
          </div>
        </div>

        <div class="hero-title">
          <h1>${escapeHtml(property.address)}</h1>
          <div class="price-badge">${escapeHtml(formatPrice(property.price))}</div>
        </div>
      </div>
    </header>

    <!-- Stats Bar -->
    <div class="stats-bar">
      <div class="stat-item">
        <div class="stat-value">${escapeHtml(property.area)}</div>
        <div class="stat-label">Diện tích</div>
      </div>
      <div class="stat-item">
        <div class="stat-value">${escapeHtml(property.bedrooms)}</div>
        <div class="stat-label">Phòng ngủ</div>
      </div>
      <div class="stat-item">
        <div class="stat-value">${escapeHtml(property.bathrooms)}</div>
        <div class="stat-label">Phòng tắm</div>
      </div>
      <div class="stat-item">
        <div class="stat-value">${escapeHtml(property.condition)}</div>
        <div class="stat-label">Tình trạng</div>
      </div>
    </div>

    <!-- Content -->
    <div class="content">
      <!-- Images -->
      ${images ? buildImageSection(images, primaryColor || '#7c3aed') : ''}

      <!-- Description -->
      <section class="section">
        <div class="section-header">
          <div class="section-line"></div>
          <h2>Tổng quan</h2>
          <div class="section-line"></div>
        </div>
        <p>${escapeHtml(profile.longDescription)}</p>
      </section>

      <!-- USP -->
      <section class="section">
        <div class="section-header">
          <div class="section-line"></div>
          <h2>Điểm nổi bật</h2>
          <div class="section-line"></div>
        </div>
        <div class="usp-grid">
          ${profile.usp.map(item => `
            <div class="usp-card">
              <p>${escapeHtml(item)}</p>
            </div>
          `).join('')}
        </div>
      </section>

      <!-- Buyer Persona -->
      <section class="section">
        <div class="section-header">
          <div class="section-line"></div>
          <h2>Khách hàng phù hợp</h2>
          <div class="section-line"></div>
        </div>
        <p>${escapeHtml(profile.buyerPersona)}</p>
      </section>

      <!-- Location -->
      <section class="section">
        <div class="section-header">
          <div class="section-line"></div>
          <h2>Phân tích vị trí</h2>
          <div class="section-line"></div>
        </div>
        <div class="info-grid">
          <div class="info-box">
            <h3>Điểm mạnh</h3>
            <p>${escapeHtml(profile.locationAnalysis.strengths)}</p>
          </div>
          <div class="info-box">
            <h3>Điểm yếu</h3>
            <p>${escapeHtml(profile.locationAnalysis.weaknesses)}</p>
          </div>
          <div class="info-box">
            <h3>Phù hợp với</h3>
            <p>${escapeHtml(profile.locationAnalysis.suitableFor)}</p>
          </div>
          <div class="info-box">
            <h3>Giao thông</h3>
            <p>${escapeHtml(profile.locationAnalysis.transportation)}</p>
          </div>
        </div>
      </section>

      <!-- Price Strategy -->
      <section class="section">
        <div class="section-header">
          <div class="section-line"></div>
          <h2>Chiến lược giá</h2>
          <div class="section-line"></div>
        </div>
        <div class="price-strategy">
          <div class="price-assessment">Đánh giá: ${escapeHtml(profile.priceStrategy.assessment)}</div>
          <p><strong>Đề xuất:</strong> ${escapeHtml(profile.priceStrategy.recommendation)}</p>
          <p style="margin:0;"><strong>Chiến lược:</strong> ${escapeHtml(profile.priceStrategy.negotiationTips)}</p>
        </div>
      </section>

      <!-- Additional Info -->
      <section class="section">
        <div class="section-header">
          <div class="section-line"></div>
          <h2>Thông tin thêm</h2>
          <div class="section-line"></div>
        </div>
        <div class="info-grid">
          <div class="info-box">
            <h3>Pháp lý</h3>
            <p>${escapeHtml(property.legal)}</p>
          </div>
          <div class="info-box">
            <h3>Tiện ích</h3>
            <p>${escapeHtml(property.amenities || 'Không có thông tin')}</p>
          </div>
        </div>
      </section>
    </div>

    <!-- Footer -->
    <footer class="footer">
      <div class="footer-brand">${escapeHtml(agentName)} • ${escapeHtml(brandName)}</div>
      <div class="footer-meta">RealEstate Auto-Profile | ${new Date().toLocaleDateString('vi-VN')}</div>
    </footer>
  </div>
</body>
</html>
  `;
}
