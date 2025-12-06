export function generateLandingPageHTML(propertyData, aiResult) {
  const { address, area, price, bedrooms, bathrooms, condition, legal } = propertyData;
  const { shortDescription, longDescription, usp, buyerPersona } = aiResult;

  return `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${address} - Bất động sản</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    }
  </style>
</head>
<body class="bg-gray-50">
  <!-- Header -->
  <header class="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-6">
    <div class="container mx-auto px-4">
      <h1 class="text-3xl md:text-4xl font-bold">Bất động sản cao cấp</h1>
      <p class="text-blue-100 mt-2">${address}</p>
    </div>
  </header>

  <!-- Main Content -->
  <main class="container mx-auto px-4 py-8 max-w-4xl">

    <!-- Hero Section -->
    <section class="bg-white rounded-xl shadow-lg p-8 mb-8">
      <div class="grid md:grid-cols-2 gap-6 mb-6">
        <div>
          <h2 class="text-2xl font-bold text-gray-800 mb-4">Thông tin tổng quan</h2>
          <div class="space-y-3">
            <div class="flex justify-between border-b pb-2">
              <span class="text-gray-600">Giá:</span>
              <span class="font-bold text-blue-600 text-xl">${price}</span>
            </div>
            <div class="flex justify-between border-b pb-2">
              <span class="text-gray-600">Diện tích:</span>
              <span class="font-semibold">${area} m²</span>
            </div>
            <div class="flex justify-between border-b pb-2">
              <span class="text-gray-600">Phòng ngủ:</span>
              <span class="font-semibold">${bedrooms} phòng</span>
            </div>
            <div class="flex justify-between border-b pb-2">
              <span class="text-gray-600">Phòng tắm:</span>
              <span class="font-semibold">${bathrooms} phòng</span>
            </div>
            <div class="flex justify-between border-b pb-2">
              <span class="text-gray-600">Tình trạng:</span>
              <span class="font-semibold">${condition}</span>
            </div>
            <div class="flex justify-between border-b pb-2">
              <span class="text-gray-600">Pháp lý:</span>
              <span class="font-semibold">${legal}</span>
            </div>
          </div>
        </div>

        <!-- Call to Action -->
        <div class="bg-gradient-to-br from-green-50 to-blue-50 rounded-lg p-6 flex flex-col justify-center">
          <h3 class="text-xl font-bold text-gray-800 mb-4">Liên hệ ngay</h3>
          <a href="tel:0123456789" class="bg-green-600 text-white py-3 px-6 rounded-lg font-semibold text-center hover:bg-green-700 transition mb-3">
            📞 Gọi điện tư vấn
          </a>
          <a href="https://zalo.me/0123456789" target="_blank" class="bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold text-center hover:bg-blue-700 transition">
            💬 Chat Zalo
          </a>
        </div>
      </div>
    </section>

    <!-- Description -->
    <section class="bg-white rounded-xl shadow-lg p-8 mb-8">
      <h2 class="text-2xl font-bold text-gray-800 mb-4">Mô tả chi tiết</h2>
      <p class="text-gray-600 leading-relaxed whitespace-pre-line">${longDescription}</p>
    </section>

    <!-- USP -->
    <section class="bg-white rounded-xl shadow-lg p-8 mb-8">
      <h2 class="text-2xl font-bold text-gray-800 mb-4">Điểm nổi bật</h2>
      <ul class="space-y-3">
        ${usp.map(point => `
          <li class="flex items-start">
            <svg class="w-6 h-6 text-green-600 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
            </svg>
            <span class="text-gray-700">${point}</span>
          </li>
        `).join('')}
      </ul>
    </section>

    <!-- Buyer Persona -->
    <section class="bg-white rounded-xl shadow-lg p-8 mb-8">
      <h2 class="text-2xl font-bold text-gray-800 mb-4">Phù hợp với</h2>
      <p class="text-gray-600 leading-relaxed">${buyerPersona}</p>
    </section>

    <!-- Footer CTA -->
    <section class="bg-gradient-to-r from-blue-600 to-blue-800 rounded-xl shadow-lg p-8 text-center text-white">
      <h2 class="text-2xl font-bold mb-4">Đừng bỏ lỡ cơ hội này!</h2>
      <p class="mb-6">Liên hệ ngay để được tư vấn chi tiết và xem nhà thực tế</p>
      <div class="flex flex-col md:flex-row gap-4 justify-center">
        <a href="tel:0123456789" class="bg-white text-blue-600 py-3 px-8 rounded-lg font-semibold hover:bg-gray-100 transition">
          📞 0123 456 789
        </a>
        <a href="https://zalo.me/0123456789" target="_blank" class="bg-green-500 text-white py-3 px-8 rounded-lg font-semibold hover:bg-green-600 transition">
          💬 Chat Zalo
        </a>
      </div>
    </section>

  </main>

  <!-- Footer -->
  <footer class="bg-gray-800 text-gray-300 py-6 mt-12">
    <div class="container mx-auto px-4 text-center">
      <p class="text-sm">© 2025 RealEstate Auto-Profile Studio</p>
      <p class="text-xs mt-2">Được tạo bởi AI Marketing Tool</p>
    </div>
  </footer>

</body>
</html>`;
}

export function downloadLandingPage(html, propertyAddress) {
  const blob = new Blob([html], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${propertyAddress.replace(/[^a-z0-9]/gi, '-').toLowerCase()}-landing-page.html`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
