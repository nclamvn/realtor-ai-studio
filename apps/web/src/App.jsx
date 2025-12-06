import { useState } from 'react';
import PropertyForm from './components/PropertyForm';
import ResultPreview from './components/ResultPreview';
import { generatePropertyDescription } from './services/aiService';
import { generateLandingPageHTML, downloadLandingPage } from './utils/landingPageGenerator';

function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [propertyData, setPropertyData] = useState(null);
  const [error, setError] = useState(null);

  const handleFormSubmit = async (formData) => {
    setIsLoading(true);
    setError(null);

    try {
      const aiResult = await generatePropertyDescription(formData);
      setResult(aiResult);
      setPropertyData(formData);
    } catch (err) {
      setError(err.message);
      console.error('Error generating description:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleExportLandingPage = () => {
    if (!result || !propertyData) return;

    const html = generateLandingPageHTML(propertyData, result);
    downloadLandingPage(html, propertyData.address);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-2">
            RealEstate Auto-Profile Studio
          </h1>
          <p className="text-gray-600 text-lg">
            Tạo hồ sơ bất động sản chuyên nghiệp trong vài phút với AI
          </p>
        </header>

        {/* Error Message */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-6">
            <strong>Lỗi:</strong> {error}
            <p className="text-sm mt-1">Vui lòng kiểm tra lại API key trong file .env</p>
          </div>
        )}

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left: Form */}
          <div>
            <PropertyForm onSubmit={handleFormSubmit} isLoading={isLoading} />
          </div>

          {/* Right: Preview */}
          <div>
            {isLoading && (
              <div className="bg-white p-8 rounded-lg shadow-lg flex flex-col items-center justify-center min-h-[400px]">
                <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mb-4"></div>
                <p className="text-gray-600 text-lg">Đang tạo hồ sơ với AI...</p>
                <p className="text-gray-400 text-sm mt-2">Có thể mất 10-30 giây</p>
              </div>
            )}

            {!isLoading && result && (
              <ResultPreview
                result={result}
                propertyData={propertyData}
                onExport={handleExportLandingPage}
              />
            )}

            {!isLoading && !result && (
              <div className="bg-white p-8 rounded-lg shadow-lg flex flex-col items-center justify-center min-h-[400px] text-center">
                <svg className="w-24 h-24 text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <h3 className="text-xl font-semibold text-gray-700 mb-2">
                  Bắt đầu tạo hồ sơ
                </h3>
                <p className="text-gray-500">
                  Điền thông tin bất động sản bên trái và nhấn "Tạo hồ sơ"
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <footer className="text-center mt-12 text-gray-600">
          <p className="text-sm">
            Powered by OpenAI GPT-4 | RealEstate Auto-Profile Studio v1.0 MVP
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
