import { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Building2,
  Loader2,
  Check,
  AlertCircle,
  FileText,
  Eye,
  PanelLeftClose,
  PanelLeftOpen,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import PropertyForm from '../components/PropertyForm';
import ResultPreview from '../components/ResultPreview';
import BrandingStudio from '../components/BrandingStudio';
import RecentProfiles from '../components/RecentProfiles';
import PdfPreviewModal from '../components/PdfPreviewModal';
import ThemeSelector from '../components/ThemeSelector';
import { generatePropertyDescription } from '../services/aiService';
import { generateLandingPageHTML, downloadLandingPage } from '../utils/landingPageGenerator';
import { exportProfilePdf, downloadPdf, generatePdfFilename } from '../services/pdfService';
import { saveProperty } from '../services/propertyHistory';
import { typography, layout, gradients, components, motionVariants, cn } from '../lib/ui/tokens';

// Auto-save debounce time (10 seconds)
const AUTO_SAVE_DELAY = 10000;

export default function WorkspacePage() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [propertyData, setPropertyData] = useState(null);
  const [error, setError] = useState(null);
  const [branding, setBranding] = useState(null);
  const [isPdfExporting, setIsPdfExporting] = useState(false);
  const [currentProfileId, setCurrentProfileId] = useState(null);
  const [saveStatus, setSaveStatus] = useState(null); // 'saving' | 'saved' | 'auto-saving' | null
  const [aiImages, setAiImages] = useState([]);
  const [selectedImages, setSelectedImages] = useState(null);
  const [pdfTheme, setPdfTheme] = useState('classic');
  const [isFormCollapsed, setIsFormCollapsed] = useState(false);

  // PDF Preview state
  const [showPdfPreview, setShowPdfPreview] = useState(false);
  const [pdfPreviewBlob, setPdfPreviewBlob] = useState(null);
  const [pdfPreviewError, setPdfPreviewError] = useState(null);
  const [isPdfPreviewLoading, setIsPdfPreviewLoading] = useState(false);

  const formRef = useRef(null);
  const autoSaveTimerRef = useRef(null);
  const lastSavedDataRef = useRef(null);

  // Auto-save function
  const performAutoSave = useCallback(() => {
    if (!propertyData || !result || !currentProfileId) return;

    // Check if data has changed since last save
    const currentData = JSON.stringify({ propertyData, result, branding, aiImages, selectedImages });
    if (currentData === lastSavedDataRef.current) return;

    setSaveStatus('auto-saving');
    try {
      saveProperty({
        id: currentProfileId,
        propertyData,
        profileResult: result,
        brandingConfig: branding,
        aiImages,
        selectedImages,
      });
      lastSavedDataRef.current = currentData;
      setSaveStatus('saved');
      setTimeout(() => setSaveStatus(null), 2000);
    } catch (err) {
      console.error('Auto-save failed:', err);
      setSaveStatus(null);
    }
  }, [propertyData, result, branding, aiImages, selectedImages, currentProfileId]);

  // Setup auto-save timer
  useEffect(() => {
    if (propertyData && result && currentProfileId) {
      // Clear existing timer
      if (autoSaveTimerRef.current) {
        clearTimeout(autoSaveTimerRef.current);
      }
      // Set new timer
      autoSaveTimerRef.current = setTimeout(performAutoSave, AUTO_SAVE_DELAY);
    }

    return () => {
      if (autoSaveTimerRef.current) {
        clearTimeout(autoSaveTimerRef.current);
      }
    };
  }, [propertyData, result, branding, aiImages, selectedImages, performAutoSave, currentProfileId]);

  const handleFormSubmit = async (formData) => {
    setIsLoading(true);
    setError(null);

    try {
      const aiResult = await generatePropertyDescription(formData);
      setResult(aiResult);
      setPropertyData(formData);

      // Auto-collapse form when result is ready
      setIsFormCollapsed(true);

      // Save after generating
      setSaveStatus('saving');
      const saved = saveProperty({
        id: currentProfileId,
        propertyData: formData,
        profileResult: aiResult,
        brandingConfig: branding,
        aiImages,
        selectedImages,
      });
      setCurrentProfileId(saved.id);
      lastSavedDataRef.current = JSON.stringify({ propertyData: formData, result: aiResult, branding, aiImages, selectedImages });
      setSaveStatus('saved');
      setTimeout(() => setSaveStatus(null), 2000);

    } catch (err) {
      setError(err.message);
      console.error('Error generating description:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // Load profile from history
  const handleLoadProfile = (profile) => {
    setPropertyData(profile.propertyData);
    setResult(profile.profileResult);
    setBranding(profile.brandingConfig);
    setCurrentProfileId(profile.id);
    setAiImages(profile.aiImages || []);
    setSelectedImages(profile.selectedImages || null);
    setError(null);

    // Update last saved reference
    lastSavedDataRef.current = JSON.stringify({
      propertyData: profile.propertyData,
      result: profile.profileResult,
      branding: profile.brandingConfig,
      aiImages: profile.aiImages || [],
      selectedImages: profile.selectedImages || null,
    });

    // Scroll to form and populate
    if (formRef.current?.loadData) {
      formRef.current.loadData(profile.propertyData);
    }
  };

  // Create new profile
  const handleNewProfile = () => {
    setPropertyData(null);
    setResult(null);
    setCurrentProfileId(null);
    setAiImages([]);
    setSelectedImages(null);
    setError(null);
    lastSavedDataRef.current = null;

    // Reset form
    if (formRef.current?.reset) {
      formRef.current.reset();
    }
  };

  // Build images object for export
  const buildImagesForExport = () => {
    if (!aiImages || aiImages.length === 0 || !selectedImages) return null;

    const images = {};
    aiImages.forEach((img) => {
      if (selectedImages[img.slot]) {
        images[img.slot] = img.url;
      }
    });
    return Object.keys(images).length > 0 ? images : null;
  };

  const handleExportLandingPage = () => {
    if (!result || !propertyData) return;
    const imagesForHtml = buildImagesForExport();
    const html = generateLandingPageHTML(propertyData, result, imagesForHtml);
    downloadLandingPage(html, propertyData.address);
  };

  // PDF Preview handler
  const handlePreviewPdf = async () => {
    if (!result || !propertyData) {
      setError('Vui lòng tạo hồ sơ trước khi xem PDF');
      return;
    }

    if (!branding) {
      setError('Vui lòng cấu hình thương hiệu (click "Cài đặt thương hiệu") trước khi xem PDF');
      return;
    }

    setShowPdfPreview(true);
    setIsPdfPreviewLoading(true);
    setPdfPreviewError(null);
    setPdfPreviewBlob(null);

    try {
      const imagesForPdf = buildImagesForExport();
      const pdfBlob = await exportProfilePdf(propertyData, result, branding, imagesForPdf, pdfTheme);
      setPdfPreviewBlob(pdfBlob);
    } catch (err) {
      setPdfPreviewError(err.message);
    } finally {
      setIsPdfPreviewLoading(false);
    }
  };

  // Download from preview
  const handleDownloadFromPreview = () => {
    if (pdfPreviewBlob && propertyData) {
      const filename = generatePdfFilename(propertyData.address);
      downloadPdf(pdfPreviewBlob, filename);
    }
  };

  // Direct PDF export (legacy)
  const handleExportPdf = async () => {
    if (!result || !propertyData) {
      setError('Vui lòng tạo hồ sơ trước khi xuất PDF');
      return;
    }

    if (!branding) {
      setError('Vui lòng cấu hình thương hiệu (click "Cài đặt thương hiệu") trước khi xuất PDF');
      return;
    }

    setIsPdfExporting(true);
    setError(null);

    try {
      const imagesForPdf = buildImagesForExport();
      const pdfBlob = await exportProfilePdf(propertyData, result, branding, imagesForPdf, pdfTheme);
      const filename = generatePdfFilename(propertyData.address);
      downloadPdf(pdfBlob, filename);
    } catch (err) {
      setError(`Lỗi xuất PDF: ${err.message}`);
    } finally {
      setIsPdfExporting(false);
    }
  };

  const handleBrandingSave = (brandingConfig) => {
    setBranding(brandingConfig);
  };

  return (
    <div
      className={cn(
        'min-h-screen',
        'bg-[radial-gradient(circle_at_top,_rgba(124,58,237,0.12),_transparent_60%),_#07070c]',
        'text-[color:var(--vb-text-primary)]',
        'flex flex-col'
      )}
    >
      {/* PDF Preview Modal */}
      <PdfPreviewModal
        isOpen={showPdfPreview}
        onClose={() => {
          setShowPdfPreview(false);
          setPdfPreviewBlob(null);
          setPdfPreviewError(null);
        }}
        pdfBlob={pdfPreviewBlob}
        isLoading={isPdfPreviewLoading}
        error={pdfPreviewError}
        onDownload={handleDownloadFromPreview}
        filename={propertyData ? generatePdfFilename(propertyData.address) : 'document.pdf'}
      />

      {/* Workspace Header */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-[#07070c]/80 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo & Back */}
            <div className="flex items-center gap-6">
              <Link to="/" className="flex items-center gap-3 group">
                <div className={cn(
                  'w-9 h-9 rounded-lg',
                  'bg-gradient-to-br from-violet-600 to-indigo-600',
                  'flex items-center justify-center',
                  'shadow-lg shadow-violet-500/20',
                  'group-hover:shadow-xl group-hover:shadow-violet-500/30 transition-shadow'
                )}>
                  <Building2 className="w-4 h-4 text-white" />
                </div>
                <div className="hidden sm:block">
                  <span className="font-bold text-sm tracking-tight">RealEstate</span>
                  <span className="text-violet-400 font-medium text-sm ml-1">Studio</span>
                </div>
              </Link>

              {/* Breadcrumb */}
              <div className="hidden md:flex items-center gap-2 text-sm">
                <span className="text-gray-500">/</span>
                <span className="text-white font-medium">Workspace</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3">
              {/* Recent Profiles */}
              <RecentProfiles
                onLoad={handleLoadProfile}
                onNew={handleNewProfile}
                currentProfileId={currentProfileId}
              />

              <BrandingStudio onSave={handleBrandingSave} initialBranding={branding} />

              {/* Save Status */}
              {saveStatus && (
                <div className={cn(
                  'hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full',
                  saveStatus === 'saving' && 'bg-yellow-500/10 border border-yellow-500/20',
                  saveStatus === 'auto-saving' && 'bg-blue-500/10 border border-blue-500/20',
                  saveStatus === 'saved' && 'bg-emerald-500/10 border border-emerald-500/20'
                )}>
                  {saveStatus === 'saving' && (
                    <>
                      <Loader2 className="w-3 h-3 text-yellow-400 animate-spin" />
                      <span className="text-xs text-yellow-400 font-medium">Đang lưu...</span>
                    </>
                  )}
                  {saveStatus === 'auto-saving' && (
                    <>
                      <Loader2 className="w-3 h-3 text-blue-400 animate-spin" />
                      <span className="text-xs text-blue-400 font-medium">Tự động lưu...</span>
                    </>
                  )}
                  {saveStatus === 'saved' && (
                    <>
                      <Check className="w-3 h-3 text-emerald-400" />
                      <span className="text-xs text-emerald-400 font-medium">Đã lưu</span>
                    </>
                  )}
                </div>
              )}

              {/* Branding Status */}
              {branding && !saveStatus && (
                <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20">
                  <span className="h-2 w-2 rounded-full bg-violet-400" />
                  <span className="text-xs text-violet-400 font-medium">
                    {branding.brandName}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <motion.main
        variants={motionVariants.staggerContainer}
        initial="hidden"
        animate="visible"
        className={cn(
          'flex-1',
          layout.sectionPadding,
          'py-8 md:py-12',
          'flex justify-center'
        )}
      >
        <div className="w-full max-w-6xl lg:max-w-7xl space-y-8">
          {/* Page Header */}
          <motion.div
            variants={motionVariants.staggerItem}
            className="mb-6"
          >
            <p className={typography.presets.eyebrow}>
              RealEstate Auto-Profile Studio
            </p>
            <h1
              className={cn(
                gradients.text.brand,
                'bg-clip-text text-transparent',
                typography.presets.h2,
                'mt-2'
              )}
            >
              Tạo hồ sơ bất động sản
            </h1>
            <p className={cn(typography.presets.bodyMuted, 'mt-3')}>
              Nhập thông tin một lần, hệ thống tạo trọn bộ mô tả, USP, chiến lược giá và profile PDF chuẩn chuyên gia.
            </p>
          </motion.div>

          {/* Error Message */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                'bg-red-500/10 border border-red-500/30 text-red-200',
                'px-5 py-4 rounded-xl',
                'backdrop-blur-sm'
              )}
            >
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="font-semibold">Lỗi:</strong> {error}
                </div>
              </div>
            </motion.div>
          )}

          {/* Main Content Grid */}
          <div className={cn(
            'flex gap-6 lg:gap-8 transition-all duration-500 ease-out',
          )}>
            {/* Left: Collapsible Form Sidebar */}
            <motion.div
              variants={motionVariants.staggerItem}
              className="relative"
              animate={{
                width: isFormCollapsed ? '60px' : '100%',
                minWidth: isFormCollapsed ? '60px' : '400px',
                maxWidth: isFormCollapsed ? '60px' : '550px',
              }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Collapse Toggle Button - Modern minimal design */}
              <button
                onClick={() => setIsFormCollapsed(!isFormCollapsed)}
                className={cn(
                  'absolute -right-2.5 top-8 z-20',
                  'w-5 h-10 rounded-r-lg',
                  'bg-white/10 hover:bg-violet-500/80',
                  'border border-white/10 border-l-0',
                  'flex items-center justify-center',
                  'backdrop-blur-sm',
                  'transition-all duration-200',
                  'group'
                )}
                title={isFormCollapsed ? 'Mở rộng form' : 'Thu gọn form'}
              >
                {isFormCollapsed ? (
                  <ChevronRight className="w-3.5 h-3.5 text-gray-400 group-hover:text-white transition-colors" />
                ) : (
                  <ChevronLeft className="w-3.5 h-3.5 text-gray-400 group-hover:text-white transition-colors" />
                )}
              </button>

              {/* Collapsed State - Mini Sidebar */}
              {isFormCollapsed ? (
                <div className={cn(
                  components.card.glass,
                  'border border-[color:var(--vb-border-subtle)]',
                  'backdrop-blur-2xl',
                  'p-3 rounded-2xl',
                  'h-full min-h-[500px]',
                  'flex flex-col items-center gap-4'
                )}>
                  {/* Mini property info */}
                  <div className="w-10 h-10 rounded-xl bg-violet-600/20 flex items-center justify-center">
                    <Building2 className="w-5 h-5 text-violet-400" />
                  </div>

                  {/* Property summary */}
                  {propertyData && (
                    <div className="flex flex-col items-center gap-3 text-center">
                      <div className="w-full border-t border-white/10 pt-3">
                        <p className="text-[10px] text-gray-500 uppercase tracking-wider">BĐS</p>
                      </div>
                      <div className="text-xs text-white/70 font-medium" style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}>
                        {propertyData.address?.substring(0, 20)}...
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <PropertyForm ref={formRef} onSubmit={handleFormSubmit} isLoading={isLoading} />
              )}
            </motion.div>

            {/* Right: Preview - Expands when form is collapsed */}
            <motion.div
              variants={motionVariants.staggerItem}
              className="flex-1 min-w-0"
              animate={{
                flex: isFormCollapsed ? '1 1 100%' : '1 1 45%',
              }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              {isLoading && (
                <div
                  className={cn(
                    components.card.glass,
                    'border border-[color:var(--vb-border-subtle)]',
                    'backdrop-blur-2xl',
                    'p-8 rounded-2xl',
                    'flex flex-col items-center justify-center min-h-[500px]'
                  )}
                >
                  <div className="relative">
                    <div className="w-16 h-16 border-4 border-violet-500/30 border-t-violet-500 rounded-full animate-spin" />
                    <div className="absolute inset-0 w-16 h-16 border-4 border-transparent border-t-indigo-500/50 rounded-full animate-spin" style={{ animationDuration: '1.5s', animationDirection: 'reverse' }} />
                  </div>
                  <p className={cn(typography.presets.label, 'mt-6')}>
                    Đang tạo hồ sơ với AI...
                  </p>
                  <p className={cn(typography.presets.smallMuted, 'mt-2')}>
                    Có thể mất 10-30 giây
                  </p>
                </div>
              )}

              {!isLoading && result && (
                <ResultPreview
                  result={result}
                  propertyData={propertyData}
                  onExport={handleExportLandingPage}
                  onExportPdf={handleExportPdf}
                  onPreviewPdf={handlePreviewPdf}
                  isPdfExporting={isPdfExporting}
                  aiImages={aiImages}
                  onAiImagesChange={setAiImages}
                  selectedImages={selectedImages}
                  onSelectedImagesChange={setSelectedImages}
                  pdfTheme={pdfTheme}
                  onPdfThemeChange={setPdfTheme}
                />
              )}

              {!isLoading && !result && (
                <div
                  className={cn(
                    components.card.glass,
                    'border border-[color:var(--vb-border-subtle)]',
                    'backdrop-blur-2xl',
                    'p-8 rounded-2xl',
                    'flex flex-col items-center justify-center min-h-[500px] text-center'
                  )}
                >
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-violet-500/20 to-indigo-500/20 flex items-center justify-center mb-6">
                    <FileText className="w-10 h-10 text-violet-400" strokeWidth={1.5} />
                  </div>
                  <h3 className={cn(typography.presets.h4, 'mb-2')}>
                    Sẵn sàng tạo hồ sơ
                  </h3>
                  <p className={typography.presets.bodyMuted}>
                    Điền thông tin bất động sản bên trái và nhấn "Tạo hồ sơ AI"
                  </p>
                </div>
              )}
            </motion.div>
          </div>

          {/* Footer */}
          <motion.footer
            variants={motionVariants.staggerItem}
            className="text-center mt-12 pt-8 border-t border-[color:var(--vb-border-subtle)]"
          >
            <p className={cn(typography.presets.smallMuted)}>
              Powered by OpenAI GPT-4 Turbo | RealEstate Auto-Profile Studio v3.0 • Phase 3B
            </p>
          </motion.footer>
        </div>
      </motion.main>
    </div>
  );
}
