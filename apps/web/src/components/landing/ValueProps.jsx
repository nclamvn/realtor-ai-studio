import { motion } from 'framer-motion';
import { Brain, MapPin, FileText, Palette, Shield, Zap, Star } from 'lucide-react';
import { typography, gradients, cn } from '../../lib/ui/tokens';

const features = [
  {
    Icon: Brain,
    title: 'AI mô tả marketing chuẩn cao cấp',
    description: 'GPT-4 Turbo tạo mô tả chuyên nghiệp, USP và phân tích khách hàng mục tiêu.',
  },
  {
    Icon: MapPin,
    title: 'Phân tích vị trí & chiến lược giá',
    description: 'Đánh giá điểm mạnh/yếu vị trí, gợi ý khung giá và chiến lược đàm phán.',
  },
  {
    Icon: FileText,
    title: 'PDF thương hiệu cá nhân 2 trang',
    description: 'Xuất PDF sang trọng với logo, màu sắc và thông tin môi giới của bạn.',
  },
  {
    Icon: Palette,
    title: 'Ảnh minh họa AI sang trọng',
    description: 'Tạo ảnh AI minh họa nội thất, ngoại thất và không gian sống.',
  },
];

export default function ValueProps() {
  return (
    <section id="features" className="relative z-10 py-12 md:py-16 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-violet-600/8 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-amber-500/10 to-yellow-500/10 border border-amber-500/20 mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-xs font-semibold text-amber-400 uppercase tracking-wider">Premium Features</span>
          </motion.div>
          <h2 className={cn(
            'text-2xl md:text-4xl font-bold text-white mb-5',
            'landing-headline'
          )}>
            CÔNG CỤ <span className="bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-400 bg-clip-text text-transparent">ĐẲNG CẤP</span>
            <br />
            CHO MÔI GIỚI CHUYÊN NGHIỆP
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Nâng tầm thương hiệu cá nhân với bộ công cụ AI được thiết kế riêng cho thị trường bất động sản cao cấp Việt Nam.
          </p>
        </motion.div>

        {/* Feature Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group relative"
            >
              {/* Card glow effect on hover */}
              <div className="absolute -inset-0.5 bg-gradient-to-r from-violet-600 to-amber-500 rounded-2xl opacity-0 group-hover:opacity-20 blur transition-opacity duration-500" />

              <div className={cn(
                'relative h-full',
                'p-6 md:p-8',
                'rounded-2xl',
                'bg-gradient-to-b from-white/[0.08] to-white/[0.02]',
                'border border-white/10',
                'group-hover:border-white/20',
                'backdrop-blur-sm',
                'transition-all duration-500'
              )}>
                {/* Feature number */}
                <div className="absolute top-4 right-4 text-5xl font-bold text-white/[0.03] group-hover:text-violet-500/10 transition-colors">
                  0{index + 1}
                </div>

                {/* Icon with luxury styling */}
                <div className={cn(
                  'relative w-14 h-14 rounded-xl mb-6',
                  'bg-gradient-to-br from-violet-600/30 via-violet-500/20 to-indigo-600/30',
                  'border border-violet-400/20',
                  'flex items-center justify-center',
                  'text-violet-300',
                  'shadow-lg shadow-violet-500/10',
                  'group-hover:shadow-xl group-hover:shadow-violet-500/20',
                  'group-hover:scale-110 group-hover:border-violet-400/40',
                  'transition-all duration-500'
                )}>
                  {/* Icon glow */}
                  <div className="absolute inset-0 rounded-xl bg-violet-500/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative">
                    <feature.Icon className="w-6 h-6" strokeWidth={1.5} />
                  </div>
                </div>

                <h3 className={cn(
                  'text-lg font-semibold text-white mb-3',
                  'group-hover:text-violet-100 transition-colors'
                )}>
                  {feature.title}
                </h3>

                <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300 transition-colors">
                  {feature.description}
                </p>

                {/* Bottom accent line */}
                <div className="absolute bottom-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-violet-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="flex flex-wrap justify-center items-center gap-8 mt-16 pt-16 border-t border-white/5"
        >
          <div className="flex items-center gap-3 text-gray-500">
            <Shield className="w-5 h-5 text-emerald-500" />
            <span className="text-sm">Bảo mật SSL</span>
          </div>
          <div className="flex items-center gap-3 text-gray-500">
            <Zap className="w-5 h-5 text-violet-500" />
            <span className="text-sm">Powered by GPT-4</span>
          </div>
          <div className="flex items-center gap-3 text-gray-500">
            <Star className="w-5 h-5 text-amber-500" />
            <span className="text-sm">Thiết kế Premium</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
