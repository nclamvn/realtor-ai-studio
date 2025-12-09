import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { components, gradients, cn } from '../../lib/ui/tokens';

export default function CTASection() {
  return (
    <section className="relative z-10 py-12 md:py-16 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-violet-600/15 rounded-full blur-[100px]" />
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-indigo-600/10 rounded-full blur-[80px]" />
      </div>

      <div className="max-w-4xl mx-auto px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={cn(
            'text-center',
            'p-10 md:p-16',
            'rounded-3xl',
            'bg-gradient-to-b from-white/[0.08] to-white/[0.02]',
            'border border-white/10',
            'backdrop-blur-xl',
            'relative overflow-hidden'
          )}
        >
          {/* Decorative sparkle */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="absolute top-6 right-6"
          >
            <Sparkles className="w-8 h-8 text-amber-400/50" />
          </motion.div>

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-violet-400 animate-pulse" />
            <span className="text-sm font-medium text-violet-400">Sẵn sàng sử dụng ngay</span>
          </motion.div>

          {/* Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-2xl md:text-4xl font-bold text-white mb-6 landing-headline"
          >
            BIẾN MỖI LISTING THÀNH
            <br />
            <span className={cn(
              gradients.text.brand,
              'bg-clip-text text-transparent'
            )}>
              TÁC PHẨM BÁN HÀNG
            </span>
          </motion.h2>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 text-lg max-w-xl mx-auto mb-10"
          >
            Bắt đầu miễn phí ngay hôm nay. Không cần đăng ký, không giới hạn số lần sử dụng.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              to="/workspace"
              className={cn(
                components.button.base,
                'px-10 py-4 text-lg font-semibold',
                'bg-gradient-to-r from-violet-600 to-indigo-600',
                'hover:from-violet-500 hover:to-indigo-500',
                'shadow-xl shadow-violet-500/30',
                'hover:shadow-2xl hover:shadow-violet-500/40',
                'transition-all duration-300',
                'group'
              )}
            >
              <span>Vào Workspace</span>
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>

          {/* Trust text */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="text-sm text-gray-500 mt-8"
          >
            Miễn phí hoàn toàn • Không yêu cầu thẻ tín dụng
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
