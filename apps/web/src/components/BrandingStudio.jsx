import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Palette, X } from 'lucide-react';
import { typography, components, cn } from '../lib/ui/tokens';

const STORAGE_KEY = 'realtor-branding-config';

const DEFAULT_BRANDING = {
  agentName: '',
  agentPhone: '',
  agentEmail: '',
  agentTitle: '',
  brandName: '',
  tagline: '',
  primaryColor: '#7c3aed',
  accentColor: '#6366f1',
  textColor: '#1f2937',
  backgroundColor: '#ffffff',
};

// Load saved branding from localStorage
function loadSavedBranding() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (e) {
    console.warn('Failed to load saved branding:', e);
  }
  return null;
}

// Save branding to localStorage
function saveBrandingToStorage(branding) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(branding));
  } catch (e) {
    console.warn('Failed to save branding:', e);
  }
}

// Validation helpers
function validatePhone(phone) {
  if (!phone) return false;
  // Vietnamese phone format
  const phoneRegex = /^(0|\+84)[0-9]{9,10}$/;
  return phoneRegex.test(phone.replace(/\s/g, ''));
}

function validateEmail(email) {
  if (!email) return true; // Email is optional
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export default function BrandingStudio({ onSave, initialBranding = null }) {
  const [isOpen, setIsOpen] = useState(false);
  const [branding, setBranding] = useState(() => {
    // Priority: initialBranding > localStorage > default
    return initialBranding || loadSavedBranding() || DEFAULT_BRANDING;
  });
  const [errors, setErrors] = useState({});

  // Auto-load saved branding on mount
  useEffect(() => {
    const saved = loadSavedBranding();
    if (saved && !initialBranding) {
      setBranding(saved);
      // Auto-notify parent if branding was saved previously
      if (saved.agentName && saved.agentPhone && saved.brandName) {
        onSave(saved);
      }
    }
  }, []);

  const handleChange = (field, value) => {
    setBranding(prev => ({ ...prev, [field]: value }));
    // Clear error when user types
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: null }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!branding.agentName?.trim()) {
      newErrors.agentName = 'Vui lòng nhập tên người môi giới';
    }

    if (!branding.agentPhone?.trim()) {
      newErrors.agentPhone = 'Vui lòng nhập số điện thoại';
    } else if (!validatePhone(branding.agentPhone)) {
      newErrors.agentPhone = 'Số điện thoại không hợp lệ (VD: 0912345678)';
    }

    if (branding.agentEmail && !validateEmail(branding.agentEmail)) {
      newErrors.agentEmail = 'Email không hợp lệ';
    }

    if (!branding.brandName?.trim()) {
      newErrors.brandName = 'Vui lòng nhập tên thương hiệu';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;

    // Save to localStorage for persistence
    saveBrandingToStorage(branding);
    onSave(branding);
    setIsOpen(false);
  };

  const handleReset = () => {
    setBranding(DEFAULT_BRANDING);
    setErrors({});
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <>
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={cn(
          components.button.outline,
          'px-4 py-2',
          'flex items-center gap-2',
          'text-xs md:text-sm'
        )}
      >
        <Palette className="w-4 h-4 md:w-5 md:h-5" />
        Cài đặt thương hiệu
      </button>

      {/* Modal Overlay - rendered via Portal to escape stacking context */}
      {isOpen && createPortal(
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[9999] flex items-start justify-center overflow-y-auto"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="bg-[#0f0f14] text-white rounded-2xl shadow-2xl max-w-3xl w-full m-4 sm:my-8 border border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-violet-600/20 to-indigo-600/20 border-b border-white/10 px-6 py-4 rounded-t-2xl">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold">Branding Studio</h2>
                  <p className="text-violet-100 text-sm">Cấu hình thương hiệu cho PDF export</p>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-white hover:bg-white/20 rounded-lg p-2 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* Form Content */}
            <div className="p-6 space-y-6">
              {/* Agent Information */}
              <section>
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <span className="w-8 h-8 bg-violet-500/20 text-violet-400 rounded-lg flex items-center justify-center text-sm font-bold">1</span>
                  Thông tin người môi giới
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Tên người môi giới <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      value={branding.agentName}
                      onChange={(e) => handleChange('agentName', e.target.value)}
                      placeholder="Nguyễn Văn A"
                      className={cn(
                        "w-full px-4 py-2 bg-white/5 text-white border rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none placeholder:text-gray-500",
                        errors.agentName ? "border-red-500" : "border-white/10"
                      )}
                    />
                    {errors.agentName && (
                      <p className="mt-1 text-xs text-red-400">{errors.agentName}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Số điện thoại <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="tel"
                      value={branding.agentPhone}
                      onChange={(e) => handleChange('agentPhone', e.target.value)}
                      placeholder="0912345678"
                      className={cn(
                        "w-full px-4 py-2 bg-white/5 text-white border rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none placeholder:text-gray-500",
                        errors.agentPhone ? "border-red-500" : "border-white/10"
                      )}
                    />
                    {errors.agentPhone && (
                      <p className="mt-1 text-xs text-red-400">{errors.agentPhone}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      value={branding.agentEmail}
                      onChange={(e) => handleChange('agentEmail', e.target.value)}
                      placeholder="agent@example.com"
                      className={cn(
                        "w-full px-4 py-2 bg-white/5 text-white border rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none placeholder:text-gray-500",
                        errors.agentEmail ? "border-red-500" : "border-white/10"
                      )}
                    />
                    {errors.agentEmail && (
                      <p className="mt-1 text-xs text-red-400">{errors.agentEmail}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Chức danh
                    </label>
                    <input
                      type="text"
                      value={branding.agentTitle}
                      onChange={(e) => handleChange('agentTitle', e.target.value)}
                      placeholder="Chuyên gia BĐS khu Nam"
                      className="w-full px-4 py-2 bg-white/5 text-white border border-white/10 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none placeholder:text-gray-500"
                    />
                  </div>
                </div>
              </section>

              {/* Brand Information */}
              <section>
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <span className="w-8 h-8 bg-indigo-500/20 text-indigo-400 rounded-lg flex items-center justify-center text-sm font-bold">2</span>
                  Thông tin thương hiệu
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Tên thương hiệu <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      value={branding.brandName}
                      onChange={(e) => handleChange('brandName', e.target.value)}
                      placeholder="ABC Real Estate"
                      className={cn(
                        "w-full px-4 py-2 bg-white/5 text-white border rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none placeholder:text-gray-500",
                        errors.brandName ? "border-red-500" : "border-white/10"
                      )}
                    />
                    {errors.brandName && (
                      <p className="mt-1 text-xs text-red-400">{errors.brandName}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Tagline / Slogan
                    </label>
                    <input
                      type="text"
                      value={branding.tagline}
                      onChange={(e) => handleChange('tagline', e.target.value)}
                      placeholder="Uy tín - Chuyên nghiệp"
                      className="w-full px-4 py-2 bg-white/5 text-white border border-white/10 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none placeholder:text-gray-500"
                    />
                  </div>
                </div>
              </section>

              {/* Color Scheme */}
              <section>
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <span className="w-8 h-8 bg-pink-500/20 text-pink-400 rounded-lg flex items-center justify-center text-sm font-bold">3</span>
                  Màu sắc thương hiệu
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Màu chính (Primary)
                    </label>
                    <div className="flex items-center gap-3">
                      <input
                        type="color"
                        value={branding.primaryColor}
                        onChange={(e) => handleChange('primaryColor', e.target.value)}
                        className="w-12 h-12 rounded-lg border border-white/10 cursor-pointer bg-transparent"
                      />
                      <input
                        type="text"
                        value={branding.primaryColor}
                        onChange={(e) => handleChange('primaryColor', e.target.value)}
                        className="flex-1 px-4 py-2 bg-white/5 text-white border border-white/10 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none font-mono text-sm placeholder:text-gray-500"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Màu phụ (Accent)
                    </label>
                    <div className="flex items-center gap-3">
                      <input
                        type="color"
                        value={branding.accentColor}
                        onChange={(e) => handleChange('accentColor', e.target.value)}
                        className="w-12 h-12 rounded-lg border border-white/10 cursor-pointer bg-transparent"
                      />
                      <input
                        type="text"
                        value={branding.accentColor}
                        onChange={(e) => handleChange('accentColor', e.target.value)}
                        className="flex-1 px-4 py-2 bg-white/5 text-white border border-white/10 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none font-mono text-sm placeholder:text-gray-500"
                      />
                    </div>
                  </div>
                </div>

                {/* Color Preview */}
                <div className="mt-4 p-4 rounded-lg border border-white/10 bg-white/5">
                  <p className="text-sm font-medium text-gray-300 mb-3">Preview màu:</p>
                  <div className="flex gap-3">
                    <div
                      className="flex-1 h-16 rounded-lg shadow-md"
                      style={{ background: `linear-gradient(135deg, ${branding.primaryColor}, ${branding.accentColor})` }}
                    ></div>
                    <div className="flex-1 flex gap-2">
                      <div
                        className="flex-1 h-16 rounded-lg shadow-md"
                        style={{ backgroundColor: branding.primaryColor }}
                      ></div>
                      <div
                        className="flex-1 h-16 rounded-lg shadow-md"
                        style={{ backgroundColor: branding.accentColor }}
                      ></div>
                    </div>
                  </div>
                </div>
              </section>
            </div>

            {/* Footer Actions */}
            <div className="bg-black/30 px-6 py-4 rounded-b-2xl border-t border-white/10 flex items-center justify-between">
              <button
                onClick={handleReset}
                className="px-4 py-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors font-medium"
              >
                Reset mặc định
              </button>
              <div className="flex gap-3">
                <button
                  onClick={() => setIsOpen(false)}
                  className="px-6 py-2 bg-white/10 text-gray-300 rounded-lg hover:bg-white/20 transition-colors font-medium"
                >
                  Hủy
                </button>
                <button
                  onClick={handleSave}
                  className="px-6 py-2 bg-gradient-to-r from-violet-600 to-indigo-600 text-white rounded-lg hover:from-violet-500 hover:to-indigo-500 transition-colors font-medium shadow-lg hover:shadow-violet-500/25"
                >
                  Lưu cấu hình
                </button>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
