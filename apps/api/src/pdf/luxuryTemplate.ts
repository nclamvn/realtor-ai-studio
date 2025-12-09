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
 * Build image section for Luxury template
 */
function buildImageSection(images: PropertyImages): string {
  const hasImages = images.facade || images.interior || images.neighborhood;
  if (!hasImages) return '';

  const imageCards: string[] = [];

  if (images.facade) {
    imageCards.push(`
      <div class="image-card">
        <img src="${escapeHtml(images.facade)}" alt="Mặt tiền" />
        <div class="image-badge">Mặt tiền</div>
      </div>
    `);
  }

  if (images.interior) {
    imageCards.push(`
      <div class="image-card">
        <img src="${escapeHtml(images.interior)}" alt="Nội thất" />
        <div class="image-badge">Nội thất</div>
      </div>
    `);
  }

  if (images.neighborhood) {
    imageCards.push(`
      <div class="image-card">
        <img src="${escapeHtml(images.neighborhood)}" alt="Khu vực" />
        <div class="image-badge">Khu vực</div>
      </div>
    `);
  }

  return `
    <section class="image-section">
      <div class="section-title">
        <span class="title-ornament">◆</span>
        <h2>Hình Ảnh Minh Họa</h2>
        <span class="title-ornament">◆</span>
      </div>
      <div class="image-gallery image-gallery-${imageCards.length}">
        ${imageCards.join('')}
      </div>
      <p class="image-caption">Hình ảnh được tạo bởi trí tuệ nhân tạo, mang tính minh họa</p>
    </section>
  `;
}

/**
 * Luxury Template - Elegant, sophisticated design with gold accents
 */
