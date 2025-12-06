export default function ResultPreview({ result, propertyData, onExport }) {
  if (!result) return null;

  return (
    <div className="space-y-6 bg-white p-8 rounded-lg shadow-lg">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Kết quả tạo hồ sơ</h2>
        <button
          onClick={onExport}
          className="bg-green-600 text-white py-2 px-6 rounded-lg font-semibold hover:bg-green-700 transition-colors"
        >
          Xuất Landing Page
        </button>
      </div>

      {/* Short Description */}
      <section className="border-l-4 border-blue-500 pl-4">
        <h3 className="text-lg font-semibold text-gray-700 mb-2">
          Mô tả ngắn (Facebook Ads)
        </h3>
        <p className="text-gray-600 leading-relaxed">
          {result.shortDescription}
        </p>
        <button
          onClick={() => navigator.clipboard.writeText(result.shortDescription)}
          className="mt-2 text-sm text-blue-600 hover:text-blue-800"
        >
          📋 Copy
        </button>
      </section>

      {/* Long Description */}
      <section className="border-l-4 border-purple-500 pl-4">
        <h3 className="text-lg font-semibold text-gray-700 mb-2">
          Mô tả dài (Gửi khách hàng)
        </h3>
        <p className="text-gray-600 leading-relaxed whitespace-pre-line">
          {result.longDescription}
        </p>
        <button
          onClick={() => navigator.clipboard.writeText(result.longDescription)}
          className="mt-2 text-sm text-purple-600 hover:text-purple-800"
        >
          📋 Copy
        </button>
      </section>

      {/* USP */}
      <section className="border-l-4 border-green-500 pl-4">
        <h3 className="text-lg font-semibold text-gray-700 mb-2">
          USP (Điểm bán hàng độc đáo)
        </h3>
        <ul className="space-y-2">
          {result.usp.map((point, index) => (
            <li key={index} className="flex items-start">
              <span className="text-green-600 mr-2">✓</span>
              <span className="text-gray-600">{point}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Buyer Persona */}
      <section className="border-l-4 border-orange-500 pl-4">
        <h3 className="text-lg font-semibold text-gray-700 mb-2">
          Khách hàng lý tưởng
        </h3>
        <p className="text-gray-600 leading-relaxed">
          {result.buyerPersona}
        </p>
      </section>

      {/* Location Analysis */}
      <section className="border-l-4 border-indigo-500 pl-4">
        <h3 className="text-lg font-semibold text-gray-700 mb-3">
          Phân tích vị trí
        </h3>
        <div className="space-y-3">
          <div>
            <h4 className="font-medium text-gray-700">Điểm mạnh:</h4>
            <p className="text-gray-600">{result.locationAnalysis.strengths}</p>
          </div>
          <div>
            <h4 className="font-medium text-gray-700">Điểm yếu:</h4>
            <p className="text-gray-600">{result.locationAnalysis.weaknesses}</p>
          </div>
          <div>
            <h4 className="font-medium text-gray-700">Phù hợp với:</h4>
            <p className="text-gray-600">{result.locationAnalysis.suitableFor}</p>
          </div>
          <div>
            <h4 className="font-medium text-gray-700">Giao thông & tiện ích:</h4>
            <p className="text-gray-600">{result.locationAnalysis.transportation}</p>
          </div>
        </div>
      </section>

      {/* Price Strategy */}
      <section className="border-l-4 border-red-500 pl-4">
        <h3 className="text-lg font-semibold text-gray-700 mb-3">
          Chiến lược giá
        </h3>
        <div className="space-y-3">
          <div>
            <h4 className="font-medium text-gray-700">Đánh giá:</h4>
            <p className="text-gray-600">{result.priceStrategy.assessment}</p>
          </div>
          <div>
            <h4 className="font-medium text-gray-700">Đề xuất:</h4>
            <p className="text-gray-600">{result.priceStrategy.recommendation}</p>
          </div>
          <div>
            <h4 className="font-medium text-gray-700">Thương lượng:</h4>
            <p className="text-gray-600">{result.priceStrategy.negotiationTips}</p>
          </div>
        </div>
      </section>

      {/* Property Info Summary */}
      <section className="bg-gray-50 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-gray-700 mb-3">
          Thông tin bất động sản
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div>
            <span className="text-gray-500">Địa chỉ:</span>
            <p className="font-medium text-gray-700">{propertyData.address}</p>
          </div>
          <div>
            <span className="text-gray-500">Diện tích:</span>
            <p className="font-medium text-gray-700">{propertyData.area} m²</p>
          </div>
          <div>
            <span className="text-gray-500">Giá:</span>
            <p className="font-medium text-gray-700">{propertyData.price}</p>
          </div>
          <div>
            <span className="text-gray-500">Phòng:</span>
            <p className="font-medium text-gray-700">{propertyData.bedrooms}PN / {propertyData.bathrooms}PT</p>
          </div>
        </div>
      </section>
    </div>
  );
}
