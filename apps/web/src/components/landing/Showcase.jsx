import { motion } from 'framer-motion';
import { cn } from '../../lib/ui/tokens';

const showcaseItems = [
  {
    id: 'profile',
    title: 'Hồ sơ mô tả AI',
    description: 'Mô tả chi tiết, USP, phân tích khách hàng mục tiêu',
    color: 'violet',
  },
  {
    id: 'pdf',
    title: 'PDF Thương hiệu',
    description: 'Xuất PDF 2 trang với logo và màu sắc riêng',
    color: 'indigo',
  },
  {
    id: 'images',
    title: 'Ảnh AI Minh họa',
    description: 'Tạo ảnh AI cho nội thất, ngoại thất, không gian',
    color: 'amber',
  },
];

export default function Showcase() {
  return (
    <section className="relative z-10 py-10 md:py-14">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-xl md:text-3xl font-bold text-white mb-4 landing-headline">
            XEM TRƯỚC SẢN PHẨM
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Mỗi listing trở thành một tác phẩm bán hàng chuyên nghiệp
          </p>
        </motion.div>

        {/* Showcase Grid - Clean cards without illustrations */}
        <div className="grid md:grid-cols-3 gap-6">
          {showcaseItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <div className={cn(
                'relative overflow-hidden',
                'rounded-2xl',
                'border border-white/10',
                'bg-gradient-to-b from-white/[0.05] to-transparent',
                'hover:border-white/20',
                'transition-all duration-300',
                'p-6'
              )}>
                {/* Accent line */}
                <div className={cn(
                  'absolute top-0 left-6 right-6 h-0.5',
                  item.color === 'violet' && 'bg-gradient-to-r from-transparent via-violet-500 to-transparent',
                  item.color === 'indigo' && 'bg-gradient-to-r from-transparent via-indigo-500 to-transparent',
                  item.color === 'amber' && 'bg-gradient-to-r from-transparent via-amber-500 to-transparent',
                  'opacity-0 group-hover:opacity-100 transition-opacity'
                )} />

                {/* Content */}
                <h3 className={cn(
                  'text-lg font-semibold text-white mb-2',
                  'group-hover:text-violet-300 transition-colors'
                )}>
                  {item.title}
                </h3>
                <p className="text-sm text-gray-400 mb-4">
                  {item.description}
                </p>

                {/* Feature tags */}
                <div className="flex flex-wrap gap-2">
                  {item.id === 'profile' && (
                    <>
                      <span className="px-2 py-1 text-xs bg-violet-500/10 text-violet-400 rounded-md">Mô tả</span>
                      <span className="px-2 py-1 text-xs bg-violet-500/10 text-violet-400 rounded-md">USP</span>
                      <span className="px-2 py-1 text-xs bg-violet-500/10 text-violet-400 rounded-md">Khách hàng</span>
                    </>
                  )}
                  {item.id === 'pdf' && (
                    <>
                      <span className="px-2 py-1 text-xs bg-indigo-500/10 text-indigo-400 rounded-md">Logo</span>
                      <span className="px-2 py-1 text-xs bg-indigo-500/10 text-indigo-400 rounded-md">Màu sắc</span>
                      <span className="px-2 py-1 text-xs bg-indigo-500/10 text-indigo-400 rounded-md">3 mẫu</span>
                    </>
                  )}
                  {item.id === 'images' && (
                    <>
                      <span className="px-2 py-1 text-xs bg-amber-500/10 text-amber-400 rounded-md">Nội thất</span>
                      <span className="px-2 py-1 text-xs bg-amber-500/10 text-amber-400 rounded-md">Ngoại thất</span>
                      <span className="px-2 py-1 text-xs bg-amber-500/10 text-amber-400 rounded-md">Khu vực</span>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Demo CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-10 flex justify-center"
        >
          <a
            href="/workspace"
            className={cn(
              'group relative',
              'px-10 py-4',
              'rounded-xl',
              'bg-gradient-to-r from-white/[0.08] to-white/[0.03]',
              'border border-white/10',
              'hover:border-violet-500/50',
              'hover:bg-gradient-to-r hover:from-violet-600/20 hover:to-indigo-600/20',
              'transition-all duration-300',
              'flex items-center gap-3'
            )}
          >
            <span className="text-white font-medium">Dùng demo</span>
            <span className="text-gray-400 group-hover:text-violet-400 transition-colors">
              &rarr;
            </span>
            {/* Hover glow */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-violet-600 to-indigo-600 rounded-xl opacity-0 group-hover:opacity-20 blur transition-opacity" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
