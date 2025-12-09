import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, ChevronDown, Plus, FileText, Building2, Trash2 } from 'lucide-react';
import { getRecentProfiles, deleteProperty, formatDate } from '../services/propertyHistory';
import { typography, components, cn } from '../lib/ui/tokens';

export default function RecentProfiles({ onLoad, onNew, currentProfileId }) {
  const [isOpen, setIsOpen] = useState(false);
  const [profiles, setProfiles] = useState([]);
  const dropdownRef = useRef(null);

  // Load profiles on mount and when dropdown opens
  useEffect(() => {
    if (isOpen) {
      setProfiles(getRecentProfiles(10));
    }
  }, [isOpen]);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLoad = (profile) => {
    onLoad(profile);
    setIsOpen(false);
  };

  const handleDelete = (e, id) => {
    e.stopPropagation();
    if (window.confirm('Xóa hồ sơ này?')) {
      deleteProperty(id);
      setProfiles(getRecentProfiles(10));
    }
  };

  const handleNew = () => {
    onNew();
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          components.button.secondary,
          'px-4 py-2 text-sm',
          'flex items-center gap-2',
          isOpen && 'bg-[color:var(--vb-bg-muted)]'
        )}
      >
        <Clock className="w-4 h-4" />
        <span className="hidden sm:inline">Hồ sơ gần đây</span>
        <ChevronDown className={cn('w-4 h-4 transition-transform', isOpen && 'rotate-180')} />
      </button>

      {/* Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className={cn(
              'absolute right-0 top-full mt-2 z-50',
              'w-80 max-h-[400px] overflow-hidden',
              'rounded-xl',
              'bg-[#0f0f14] border border-white/10',
              'shadow-2xl shadow-black/50',
              'backdrop-blur-xl'
            )}
          >
            {/* Header */}
            <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between">
              <span className={cn(typography.presets.label, 'text-white')}>
                Hồ sơ gần đây
              </span>
              <button
                onClick={handleNew}
                className="text-xs text-violet-400 hover:text-violet-300 font-medium flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                Tạo mới
              </button>
            </div>

            {/* Profile List */}
            <div className="max-h-[320px] overflow-y-auto">
              {profiles.length === 0 ? (
                <div className="px-4 py-8 text-center">
                  <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-white/5 flex items-center justify-center">
                    <FileText className="w-6 h-6 text-gray-500" strokeWidth={1.5} />
                  </div>
                  <p className="text-sm text-gray-500">Chưa có hồ sơ nào</p>
                  <p className="text-xs text-gray-600 mt-1">Tạo hồ sơ đầu tiên của bạn</p>
                </div>
              ) : (
                <div className="py-2">
                  {profiles.map((profile) => (
                    <motion.button
                      key={profile.id}
                      onClick={() => handleLoad(profile)}
                      whileHover={{ backgroundColor: 'rgba(255,255,255,0.05)' }}
                      className={cn(
                        'w-full px-4 py-3 text-left',
                        'flex items-start gap-3',
                        'transition-colors',
                        currentProfileId === profile.id && 'bg-violet-500/10'
                      )}
                    >
                      {/* Icon */}
                      <div className={cn(
                        'flex-shrink-0 w-9 h-9 rounded-lg',
                        'bg-gradient-to-br from-violet-500/20 to-indigo-500/20',
                        'flex items-center justify-center',
                        currentProfileId === profile.id && 'from-violet-500/30 to-indigo-500/30'
                      )}>
                        <Building2 className="w-4 h-4 text-violet-400" strokeWidth={1.5} />
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-white truncate">
                            {profile.title}
                          </span>
                          {currentProfileId === profile.id && (
                            <span className="flex-shrink-0 px-1.5 py-0.5 text-[10px] font-medium bg-violet-500/20 text-violet-400 rounded">
                              Đang mở
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className="text-xs text-gray-500">
                            {formatDate(profile.updatedAt)}
                          </span>
                          {profile.propertyData?.price && (
                            <>
                              <span className="text-gray-600">•</span>
                              <span className="text-xs text-violet-400/70">
                                {profile.propertyData.price}
                              </span>
                            </>
                          )}
                        </div>
                      </div>

                      {/* Delete button */}
                      <button
                        onClick={(e) => handleDelete(e, profile.id)}
                        className="flex-shrink-0 p-1.5 rounded-lg text-gray-500 hover:text-red-400 hover:bg-red-500/10 transition-colors"
                        title="Xóa hồ sơ"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </motion.button>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {profiles.length > 0 && (
              <div className="px-4 py-2 border-t border-white/10">
                <p className="text-[10px] text-gray-600 text-center">
                  Lưu tối đa 20 hồ sơ gần nhất
                </p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
