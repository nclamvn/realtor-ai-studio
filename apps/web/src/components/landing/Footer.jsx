import { Link } from 'react-router-dom';
import { Building2 } from 'lucide-react';
import { cn } from '../../lib/ui/tokens';

export default function Footer() {
  return (
    <footer className="relative z-10 py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className={cn(
              'w-8 h-8 rounded-lg',
              'bg-gradient-to-br from-violet-600 to-indigo-600',
              'flex items-center justify-center'
            )}>
              <Building2 className="w-4 h-4 text-white" />
            </div>
            <span className="font-semibold text-sm">RealEstate Studio</span>
          </div>

          {/* Copyright */}
          <p className="text-gray-500 text-sm">
            Powered by OpenAI GPT-4 Turbo • Phase 3A
          </p>

          {/* Links */}
          <div className="flex items-center gap-6">
            <Link to="/workspace" className="text-sm text-gray-400 hover:text-white transition-colors">
              Workspace
            </Link>
            <a
              href="#features"
              className="text-sm text-gray-400 hover:text-white transition-colors"
            >
              Tính năng
            </a>
            <a
              href="#how-it-works"
              className="text-sm text-gray-400 hover:text-white transition-colors"
            >
              Hướng dẫn
            </a>
          </div>
        </div>

        {/* Bottom text */}
        <div className="mt-8 pt-8 border-t border-white/5 text-center">
          <p className="text-xs text-gray-600">
            © 2024 RealEstate Auto-Profile Studio. Công cụ AI dành cho môi giới bất động sản chuyên nghiệp.
          </p>
        </div>
      </div>
    </footer>
  );
}
