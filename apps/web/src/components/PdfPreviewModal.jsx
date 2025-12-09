import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, Loader2, ZoomIn, ZoomOut, RotateCw, Share2, Mail, MessageCircle, Link2, Check } from 'lucide-react';
import { cn } from '../lib/ui/tokens';

export default function PdfPreviewModal({
  isOpen,
  onClose,
  pdfBlob,
  isLoading,
  error,
  onDownload,
  filename = 'document.pdf',
}) {
  const [pdfUrl, setPdfUrl] = useState(null);
  const [zoom, setZoom] = useState(100);
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);

  // Create object URL when blob changes
  useEffect(() => {
    if (pdfBlob) {
      const url = URL.createObjectURL(pdfBlob);
      setPdfUrl(url);
      return () => URL.revokeObjectURL(url);
    }
    return () => {};
  }, [pdfBlob]);

  // Handle zoom
  const handleZoomIn = () => setZoom(prev => Math.min(prev + 25, 200));
  const handleZoomOut = () => setZoom(prev => Math.max(prev - 25, 50));
  const handleZoomReset = () => setZoom(100);

  // Handle keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;
      if (e.key === 'Escape') onClose();
      if (e.key === '+' || e.key === '=') handleZoomIn();
      if (e.key === '-') handleZoomOut();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Share handlers
  const handleCopyLink = async () => {
    if (pdfUrl) {
      try {
        await navigator.clipboard.writeText(window.location.href);
        setLinkCopied(true);
        setTimeout(() => setLinkCopied(false), 2000);
      } catch (err) {
        console.error('Failed to copy:', err);
      }
    }
  };

  const handleShareEmail = () => {
    const subject = encodeURIComponent(`Hồ sơ BĐS: ${filename}`);
    const body = encodeURIComponent(`Xin gửi bạn hồ sơ bất động sản.\n\nVui lòng tải file PDF đính kèm để xem chi tiết.`);
    window.open(`mailto:?subject=${subject}&body=${body}`, '_blank');
    setShowShareMenu(false);
  };

  const handleShareZalo = () => {
    // Zalo share - opens Zalo with message
    const text = encodeURIComponent(`Hồ sơ BĐS: ${filename}\nXem chi tiết tại: ${window.location.href}`);
    window.open(`https://zalo.me/share?text=${text}`, '_blank');
    setShowShareMenu(false);
  };

  const handleNativeShare = async () => {
    if (navigator.share && pdfBlob) {
      try {
        const file = new File([pdfBlob], filename, { type: 'application/pdf' });
        await navigator.share({
          title: `Hồ sơ BĐS: ${filename}`,
          text: 'Xem hồ sơ bất động sản chi tiết',
          files: [file],
        });
      } catch (err) {
        console.error('Share failed:', err);
      }
    }
    setShowShareMenu(false);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm"
        onClick={onClose}
      >
        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          onClick={(e) => e.stopPropagation()}
          className="absolute inset-4 md:inset-8 lg:inset-12 flex flex-col rounded-2xl overflow-hidden bg-[#0f0f14] border border-white/10 shadow-2xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-violet-600/20 to-indigo-600/20 border-b border-white/10">
            <div className="flex items-center gap-4">
              <h2 className="text-lg font-semibold text-white">Xem trước PDF</h2>
              {pdfBlob && (
                <span className="text-sm text-gray-400">
                  {(pdfBlob.size / 1024).toFixed(1)} KB
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              {/* Zoom controls */}
              {pdfUrl && !isLoading && !error && (
                <div className="flex items-center gap-1 mr-4 px-3 py-1.5 rounded-lg bg-white/5">
                  <button
                    onClick={handleZoomOut}
                    disabled={zoom <= 50}
                    className="p-1.5 rounded hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                    title="Thu nhỏ (-)"
                  >
                    <ZoomOut className="w-4 h-4 text-white" />
                  </button>
                  <span className="text-sm text-white min-w-[3rem] text-center">{zoom}%</span>
                  <button
                    onClick={handleZoomIn}
                    disabled={zoom >= 200}
                    className="p-1.5 rounded hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                    title="Phóng to (+)"
                  >
                    <ZoomIn className="w-4 h-4 text-white" />
                  </button>
                  <button
                    onClick={handleZoomReset}
                    className="p-1.5 rounded hover:bg-white/10 transition-colors ml-1"
                    title="Reset zoom"
                  >
                    <RotateCw className="w-4 h-4 text-white" />
                  </button>
                </div>
              )}

              {/* Share buttons */}
              {pdfUrl && !isLoading && !error && (
                <div className="relative flex items-center gap-1 mr-2">
                  {/* Email */}
                  <button
                    onClick={handleShareEmail}
                    className={cn(
                      'p-2 rounded-lg',
                      'bg-white/5 hover:bg-white/10',
                      'text-gray-400 hover:text-white',
                      'transition-colors'
                    )}
                    title="Gửi Email"
                  >
                    <Mail className="w-4 h-4" />
                  </button>

                  {/* Zalo */}
                  <button
                    onClick={handleShareZalo}
                    className={cn(
                      'p-2 rounded-lg',
                      'bg-white/5 hover:bg-blue-500/20',
                      'text-gray-400 hover:text-blue-400',
                      'transition-colors'
                    )}
                    title="Chia sẻ qua Zalo"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </button>

                  {/* Copy Link */}
                  <button
                    onClick={handleCopyLink}
                    className={cn(
                      'p-2 rounded-lg',
                      'bg-white/5 hover:bg-white/10',
                      linkCopied ? 'text-emerald-400' : 'text-gray-400 hover:text-white',
                      'transition-colors'
                    )}
                    title={linkCopied ? 'Đã copy!' : 'Copy link'}
                  >
                    {linkCopied ? <Check className="w-4 h-4" /> : <Link2 className="w-4 h-4" />}
                  </button>

                  {/* Native Share (if supported) */}
                  {typeof navigator !== 'undefined' && navigator.share && (
                    <button
                      onClick={handleNativeShare}
                      className={cn(
                        'p-2 rounded-lg',
                        'bg-white/5 hover:bg-violet-500/20',
                        'text-gray-400 hover:text-violet-400',
                        'transition-colors'
                      )}
                      title="Chia sẻ"
                    >
                      <Share2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              )}

              {/* Download button */}
              {pdfUrl && !isLoading && !error && (
                <button
                  onClick={onDownload}
                  className={cn(
                    'px-4 py-2 rounded-lg',
                    'bg-gradient-to-r from-violet-600 to-indigo-600',
                    'text-white font-medium text-sm',
                    'flex items-center gap-2',
                    'hover:shadow-lg hover:shadow-violet-500/25',
                    'transition-shadow'
                  )}
                >
                  <Download className="w-4 h-4" />
                  Tải xuống
                </button>
              )}

              {/* Close button */}
              <button
                onClick={onClose}
                className="p-2 rounded-lg hover:bg-white/10 transition-colors ml-2"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-auto bg-gray-900/50">
            {/* Loading state */}
            {isLoading && (
              <div className="flex flex-col items-center justify-center h-full">
                <div className="relative">
                  <div className="w-16 h-16 border-4 border-violet-500/30 border-t-violet-500 rounded-full animate-spin" />
                </div>
                <p className="mt-6 text-white font-medium">Đang tạo PDF...</p>
                <p className="mt-2 text-sm text-gray-400">Có thể mất 5-10 giây</p>
              </div>
            )}

            {/* Error state */}
            {error && !isLoading && (
              <div className="flex flex-col items-center justify-center h-full">
                <div className="w-20 h-20 rounded-2xl bg-red-500/10 flex items-center justify-center mb-6">
                  <X className="w-10 h-10 text-red-400" />
                </div>
                <p className="text-red-400 font-medium text-lg">Lỗi tạo PDF</p>
                <p className="mt-2 text-sm text-gray-400 max-w-md text-center">{error}</p>
                <button
                  onClick={onClose}
                  className="mt-6 px-6 py-2 bg-white/10 rounded-lg text-white hover:bg-white/20 transition-colors"
                >
                  Đóng
                </button>
              </div>
            )}

            {/* PDF Preview */}
            {pdfUrl && !isLoading && !error && (
              <div
                className="flex justify-center p-4 min-h-full"
                style={{
                  transform: `scale(${zoom / 100})`,
                  transformOrigin: 'top center',
                  transition: 'transform 0.2s ease-out',
                }}
              >
                <iframe
                  src={`${pdfUrl}#toolbar=0&navpanes=0`}
                  title="PDF Preview"
                  className="w-full max-w-4xl bg-white rounded-lg shadow-2xl"
                  style={{ height: `${Math.max(800, window.innerHeight - 200)}px` }}
                />
              </div>
            )}

            {/* Empty state */}
            {!pdfUrl && !isLoading && !error && (
              <div className="flex flex-col items-center justify-center h-full">
                <p className="text-gray-400">Không có PDF để hiển thị</p>
              </div>
            )}
          </div>

          {/* Footer hint */}
          <div className="px-6 py-3 bg-black/30 border-t border-white/5 text-center">
            <p className="text-xs text-gray-500">
              Nhấn <kbd className="px-1.5 py-0.5 bg-white/10 rounded text-gray-400">Esc</kbd> để đóng
              {' • '}
              <kbd className="px-1.5 py-0.5 bg-white/10 rounded text-gray-400">+</kbd>/<kbd className="px-1.5 py-0.5 bg-white/10 rounded text-gray-400">-</kbd> để zoom
            </p>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
