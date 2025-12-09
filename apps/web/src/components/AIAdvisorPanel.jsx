/**
 * AI Advisor Panel Component
 * Phase 5 - Real Estate AI Advisor with 4 specialized modules
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Brain,
  DollarSign,
  Users,
  Target,
  PenTool,
  Loader2,
  RefreshCw,
  Copy,
  Check,
  ChevronDown,
  ChevronUp,
  Sparkles,
  TrendingUp,
  MessageSquare,
  Hash,
  Camera,
  Home
} from 'lucide-react';
import { typography, components, cn } from '../lib/ui/tokens';
import { generateFullAdvisorReport } from '../services/advisorService';

// Sub-tabs for advisor modules
const advisorTabs = [
  { id: 'pricing', label: 'Định giá', Icon: DollarSign },
  { id: 'buyer', label: 'Khách hàng', Icon: Users },
  { id: 'strategy', label: 'Chiến lược', Icon: Target },
  { id: 'marketing', label: 'Marketing', Icon: PenTool },
];

export default function AIAdvisorPanel({ propertyData }) {
  const [advisorReport, setAdvisorReport] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('pricing');
  const [copiedField, setCopiedField] = useState(null);
  const [expandedSections, setExpandedSections] = useState({});

  // Generate full advisor report
  const handleGenerateReport = async () => {
    if (!propertyData) return;

    setIsLoading(true);
    setError(null);

    try {
      const report = await generateFullAdvisorReport(propertyData);
      setAdvisorReport(report);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  // Copy to clipboard
  const handleCopy = (text, fieldName) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2000);
  };

  // Toggle section expansion
  const toggleSection = (sectionId) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionId]: !prev[sectionId]
    }));
  };

  // Copy button component
  const CopyButton = ({ text, fieldName }) => (
    <button
      onClick={() => handleCopy(text, fieldName)}
      className={cn(
        'p-1.5 rounded-md transition-all',
        'hover:bg-white/10',
        copiedField === fieldName ? 'text-emerald-400' : 'text-gray-400 hover:text-white'
      )}
      title="Copy"
    >
      {copiedField === fieldName ? (
        <Check className="w-3.5 h-3.5" />
      ) : (
        <Copy className="w-3.5 h-3.5" />
      )}
    </button>
  );

  // Collapsible section
  const CollapsibleSection = ({ id, title, icon: Icon, children }) => {
    const isExpanded = expandedSections[id] !== false; // Default expanded
    return (
      <div className="border border-white/10 rounded-xl overflow-hidden">
        <button
          onClick={() => toggleSection(id)}
          className={cn(
            'w-full px-4 py-3 flex items-center justify-between',
            'bg-white/5 hover:bg-white/10 transition-colors'
          )}
        >
          <div className="flex items-center gap-2">
            {Icon && <Icon className="w-4 h-4 text-violet-400" />}
            <span className="font-medium text-white text-sm">{title}</span>
          </div>
          {isExpanded ? (
            <ChevronUp className="w-4 h-4 text-gray-400" />
          ) : (
            <ChevronDown className="w-4 h-4 text-gray-400" />
          )}
        </button>
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <div className="p-4 space-y-3">
                {children}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  // Empty state - prompt to generate
  if (!advisorReport && !isLoading) {
    return (
      <div className="space-y-6">
        <div className="text-center py-8">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-violet-500/20 to-indigo-500/20 flex items-center justify-center mb-4">
            <Brain className="w-8 h-8 text-violet-400" />
          </div>
          <h3 className={cn(typography.presets.h5, 'mb-2')}>AI Real Estate Advisor</h3>
          <p className={cn(typography.presets.bodyMuted, 'text-sm max-w-sm mx-auto mb-6')}>
            Phân tích chuyên sâu với 4 module: Định giá, Khách hàng, Chiến lược và Marketing.
          </p>
          <button
            onClick={handleGenerateReport}
            disabled={!propertyData}
            className={cn(
              components.button.accent,
              'px-6 py-3 flex items-center gap-2 mx-auto'
            )}
          >
            <Sparkles className="w-4 h-4" />
            <span>Tạo báo cáo AI Advisor</span>
          </button>
          {!propertyData && (
            <p className="text-xs text-gray-500 mt-3">
              Vui lòng tạo hồ sơ BĐS trước
            </p>
          )}
        </div>

        {/* Error message */}
        {error && (
          <div className={cn(
            'p-3 rounded-lg',
            'bg-red-500/10 border border-red-500/30',
            'text-red-300 text-sm'
          )}>
            {error}
          </div>
        )}
      </div>
    );
  }

  // Loading state
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <div className="relative">
          <div className="w-14 h-14 border-4 border-violet-500/30 border-t-violet-500 rounded-full animate-spin" />
        </div>
        <p className={cn(typography.presets.label, 'mt-6')}>
          Đang phân tích với AI...
        </p>
        <p className={cn(typography.presets.smallMuted, 'mt-2')}>
          Có thể mất 15-30 giây
        </p>
      </div>
    );
  }

  // Main content with report
  return (
    <div className="space-y-4">
      {/* Header with regenerate button */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Brain className="w-5 h-5 text-violet-400" />
          <h3 className={typography.presets.h5}>AI Advisor Report</h3>
        </div>
        <button
          onClick={handleGenerateReport}
          disabled={isLoading}
          className={cn(
            components.button.ghost,
            'text-xs px-3 py-1.5 flex items-center gap-1.5'
          )}
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Tạo lại</span>
        </button>
      </div>

      {/* Sub-tabs */}
      <div className="flex gap-1.5 p-1 bg-white/5 rounded-lg">
        {advisorTabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              'flex-1 px-3 py-2 rounded-md text-xs font-medium transition-all',
              'flex items-center justify-center gap-1.5',
              activeTab === tab.id
                ? 'bg-violet-600 text-white'
                : 'text-gray-400 hover:text-white hover:bg-white/10'
            )}
          >
            <tab.Icon className="w-3.5 h-3.5" />
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Tab content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
          className="space-y-4 max-h-[450px] overflow-y-auto pr-1"
        >
          {/* PRICING TAB */}
          {activeTab === 'pricing' && advisorReport?.pricing && (
            <>
              {/* Price Range Card */}
              <div className={cn(
                'p-4 rounded-xl',
                'bg-gradient-to-br from-emerald-500/15 to-teal-500/15',
                'border border-emerald-500/30'
              )}>
                <div className="flex items-center gap-2 mb-3">
                  <TrendingUp className="w-4 h-4 text-emerald-400" />
                  <span className="text-sm font-semibold text-emerald-400">Dải giá đề xuất</span>
                </div>
                <div className="text-2xl font-bold text-white">
                  {advisorReport.pricing.suggestedPriceRange.min} - {advisorReport.pricing.suggestedPriceRange.max}
                </div>
                <div className="text-sm text-gray-400 mt-1">
                  Biên độ đàm phán: {advisorReport.pricing.negotiationMargin}
                </div>
              </div>

              <CollapsibleSection id="market-comparison" title="So sánh thị trường" icon={TrendingUp}>
                <p className="text-sm text-gray-300">{advisorReport.pricing.marketComparison}</p>
              </CollapsibleSection>

              <CollapsibleSection id="pricing-strategy" title="Chiến lược định giá" icon={Target}>
                <p className="text-sm text-gray-300">{advisorReport.pricing.pricingStrategy}</p>
              </CollapsibleSection>

              <CollapsibleSection id="risks" title="Rủi ro cần lưu ý">
                <div className="space-y-2">
                  <div className="p-2 bg-red-500/10 rounded-lg">
                    <p className="text-xs font-medium text-red-400 mb-1">Nếu đặt giá quá cao:</p>
                    <p className="text-xs text-gray-400">{advisorReport.pricing.risks.tooHigh}</p>
                  </div>
                  <div className="p-2 bg-yellow-500/10 rounded-lg">
                    <p className="text-xs font-medium text-yellow-400 mb-1">Nếu đặt giá quá thấp:</p>
                    <p className="text-xs text-gray-400">{advisorReport.pricing.risks.tooLow}</p>
                  </div>
                </div>
              </CollapsibleSection>

              <div className={cn(
                'p-3 rounded-lg',
                'bg-violet-500/10 border border-violet-500/20'
              )}>
                <p className="text-xs font-medium text-violet-400 mb-1">Khuyến nghị:</p>
                <p className="text-sm text-gray-300">{advisorReport.pricing.recommendation}</p>
              </div>
            </>
          )}

          {/* BUYER TAB */}
          {activeTab === 'buyer' && advisorReport?.buyerPersona && (
            <>
              {/* Primary Buyer Card */}
              <div className={cn(
                'p-4 rounded-xl',
                'bg-gradient-to-br from-blue-500/15 to-indigo-500/15',
                'border border-blue-500/30'
              )}>
                <div className="flex items-center gap-2 mb-3">
                  <Users className="w-4 h-4 text-blue-400" />
                  <span className="text-sm font-semibold text-blue-400">Khách hàng chính</span>
                </div>
                <div className="text-lg font-bold text-white mb-2">
                  {advisorReport.buyerPersona.primaryBuyer.type}
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-gray-500">Độ tuổi:</span>
                    <span className="text-gray-300 ml-1">{advisorReport.buyerPersona.primaryBuyer.ageRange}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Thu nhập:</span>
                    <span className="text-gray-300 ml-1">{advisorReport.buyerPersona.primaryBuyer.income}</span>
                  </div>
                </div>
              </div>

              <CollapsibleSection id="motivation" title="Động lực mua" icon={Target}>
                <p className="text-sm text-gray-300">{advisorReport.buyerPersona.primaryBuyer.motivation}</p>
              </CollapsibleSection>

              <CollapsibleSection id="concerns" title="Lo ngại của khách">
                <ul className="space-y-1.5">
                  {advisorReport.buyerPersona.primaryBuyer.concerns.map((concern, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                      <span className="text-red-400 mt-0.5">•</span>
                      {concern}
                    </li>
                  ))}
                </ul>
              </CollapsibleSection>

              <CollapsibleSection id="triggers" title="Trigger quyết định mua">
                <ul className="space-y-1.5">
                  {advisorReport.buyerPersona.primaryBuyer.triggers.map((trigger, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                      <span className="text-emerald-400 mt-0.5">✓</span>
                      {trigger}
                    </li>
                  ))}
                </ul>
              </CollapsibleSection>

              <CollapsibleSection id="secondary-buyers" title="Nhóm khách phụ">
                <div className="space-y-2">
                  {advisorReport.buyerPersona.secondaryBuyers.map((buyer, i) => (
                    <div key={i} className="p-2 bg-white/5 rounded-lg">
                      <p className="text-xs font-medium text-white">{buyer.type}</p>
                      <p className="text-xs text-gray-400">{buyer.reason}</p>
                    </div>
                  ))}
                </div>
              </CollapsibleSection>

              <div className={cn(
                'p-3 rounded-lg',
                'bg-violet-500/10 border border-violet-500/20'
              )}>
                <p className="text-xs font-medium text-violet-400 mb-1">Chiến lược tiếp cận:</p>
                <p className="text-sm text-gray-300">{advisorReport.buyerPersona.approachStrategy}</p>
              </div>
            </>
          )}

          {/* STRATEGY TAB */}
          {activeTab === 'strategy' && advisorReport?.strategy && (
            <>
              {/* Top USPs */}
              <CollapsibleSection id="usps" title="Top 5 USP mạnh nhất" icon={Sparkles}>
                <ul className="space-y-2">
                  {advisorReport.strategy.topUSPs.map((usp, i) => (
                    <li key={i} className={cn(
                      'p-2 rounded-lg flex items-start gap-2',
                      'bg-gradient-to-r from-violet-500/10 to-transparent',
                      'border-l-2 border-violet-500'
                    )}>
                      <span className="text-violet-400 font-bold text-xs">{i + 1}</span>
                      <span className="text-sm text-gray-300">{usp}</span>
                      <CopyButton text={usp} fieldName={`usp-${i}`} />
                    </li>
                  ))}
                </ul>
              </CollapsibleSection>

              {/* Suggested Title */}
              <div className={cn(
                'p-3 rounded-lg',
                'bg-amber-500/10 border border-amber-500/20'
              )}>
                <div className="flex items-center justify-between mb-1">
                  <p className="text-xs font-medium text-amber-400">Tiêu đề đề xuất:</p>
                  <CopyButton text={advisorReport.strategy.suggestedTitle} fieldName="title" />
                </div>
                <p className="text-sm text-white font-medium">{advisorReport.strategy.suggestedTitle}</p>
              </div>

              <CollapsibleSection id="seo-keywords" title="Từ khóa SEO" icon={Hash}>
                <div className="flex flex-wrap gap-2">
                  {advisorReport.strategy.seoKeywords.map((keyword, i) => (
                    <span key={i} className="px-2 py-1 bg-white/10 rounded-md text-xs text-gray-300">
                      {keyword}
                    </span>
                  ))}
                </div>
              </CollapsibleSection>

              <CollapsibleSection id="photo-suggestions" title="Góc chụp ảnh gợi ý" icon={Camera}>
                <ul className="space-y-1.5">
                  {advisorReport.strategy.photoSuggestions.map((suggestion, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                      <Camera className="w-3.5 h-3.5 text-violet-400 mt-0.5" />
                      {suggestion}
                    </li>
                  ))}
                </ul>
              </CollapsibleSection>

              <CollapsibleSection id="staging-tips" title="Gợi ý staging/decor" icon={Home}>
                <ul className="space-y-1.5">
                  {advisorReport.strategy.stagingTips.map((tip, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                      <span className="text-emerald-400 mt-0.5">✓</span>
                      {tip}
                    </li>
                  ))}
                </ul>
              </CollapsibleSection>

              {/* Opening Message */}
              <div className={cn(
                'p-3 rounded-lg',
                'bg-violet-500/10 border border-violet-500/20'
              )}>
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-1.5">
                    <MessageSquare className="w-3.5 h-3.5 text-violet-400" />
                    <p className="text-xs font-medium text-violet-400">Câu nhắn tin mở đầu:</p>
                  </div>
                  <CopyButton text={advisorReport.strategy.openingMessage} fieldName="opening" />
                </div>
                <p className="text-sm text-gray-300 italic">"{advisorReport.strategy.openingMessage}"</p>
              </div>
            </>
          )}

          {/* MARKETING TAB */}
          {activeTab === 'marketing' && advisorReport?.marketing && (
            <>
              {/* Facebook Ads */}
              <CollapsibleSection id="facebook-ad" title="Bài đăng Facebook Ads" icon={PenTool}>
                <div className="relative">
                  <div className="absolute top-0 right-0">
                    <CopyButton text={advisorReport.marketing.facebookAd} fieldName="facebook" />
                  </div>
                  <p className="text-sm text-gray-300 whitespace-pre-line pr-8">
                    {advisorReport.marketing.facebookAd}
                  </p>
                </div>
              </CollapsibleSection>

              {/* Zalo Post */}
              <CollapsibleSection id="zalo-post" title="Bài đăng Zalo">
                <div className="relative">
                  <div className="absolute top-0 right-0">
                    <CopyButton text={advisorReport.marketing.zaloPost} fieldName="zalo" />
                  </div>
                  <p className="text-sm text-gray-300 whitespace-pre-line pr-8">
                    {advisorReport.marketing.zaloPost}
                  </p>
                </div>
              </CollapsibleSection>

              {/* Group Post */}
              <CollapsibleSection id="group-post" title="Bài đăng Group BĐS">
                <div className="relative">
                  <div className="absolute top-0 right-0">
                    <CopyButton text={advisorReport.marketing.groupPost} fieldName="group" />
                  </div>
                  <p className="text-sm text-gray-300 whitespace-pre-line pr-8">
                    {advisorReport.marketing.groupPost}
                  </p>
                </div>
              </CollapsibleSection>

              {/* Short Captions */}
              <CollapsibleSection id="captions" title="Caption ngắn">
                <div className="space-y-2">
                  {advisorReport.marketing.shortCaptions.map((caption, i) => (
                    <div key={i} className="flex items-start justify-between p-2 bg-white/5 rounded-lg">
                      <p className="text-sm text-gray-300 italic pr-2">"{caption}"</p>
                      <CopyButton text={caption} fieldName={`caption-${i}`} />
                    </div>
                  ))}
                </div>
              </CollapsibleSection>

              {/* Hashtags */}
              <CollapsibleSection id="hashtags" title="Hashtags" icon={Hash}>
                <div className="flex flex-wrap gap-2">
                  {advisorReport.marketing.hashtags.map((tag, i) => (
                    <span
                      key={i}
                      onClick={() => handleCopy(tag, `tag-${i}`)}
                      className={cn(
                        'px-2 py-1 rounded-md text-xs cursor-pointer transition-colors',
                        'bg-blue-500/20 text-blue-400 hover:bg-blue-500/30'
                      )}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <button
                  onClick={() => handleCopy(advisorReport.marketing.hashtags.join(' '), 'all-tags')}
                  className="mt-2 text-xs text-violet-400 hover:text-violet-300"
                >
                  Copy tất cả hashtags
                </button>
              </CollapsibleSection>

              {/* Luxury Description */}
              <CollapsibleSection id="luxury-desc" title="Mô tả phong cách Luxury">
                <div className="relative">
                  <div className="absolute top-0 right-0">
                    <CopyButton text={advisorReport.marketing.luxuryDescription} fieldName="luxury" />
                  </div>
                  <p className="text-sm text-gray-300 whitespace-pre-line pr-8 italic">
                    {advisorReport.marketing.luxuryDescription}
                  </p>
                </div>
              </CollapsibleSection>
            </>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Info */}
      <div className={cn(
        'p-3 rounded-lg',
        'bg-white/5 border border-white/10',
        'text-xs text-gray-500 text-center'
      )}>
        Báo cáo được tạo lúc: {new Date(advisorReport?.generatedAt).toLocaleString('vi-VN')}
      </div>
    </div>
  );
}
