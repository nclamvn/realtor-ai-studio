import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, PenLine, Sparkles, Download } from 'lucide-react';
import { typography, components, cn } from '../../lib/ui/tokens';

const steps = [
  {
    step: '01',
    title: 'Nhập thông tin',
    description: 'Điền thông tin BĐS: diện tích, giá, vị trí, ưu nhược điểm...',
    Icon: PenLine,
  },
  {
    step: '02',
    title: 'AI tạo hồ sơ',
    description: 'GPT-4 phân tích và tạo mô tả, USP, chiến lược giá tự động.',
    Icon: Sparkles,
  },
  {
    step: '03',
    title: 'Xuất & Chia sẻ',
    description: 'Download PDF hoặc Landing Page HTML để gửi khách hàng.',
    Icon: Download,
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative z-10 py-10 md:py-14 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className={cn(typography.presets.eyebrow, 'mb-4')}>
            Quy trình
          </p>
          <h2 className={cn('text-2xl md:text-4xl font-bold', 'text-white mb-4 landing-headline')}>
            CHỈ 3 BƯỚC ĐƠN GIẢN
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Từ thông tin thô đến hồ sơ chuyên nghiệp chỉ trong vài phút
          </p>
        </motion.div>

        {/* Steps Grid */}
        <div className="grid md:grid-cols-3 gap-8 md:gap-12">
          {steps.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative"
            >
              {/* Connector line */}
              {index < 2 && (
                <div className="hidden md:block absolute top-8 left-[calc(50%+40px)] w-[calc(100%-80px)] h-px bg-gradient-to-r from-violet-500/50 to-transparent" />
              )}

              <div className="text-center">
                {/* Step number with icon */}
                <div className="relative inline-block mb-6">
                  <div className={cn(
                    'w-16 h-16 rounded-2xl',
                    'bg-gradient-to-br from-violet-600 to-indigo-600',
                    'flex items-center justify-center',
                    'shadow-lg shadow-violet-500/30'
                  )}>
                    <item.Icon className="w-7 h-7 text-white" strokeWidth={1.5} />
                  </div>
                  {/* Step badge */}
                  <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center">
                    <span className="text-xs font-bold text-white">{item.step}</span>
                  </div>
                </div>

                <h3 className={cn(typography.presets.h5, 'text-white mb-3')}>
                  {item.title}
                </h3>
                <p className="text-gray-400 text-sm max-w-xs mx-auto">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats below steps */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-3 gap-8 mt-16 pt-16 border-t border-white/10"
        >
          {[
            { value: '10x', label: 'Nhanh hơn viết tay' },
            { value: '100%', label: 'Tiếng Việt chuẩn' },
            { value: '3', label: 'Định dạng xuất' },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-gray-500">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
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
            <span>Thử ngay miễn phí</span>
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
