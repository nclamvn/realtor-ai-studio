import { Link } from 'react-router-dom';
import { Building2 } from 'lucide-react';
import { components, cn } from '../lib/ui/tokens';
import {
  Hero,
  ValueProps,
  Showcase,
  HowItWorks,
  CTASection,
  Footer,
} from '../components/landing';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#07070c] text-white overflow-hidden">
      {/* Background gradient effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-violet-600/20 rounded-full blur-[128px]" />
        <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-indigo-600/15 rounded-full blur-[96px]" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-purple-600/10 rounded-full blur-[128px]" />
      </div>

      {/* Header */}
      <header className="relative z-50">
        <nav className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className={cn(
                'w-10 h-10 rounded-xl',
                'bg-gradient-to-br from-violet-600 to-indigo-600',
                'flex items-center justify-center',
                'shadow-lg shadow-violet-500/30',
                'group-hover:shadow-xl group-hover:shadow-violet-500/40 transition-shadow'
              )}>
                <Building2 className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="font-bold text-lg tracking-tight">RealEstate</span>
                <span className="text-violet-400 font-medium ml-1">Studio</span>
              </div>
            </Link>

            {/* Nav Links */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">
                Tính năng
              </a>
              <a href="#how-it-works" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">
                Cách hoạt động
              </a>
            </div>

            {/* CTA Button */}
            <Link
              to="/workspace"
              className={cn(
                components.button.base,
                components.button.accent,
                'px-5 py-2.5 text-sm'
              )}
            >
              Vào Workspace
            </Link>
          </div>
        </nav>
      </header>

      {/* Main Sections */}
      <Hero />
      <ValueProps />
      <Showcase />
      <HowItWorks />
      <CTASection />
      <Footer />
    </div>
  );
}
