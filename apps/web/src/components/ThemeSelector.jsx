/**
 * ThemeSelector Component
 * Allows users to select PDF export theme
 */

import { motion } from 'framer-motion';
import { FileText, Layout, Crown, Check } from 'lucide-react';
import { cn } from '../lib/ui/tokens';
import { PDF_THEMES } from '../services/pdfService';

const THEME_ICONS = {
  FileText,
  Layout,
  Crown
};

const THEME_COLORS = {
  classic: 'from-blue-500 to-indigo-600',
  modern: 'from-emerald-500 to-teal-600',
  luxury: 'from-amber-500 to-yellow-600'
};

export default function ThemeSelector({ selectedTheme, onThemeChange }) {
  const themes = Object.values(PDF_THEMES);

  return (
    <div className="space-y-3">
      <label className="text-sm font-medium text-gray-300">
        Mẫu PDF
      </label>
      <div className="grid grid-cols-3 gap-3">
        {themes.map((theme) => {
          const Icon = THEME_ICONS[theme.icon];
          const isSelected = selectedTheme === theme.id;

          return (
            <motion.button
              key={theme.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onThemeChange(theme.id)}
              className={cn(
                'relative p-4 rounded-xl',
                'border transition-all duration-200',
                'text-left',
                isSelected
                  ? 'border-violet-500 bg-violet-500/10'
                  : 'border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20'
              )}
            >
              {/* Selected indicator */}
              {isSelected && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute top-2 right-2 w-5 h-5 rounded-full bg-violet-500 flex items-center justify-center"
                >
                  <Check className="w-3 h-3 text-white" />
                </motion.div>
              )}

              {/* Icon */}
              <div className={cn(
                'w-10 h-10 rounded-lg mb-3',
                'flex items-center justify-center',
                'bg-gradient-to-br',
                THEME_COLORS[theme.id]
              )}>
                <Icon className="w-5 h-5 text-white" />
              </div>

              {/* Name */}
              <div className={cn(
                'font-semibold text-sm mb-1',
                isSelected ? 'text-white' : 'text-gray-300'
              )}>
                {theme.name}
              </div>

              {/* Description */}
              <div className="text-xs text-gray-500">
                {theme.description}
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