export function buildLuxuryTemplateHtml(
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
  } = config;

  // Luxury color palette
  const luxuryGold = '#C9A962';
  const luxuryDark = '#1C1C1C';
  const luxuryCream = '#F8F6F2';

  return `
<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Hồ sơ Bất Động Sản Cao Cấp - ${escapeHtml(property.address)}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Montserrat:wght@300;400;500;600&display=swap" rel="stylesheet">
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      background: ${luxuryCream};
      color: ${luxuryDark};
      font-family: 'Montserrat', sans-serif;
      font-size: 10pt;
      line-height: 1.8;
      font-weight: 400;
    }

    .container {
      max-width: 100%;
      background: white;
    }

    /* Ornamental border */
    .page-border {
      border: 1pt solid ${luxuryGold};
      margin: 12pt;
      padding: 0;
      background: white;
      position: relative;
    }

    .page-border::before {
      content: '';
      position: absolute;
      top: 6pt;
      left: 6pt;
      right: 6pt;
      bottom: 6pt;
      border: 0.5pt solid ${luxuryGold}40;
      pointer-events: none;
    }

    /* Header */
    .header {
      background: ${luxuryDark};
      color: white;
      padding: 36pt 40pt;
      text-align: center;
      position: relative;
    }

    .header::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 120pt;
      height: 3pt;
      background: ${luxuryGold};
    }

    .brand-section {
      margin-bottom: 24pt;
    }

    .brand-logo {
      width: 56pt;
      height: 56pt;
      margin: 0 auto 12pt;
      border-radius: 50%;
      background: ${luxuryGold};
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: 'Cormorant Garamond', serif;
      font-weight: 700;
      font-size: 24pt;
      color: ${luxuryDark};
    }

    .brand-name {
      font-family: 'Cormorant Garamond', serif;
      font-size: 16pt;
      font-weight: 600;
      letter-spacing: 0.3em;
      text-transform: uppercase;
      color: ${luxuryGold};
    }

    .brand-tagline {
      font-size: 8pt;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: #888;
      margin-top: 6pt;
    }

    .property-title {
      margin-top: 20pt;
    }

    .property-title h1 {
      font-family: 'Cormorant Garamond', serif;
      font-size: 26pt;
      font-weight: 600;
      line-height: 1.3;
      margin-bottom: 16pt;
      color: white;
    }

    .price-display {
      display: inline-block;
      font-family: 'Cormorant Garamond', serif;
      font-size: 22pt;
      font-weight: 700;
      color: ${luxuryGold};
      border: 1pt solid ${luxuryGold};
      padding: 10pt 32pt;
      letter-spacing: 0.05em;
    }

    /* Stats */
    .stats-section {
      display: flex;
      justify-content: center;
      gap: 0;
      padding: 24pt 40pt;
      background: ${luxuryCream};
    }

    .stat-item {
      flex: 1;
      text-align: center;
      padding: 16pt 20pt;
      border-right: 1pt solid #ddd;
    }

    .stat-item:last-child {
      border-right: none;
    }

    .stat-value {
      font-family: 'Cormorant Garamond', serif;
      font-size: 20pt;
      font-weight: 700;
      color: ${luxuryDark};
    }

    .stat-label {
      font-size: 7pt;
      text-transform: uppercase;
      letter-spacing: 0.15em;
      color: #888;
      margin-top: 6pt;
    }

    /* Content */
    .content {
      padding: 36pt 48pt;
    }

    .section {
      margin-bottom: 32pt;
      page-break-inside: avoid;
    }

    .section-title {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 12pt;
      margin-bottom: 20pt;
    }

    .title-ornament {
      color: ${luxuryGold};
      font-size: 8pt;
    }

    h2 {
      font-family: 'Cormorant Garamond', serif;
      font-size: 14pt;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.2em;
      color: ${luxuryDark};
    }

    p {
      margin-bottom: 12pt;
      text-align: justify;
      color: #444;
    }

    /* USP */
    .usp-list {
      list-style: none;
    }

    .usp-item {
      display: flex;
      align-items: flex-start;
      gap: 14pt;
      padding: 14pt 18pt;
      margin-bottom: 10pt;
      background: linear-gradient(135deg, ${luxuryCream} 0%, white 100%);
      border-left: 2pt solid ${luxuryGold};
    }

    .usp-icon {
      color: ${luxuryGold};
      font-size: 12pt;
      line-height: 1;
    }

    .usp-text {
      flex: 1;
      font-size: 10pt;
      line-height: 1.6;
    }

    /* Location Grid */
    .location-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 20pt;
    }

    .location-box {
      padding: 20pt;
      background: white;
      border: 1pt solid #e5e5e5;
      position: relative;
    }

    .location-box::before {
      content: '';
      position: absolute;
      top: -1pt;
      left: 20pt;
      right: 20pt;
      height: 2pt;
      background: ${luxuryGold};
    }

    .location-box h3 {
      font-family: 'Cormorant Garamond', serif;
      font-size: 11pt;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      color: ${luxuryDark};
      margin-bottom: 10pt;
    }

    .location-box p {
      font-size: 9.5pt;
      margin: 0;
      text-align: left;
    }

    /* Price Strategy */
    .price-strategy {
      background: ${luxuryDark};
      color: white;
      padding: 28pt;
      text-align: center;
    }

    .price-assessment {
      font-family: 'Cormorant Garamond', serif;
      font-size: 18pt;
      font-weight: 600;
      color: ${luxuryGold};
      margin-bottom: 16pt;
    }

    .price-strategy p {
      color: #ccc;
      text-align: center;
      margin-bottom: 8pt;
    }

    .price-strategy strong {
      color: white;
    }

    /* Image Gallery */
    .image-section {
      margin-bottom: 32pt;
      page-break-inside: avoid;
    }

    .image-gallery {
      display: grid;
      gap: 16pt;
    }

    .image-gallery-1 { grid-template-columns: 1fr; }
    .image-gallery-2 { grid-template-columns: 1fr 1fr; }
    .image-gallery-3 { grid-template-columns: 1fr 1fr; }
    .image-gallery-3 .image-card:first-child { grid-column: 1 / -1; }

    .image-card {
      position: relative;
      border: 1pt solid ${luxuryGold}40;
      padding: 6pt;
      background: white;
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

    .image-badge {
      position: absolute;
      bottom: 14pt;
      left: 14pt;
      background: ${luxuryDark};
      color: ${luxuryGold};
      font-size: 8pt;
      padding: 5pt 12pt;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      font-weight: 500;
    }

    .image-caption {
      text-align: center;
      font-size: 8pt;
      font-style: italic;
      color: #999;
      margin-top: 12pt;
    }

    /* Agent Card */
    .agent-card {
      display: flex;
      align-items: center;
      justify-content: space-between;
      background: ${luxuryCream};
      padding: 20pt 24pt;
      margin-top: 28pt;
      border: 1pt solid #ddd;
    }

    .agent-info h4 {
      font-family: 'Cormorant Garamond', serif;
      font-size: 14pt;
      font-weight: 600;
      color: ${luxuryDark};
      margin-bottom: 4pt;
    }

    .agent-info p {
      font-size: 9pt;
      color: #666;
      margin: 2pt 0;
      text-align: left;
    }

    .agent-contact {
      text-align: right;
    }

    .agent-phone {
      font-family: 'Cormorant Garamond', serif;
      font-size: 16pt;
      font-weight: 700;
      color: ${luxuryDark};
    }

    .agent-email {
      font-size: 9pt;
      color: #888;
    }

    /* Footer */
    .footer {
      text-align: center;
      padding: 20pt;
      border-top: 1pt solid #eee;
      font-size: 8pt;
      color: #888;
    }

    .footer-logo {
      color: ${luxuryGold};
      font-family: 'Cormorant Garamond', serif;
      font-size: 11pt;
      font-weight: 600;
      letter-spacing: 0.15em;
      margin-bottom: 6pt;
    }

    @media print {
      .page-border { margin: 0; border: none; }
      .page-border::before { display: none; }
      .header { page-break-inside: avoid; }
      .section { page-break-inside: avoid; }
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="page-border">
      <!-- Header -->
      <header class="header">
        <div class="brand-section">
          <div class="brand-logo">
            ${brandLogoUrl ? `<img src="${escapeHtml(brandLogoUrl)}" alt="${escapeHtml(brandName)}" style="width:100%;height:100%;object-fit:cover;border-radius:50%;" />` : escapeHtml(brandName).charAt(0).toUpperCase()}
          </div>
          <div class="brand-name">${escapeHtml(brandName)}</div>
          <div class="brand-tagline">${escapeHtml(tagline || 'Bất động sản cao cấp')}</div>
        </div>

        <div class="property-title">
          <h1>${escapeHtml(property.address)}</h1>
          <div class="price-display">${escapeHtml(formatPrice(property.price))}</div>
        </div>
      </header>

      <!-- Stats -->
      <div class="stats-section">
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
          <div class="stat-value">${escapeHtml(property.legal)}</div>
          <div class="stat-label">Pháp lý</div>
        </div>
      </div>

      <!-- Content -->
      <div class="content">
        <!-- Images -->
        ${images ? buildImageSection(images) : ''}

        <!-- Description -->
        <section class="section">
          <div class="section-title">
            <span class="title-ornament">◆</span>
            <h2>Giới Thiệu</h2>
            <span class="title-ornament">◆</span>
          </div>
          <p>${escapeHtml(profile.longDescription)}</p>
        </section>

        <!-- USP -->
        <section class="section">
          <div class="section-title">
            <span class="title-ornament">◆</span>
            <h2>Điểm Nổi Bật</h2>
            <span class="title-ornament">◆</span>
          </div>
          <ul class="usp-list">
            ${profile.usp.map(item => `
              <li class="usp-item">
                <span class="usp-icon">✦</span>
                <span class="usp-text">${escapeHtml(item)}</span>
              </li>
            `).join('')}
          </ul>
        </section>

        <!-- Buyer Persona -->
        <section class="section">
          <div class="section-title">
            <span class="title-ornament">◆</span>
            <h2>Khách Hàng Lý Tưởng</h2>
            <span class="title-ornament">◆</span>
          </div>
          <p>${escapeHtml(profile.buyerPersona)}</p>
        </section>

        <!-- Location -->
        <section class="section">
          <div class="section-title">
            <span class="title-ornament">◆</span>
            <h2>Phân Tích Vị Trí</h2>
            <span class="title-ornament">◆</span>
          </div>
          <div class="location-grid">
            <div class="location-box">
              <h3>Ưu điểm</h3>
              <p>${escapeHtml(profile.locationAnalysis.strengths)}</p>
            </div>
            <div class="location-box">
              <h3>Hạn chế</h3>
              <p>${escapeHtml(profile.locationAnalysis.weaknesses)}</p>
            </div>
            <div class="location-box">
              <h3>Phù hợp</h3>
              <p>${escapeHtml(profile.locationAnalysis.suitableFor)}</p>
            </div>
            <div class="location-box">
              <h3>Kết nối</h3>
              <p>${escapeHtml(profile.locationAnalysis.transportation)}</p>
            </div>
          </div>
        </section>

        <!-- Price Strategy -->
        <section class="section">
          <div class="price-strategy">
            <div class="price-assessment">${escapeHtml(profile.priceStrategy.assessment)}</div>
            <p><strong>Khuyến nghị:</strong> ${escapeHtml(profile.priceStrategy.recommendation)}</p>
            <p><strong>Chiến lược:</strong> ${escapeHtml(profile.priceStrategy.negotiationTips)}</p>
          </div>
        </section>

        <!-- Agent Card -->
        <div class="agent-card">
          <div class="agent-info">
            <h4>${escapeHtml(agentName)}</h4>
            ${agentTitle ? `<p>${escapeHtml(agentTitle)}</p>` : ''}
            <p>${escapeHtml(brandName)}</p>
          </div>
          <div class="agent-contact">
            <div class="agent-phone">${escapeHtml(agentPhone)}</div>
            ${agentEmail ? `<div class="agent-email">${escapeHtml(agentEmail)}</div>` : ''}
          </div>
        </div>
      </div>

      <!-- Footer -->
      <footer class="footer">
        <div class="footer-logo">${escapeHtml(brandName)}</div>
        <div>Hồ sơ bất động sản cao cấp • ${new Date().toLocaleDateString('vi-VN')}</div>
        <div style="margin-top:4pt;">Powered by RealEstate Auto-Profile Studio</div>
      </footer>
    </div>
  </div>
</body>
</html>
  `;
}
