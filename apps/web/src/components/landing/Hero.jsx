import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap, FileText, Globe } from 'lucide-react';
import { typography, components, gradients, motionVariants, cn } from '../../lib/ui/tokens';

export default function Hero() {
  return (
    <section className="relative z-10 pt-16 md:pt-24 pb-10 md:pb-14">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          variants={motionVariants.staggerContainer}
          initial="hidden"
          animate="visible"
          className="text-center max-w-4xl mx-auto"
        >
          {/* Eyebrow */}
          <motion.div variants={motionVariants.staggerItem} className="mb-6">
            <span className={cn(
              components.tag.base,
              'bg-violet-500/10 text-violet-400 border border-violet-500/30',
              'px-4 py-1.5'
            )}>
              Powered by GPT-4 Turbo
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={motionVariants.staggerItem}
            className={cn(
              'text-3xl sm:text-4xl md:text-5xl',
              'font-bold tracking-tight leading-[1.1]',
              'mb-5',
              'landing-headline'
            )}
          >
            <span className="text-white">HỒ SƠ BẤT ĐỘNG SẢN </span>
            <span className={cn(
              gradients.text.brand,
              'bg-clip-text text-transparent'
            )}>
              HẠNG SANG
            </span>
            <br />
            <span
              className="font-light text-white/90 relative inline-block"
              style={{
                background: 'linear-gradient(90deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.8) 50%, rgba(255,255,255,0.1) 100%)',
                backgroundSize: '200% 100%',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                animation: 'lightSweep 2.5s ease-in-out infinite',
              }}
            >
              ONE CLICK
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={motionVariants.staggerItem}
            className={cn(
              'text-sm md:text-base',
              'text-gray-400',
              'mx-auto mb-8',
              'max-w-2xl',
              'md:whitespace-nowrap'
            )}
          >
            Nhập thông tin một lần, hệ thống tạo trọn bộ mô tả, USP, chiến lược giá và profile PDF chuẩn chuyên gia.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={motionVariants.staggerItem}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              to="/workspace"
              className={cn(
                components.button.base,
                components.button.accent,
                'px-8 py-4 text-base',
                'group'
              )}
            >
              <span>Bắt đầu miễn phí</span>
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href="#how-it-works"
              className={cn(
                components.button.base,
                components.button.secondary,
                'px-8 py-4 text-base'
              )}
            >
              Xem demo
            </a>
          </motion.div>
        </motion.div>

        {/* Hero Visual - Interactive App Demo */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 md:mt-16 relative"
        >
          {/* Glow effect behind */}
          <div className="absolute inset-0 bg-gradient-to-t from-violet-600/20 to-transparent blur-3xl scale-110" />

          {/* Screenshot container */}
          <div className={cn(
            'relative mx-auto max-w-5xl',
            'rounded-2xl md:rounded-3xl',
            'border border-white/10',
            'bg-gradient-to-b from-white/10 to-white/5',
            'backdrop-blur-xl',
            'p-2 md:p-3',
            'shadow-2xl shadow-black/50'
          )}>
            {/* Browser chrome */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <div className="flex-1 flex justify-center">
                <div className="px-4 py-1.5 rounded-lg bg-white/5 text-xs text-gray-500">
                  realestate-studio.app/workspace
                </div>
              </div>
            </div>

            {/* App preview with real content */}
            <div className="p-4 md:p-6 bg-[#07070c] rounded-xl md:rounded-2xl">
              <div className="grid md:grid-cols-2 gap-6">
                {/* Form side */}
                <motion.div
                  className="space-y-4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                >
                  <div className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Thông tin BĐS
                  </div>

                  {/* Address field with typing effect */}
                  <motion.div
                    className="relative"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.8 }}
                  >
                    <div className="text-[10px] text-gray-500 mb-1">Địa chỉ</div>
                    <div className="h-10 bg-white/5 rounded-lg border border-white/10 px-3 flex items-center">
                      <motion.span
                        className="text-sm text-white/90"
                        initial={{ width: 0 }}
                        animate={{ width: 'auto' }}
                        transition={{ delay: 1, duration: 0.8 }}
                      >
                        123 Nguyễn Huệ, Q.1, TP.HCM
                      </motion.span>
                      <motion.span
                        className="w-0.5 h-4 bg-violet-500 ml-1"
                        animate={{ opacity: [1, 0, 1] }}
                        transition={{ repeat: Infinity, duration: 1 }}
                      />
                    </div>
                  </motion.div>

                  {/* Grid fields */}
                  <div className="grid grid-cols-2 gap-3">
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1.2 }}
                    >
                      <div className="text-[10px] text-gray-500 mb-1">Diện tích</div>
                      <div className="h-10 bg-white/5 rounded-lg border border-white/10 px-3 flex items-center text-sm text-white/70">
                        120 m²
                      </div>
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1.3 }}
                    >
                      <div className="text-[10px] text-gray-500 mb-1">Giá</div>
                      <div className="h-10 bg-white/5 rounded-lg border border-white/10 px-3 flex items-center text-sm text-violet-400 font-semibold">
                        8.5 tỷ
                      </div>
                    </motion.div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1.4 }}
                    >
                      <div className="text-[10px] text-gray-500 mb-1">Phòng ngủ</div>
                      <div className="h-10 bg-white/5 rounded-lg border border-white/10 px-3 flex items-center text-sm text-white/70">
                        3 PN
                      </div>
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1.5 }}
                    >
                      <div className="text-[10px] text-gray-500 mb-1">Pháp lý</div>
                      <div className="h-10 bg-white/5 rounded-lg border border-white/10 px-3 flex items-center text-sm text-emerald-400">
                        Sổ hồng
                      </div>
                    </motion.div>
                  </div>

                  {/* Submit button with pulse */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.6 }}
                    className="pt-2"
                  >
                    <motion.div
                      className="h-11 bg-gradient-to-r from-violet-600 to-indigo-600 rounded-lg flex items-center justify-center text-sm font-medium text-white shadow-lg shadow-violet-500/25"
                      animate={{ boxShadow: ['0 10px 25px -5px rgba(139, 92, 246, 0.25)', '0 10px 25px -5px rgba(139, 92, 246, 0.5)', '0 10px 25px -5px rgba(139, 92, 246, 0.25)'] }}
                      transition={{ repeat: Infinity, duration: 2 }}
                    >
                      <Zap className="w-4 h-4 mr-2" />
                      Tạo hồ sơ AI
                    </motion.div>
                  </motion.div>
                </motion.div>

                {/* Result side */}
                <motion.div
                  className="hidden md:block p-4 rounded-xl bg-white/[0.03] border border-white/10"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.8 }}
                >
                  {/* Tabs */}
                  <div className="flex gap-2 mb-4">
                    <div className="px-3 py-1.5 text-xs font-medium bg-violet-500/20 text-violet-400 rounded-full border border-violet-500/30">
                      Tổng quan
                    </div>
                    <div className="px-3 py-1.5 text-xs font-medium bg-white/5 text-gray-500 rounded-full">
                      USP
                    </div>
                    <div className="px-3 py-1.5 text-xs font-medium bg-white/5 text-gray-500 rounded-full">
                      Giá
                    </div>
                  </div>

                  {/* Generated content */}
                  <div className="space-y-3">
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 2 }}
                    >
                      <div className="text-[10px] text-violet-400 font-medium mb-1">MÔ TẢ NGẮN</div>
                      <motion.p
                        className="text-xs text-gray-300 leading-relaxed"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 2.2 }}
                      >
                        Căn hộ cao cấp 120m² tại trung tâm Q.1 với 3 phòng ngủ rộng rãi, view sông Sài Gòn tuyệt đẹp...
                      </motion.p>
                    </motion.div>

                    {/* USP chips */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 2.4 }}
                      className="flex flex-wrap gap-2 pt-2"
                    >
                      {['Vị trí vàng Q.1', 'View sông', 'Pháp lý rõ ràng'].map((usp, i) => (
                        <motion.span
                          key={usp}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 2.5 + i * 0.1 }}
                          className="px-2 py-1 text-[10px] font-medium bg-emerald-500/10 text-emerald-400 rounded border border-emerald-500/20"
                        >
                          ✓ {usp}
                        </motion.span>
                      ))}
                    </motion.div>

                    {/* Price analysis mini */}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 2.8 }}
                      className="mt-3 p-3 rounded-lg bg-gradient-to-br from-violet-500/10 to-indigo-500/10 border border-violet-500/20"
                    >
                      <div className="text-[10px] text-violet-400 font-medium mb-1">CHIẾN LƯỢC GIÁ</div>
                      <div className="text-xs text-white/90">Giá hợp lý. Có thể đàm phán trong khoảng 8.2 - 8.5 tỷ.</div>
                    </motion.div>
                  </div>

                  {/* Export buttons */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 3 }}
                    className="flex gap-2 mt-4 pt-3 border-t border-white/10"
                  >
                    <div className="flex-1 h-8 bg-violet-600/20 rounded-lg flex items-center justify-center gap-1.5 text-[10px] font-medium text-violet-400">
                      <FileText className="w-3 h-3" />
                      Xuất PDF
                    </div>
                    <div className="flex-1 h-8 bg-white/5 rounded-lg flex items-center justify-center gap-1.5 text-[10px] font-medium text-gray-400">
                      <Globe className="w-3 h-3" />
                      Landing
                    </div>
                  </motion.div>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
