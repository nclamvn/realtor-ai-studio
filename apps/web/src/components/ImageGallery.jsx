/**
 * ImageGallery Component
 * Displays AI-generated property images with upload option
 * Follows Vibecode UI design system with Lucide icons
 */

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Image,
  Upload,
  RefreshCw,
  Sparkles,
  X,
  Check
} from 'lucide-react';
import { typography, components, cn } from '../lib/ui/tokens';
import { regenerateImage, SLOT_LABELS, DEFAULT_IMAGE_SELECTION } from '../services/imageService';

// Slot order for display
const SLOT_ORDER = ['facade', 'interior', 'neighborhood'];

// Max file size (5MB)
const MAX_FILE_SIZE = 5 * 1024 * 1024;

export default function ImageGallery({
  images = [],
  propertyData,
  selectedImages,
  onSelectionChange,
  onImageRegenerated,
  isGenerating = false,
}) {
  const [regeneratingSlot, setRegeneratingSlot] = useState(null);
  const [uploadingSlot, setUploadingSlot] = useState(null);
  const [showUploadMenu, setShowUploadMenu] = useState(null);
  const fileInputRefs = useRef({});

  // Handle toggle selection for PDF
  const handleToggle = (slot) => {
    if (onSelectionChange) {
      onSelectionChange({
        ...selectedImages,
        [slot]: !selectedImages[slot]
      });
    }
  };

  // Handle regenerate single image
  const handleRegenerate = async (slot) => {
    if (!propertyData || regeneratingSlot) return;
    setShowUploadMenu(null);
    setRegeneratingSlot(slot);

    try {
      const result = await regenerateImage(propertyData, slot);

      if (result.success && result.image && onImageRegenerated) {
        onImageRegenerated(slot, result.image);
      }
    } catch (error) {
      console.error('Regeneration failed:', error);
    } finally {
      setRegeneratingSlot(null);
    }
  };

  // Handle file upload
  const handleFileSelect = (slot) => {
    setShowUploadMenu(null);
    fileInputRefs.current[slot]?.click();
  };

  const handleFileChange = async (slot, event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      alert('Vui lòng chọn file ảnh (JPG, PNG, etc.)');
      return;
    }

    // Validate file size
    if (file.size > MAX_FILE_SIZE) {
      alert('File quá lớn. Vui lòng chọn file nhỏ hơn 5MB');
      return;
    }

    setUploadingSlot(slot);

    try {
      // Convert to base64 data URL for preview and export
      const reader = new FileReader();
      reader.onload = (e) => {
        const dataUrl = e.target?.result;
        if (dataUrl && onImageRegenerated) {
          // Create uploaded image object
          onImageRegenerated(slot, {
            url: dataUrl,
            slot: slot,
            isUploaded: true,
            filename: file.name
          });
        }
        setUploadingSlot(null);
      };
      reader.onerror = () => {
        console.error('Failed to read file');
        setUploadingSlot(null);
      };
      reader.readAsDataURL(file);
    } catch (error) {
      console.error('Upload failed:', error);
      setUploadingSlot(null);
    }

    // Reset input
    event.target.value = '';
  };

  // Get image by slot
  const getImageBySlot = (slot) => {
    return images.find(img => img.slot === slot);
  };

  // Note: We always show the grid with upload placeholders, no empty state needed

  return (
    <div className="space-y-4">
      {/* Gallery Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {SLOT_ORDER.map((slot, index) => {
          const image = getImageBySlot(slot);
          const isRegenerating = regeneratingSlot === slot;
          const isUploading = uploadingSlot === slot;
          const isSelected = selectedImages?.[slot] ?? DEFAULT_IMAGE_SELECTION[slot];
          const isLoading = isGenerating || isRegenerating || isUploading;

          return (
            <motion.div
              key={slot}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group relative"
            >
              {/* Hidden file input */}
              <input
                ref={el => fileInputRefs.current[slot] = el}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handleFileChange(slot, e)}
              />

              {/* Card glow on hover */}
              <div className="absolute -inset-0.5 bg-gradient-to-r from-violet-600 to-indigo-500 rounded-2xl opacity-0 group-hover:opacity-20 blur transition-opacity duration-300" />

              <div className={cn(
                'relative rounded-xl overflow-hidden',
                'bg-gradient-to-b from-white/[0.06] to-white/[0.02]',
                'border border-white/10',
                'group-hover:border-white/20',
                'transition-all duration-300',
                isSelected && 'ring-2 ring-violet-500/50'
              )}>
                {/* Image or Skeleton */}
                <div className="aspect-[4/3] relative overflow-hidden bg-black/20">
                  {isLoading ? (
                    // Skeleton loading
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer" />
                        <div className="w-12 h-12 border-3 border-violet-500/30 border-t-violet-500 rounded-full animate-spin" />
                      </div>
                      <p className="mt-4 text-xs text-gray-400">
                        {isUploading ? 'Đang tải lên...' : isRegenerating ? 'Đang tạo lại...' : 'Đang tạo ảnh...'}
                      </p>
                    </div>
                  ) : image?.url ? (
                    // Actual image
                    <motion.img
                      initial={{ scale: 1.1, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.5 }}
                      src={image.url}
                      alt={SLOT_LABELS[slot]}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    // Placeholder - upload/generate buttons
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-4 bg-gradient-to-b from-violet-900/10 to-black/20">
                      {/* Upload dropzone area */}
                      <div
                        onClick={() => handleFileSelect(slot)}
                        className={cn(
                          'w-full h-full flex flex-col items-center justify-center gap-3 cursor-pointer',
                          'border-2 border-dashed border-white/20 rounded-lg m-2',
                          'hover:border-violet-500/50 hover:bg-violet-500/5',
                          'transition-all duration-200'
                        )}
                      >
                        <div className="w-10 h-10 rounded-lg bg-violet-500/20 flex items-center justify-center">
                          <Upload className="w-5 h-5 text-violet-400" strokeWidth={1.5} />
                        </div>
                        <div className="text-center">
                          <p className="text-xs text-white/80 font-medium">Kéo thả hoặc click</p>
                          <p className="text-[10px] text-gray-500 mt-0.5">PNG, JPG (max 5MB)</p>
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleRegenerate(slot);
                          }}
                          disabled={!propertyData}
                          className={cn(
                            'mt-1 px-3 py-1.5 rounded-lg',
                            'bg-violet-600/30 hover:bg-violet-600/50',
                            'text-xs text-violet-300 hover:text-white',
                            'flex items-center gap-1.5',
                            'transition-colors',
                            'disabled:opacity-50 disabled:cursor-not-allowed'
                          )}
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          Hoặc tạo bằng AI
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Slot badge */}
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className={cn(
                      'px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider',
                      'bg-black/60 backdrop-blur-sm',
                      'text-white border border-white/20'
                    )}>
                      {SLOT_LABELS[slot]}
                    </span>
                    {/* Source indicator */}
                    {image?.isUploaded && (
                      <span className={cn(
                        'px-2 py-1 rounded-full text-[9px] font-medium',
                        'bg-emerald-500/20 backdrop-blur-sm',
                        'text-emerald-400 border border-emerald-500/30'
                      )}>
                        Đã tải lên
                      </span>
                    )}
                  </div>

                  {/* Action buttons (visible on hover) */}
                  {image?.url && !isLoading && (
                    <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      {/* Upload replacement */}
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleFileSelect(slot)}
                        className={cn(
                          'w-8 h-8 rounded-lg',
                          'bg-black/60 backdrop-blur-sm',
                          'flex items-center justify-center',
                          'text-white/70 hover:text-white',
                          'border border-white/20 hover:border-white/40',
                          'transition-all duration-200'
                        )}
                        title="Tải ảnh lên"
                      >
                        <Upload className="w-4 h-4" />
                      </motion.button>

                      {/* Regenerate with AI */}
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleRegenerate(slot)}
                        className={cn(
                          'w-8 h-8 rounded-lg',
                          'bg-black/60 backdrop-blur-sm',
                          'flex items-center justify-center',
                          'text-white/70 hover:text-violet-400',
                          'border border-white/20 hover:border-violet-500/40',
                          'transition-all duration-200'
                        )}
                        title="Tạo lại bằng AI"
                      >
                        <Sparkles className="w-4 h-4" />
                      </motion.button>
                    </div>
                  )}
                </div>

                {/* Footer with toggle */}
                <div className="p-3 flex items-center justify-between border-t border-white/5">
                  <span className={cn(typography.presets.smallMuted, 'text-xs')}>
                    Dùng trong PDF
                  </span>

                  {/* Toggle Switch */}
                  <button
                    onClick={() => handleToggle(slot)}
                    disabled={!image?.url}
                    className={cn(
                      'relative w-10 h-5 rounded-full transition-colors duration-200',
                      isSelected ? 'bg-violet-600' : 'bg-white/10',
                      !image?.url && 'opacity-50 cursor-not-allowed'
                    )}
                  >
                    <motion.div
                      className="absolute top-0.5 w-4 h-4 rounded-full bg-white shadow-md"
                      animate={{ left: isSelected ? '22px' : '2px' }}
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    />
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Info text */}
      <p className={cn(typography.presets.smallMuted, 'text-center')}>
        Ảnh được chọn sẽ xuất hiện trong PDF và Landing Page
      </p>
    </div>
  );
}
