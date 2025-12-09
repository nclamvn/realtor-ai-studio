/**
 * Vibecode UI Design Tokens
 * Apple-minimal + Premium Purple-Glass aesthetic
 */

export const colors = {
  // Base colors
  base: {
    black: '#07070c',
    white: '#ffffff',
  },

  // Accent (Primary purple/violet)
  accent: {
    primary: {
      base: '#7c3aed',
      border: '#8b5cf6',
      soft: 'rgba(124, 58, 237, 0.15)',
    },
    secondary: {
      base: '#6366f1',
      border: '#818cf8',
      soft: 'rgba(99, 102, 241, 0.15)',
    },
  },

  // Surface backgrounds
  bg: {
    base: '#07070c',
    surface: {
      primary: 'rgba(17, 17, 24, 0.8)',
      elevated: 'rgba(24, 24, 32, 0.9)',
    },
    glass: 'rgba(255, 255, 255, 0.05)',
    muted: 'rgba(255, 255, 255, 0.08)',
  },

  // Text
  text: {
    primary: '#f9fafb',
    secondary: '#d1d5db',
    muted: '#9ca3af',
    inverse: '#1f2937',
  },

  // Borders
  border: {
    subtle: 'rgba(255, 255, 255, 0.1)',
    base: 'rgba(255, 255, 255, 0.2)',
    strong: 'rgba(255, 255, 255, 0.3)',
  },
};

export const typography = {
  fonts: {
    sans: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    mono: 'ui-monospace, "SF Mono", Consolas, monospace',
  },

  presets: {
    eyebrow: 'text-xs font-medium tracking-[0.16em] uppercase text-[color:var(--vb-text-muted)]',
    h1: 'text-5xl md:text-6xl font-bold tracking-tight leading-[1.1]',
    h2: 'text-3xl md:text-4xl font-bold tracking-tight leading-[1.2]',
    h3: 'text-2xl md:text-3xl font-semibold tracking-tight',
    h4: 'text-xl font-semibold tracking-tight',
    h5: 'text-lg font-semibold',
    label: 'text-sm font-medium',
    body: 'text-base leading-relaxed',
    bodyMuted: 'text-sm text-[color:var(--vb-text-muted)] leading-relaxed',
    smallMuted: 'text-xs text-[color:var(--vb-text-muted)]',
    caption: 'text-xs font-medium',
  },
};

export const layout = {
  page: {
    container: 'px-4 sm:px-6 lg:px-8',
  },

  sectionPadding: 'px-4 sm:px-6 lg:px-8',

  spacing: {
    section: 'space-y-12 md:space-y-16',
    block: 'space-y-6 md:space-y-8',
    stack: 'space-y-4',
  },
};

export const components = {
  card: {
    base: 'rounded-2xl border border-[color:var(--vb-border-subtle)]',
    glass: 'rounded-2xl bg-[color:var(--vb-bg-glass)] backdrop-blur-xl',
    elevated: 'rounded-2xl bg-[color:var(--vb-bg-surface-elevated)] shadow-xl border border-[color:var(--vb-border-subtle)]',
    interactive: 'rounded-2xl bg-[color:var(--vb-bg-surface-primary)] border border-[color:var(--vb-border-subtle)] hover:border-[color:var(--vb-border-base)] transition-all',
  },

  button: {
    base: 'inline-flex items-center justify-center rounded-lg font-medium transition-all focus:outline-none focus:ring-2 focus:ring-offset-2',
    accent: 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white hover:from-violet-700 hover:to-indigo-700 shadow-lg shadow-violet-500/30 focus:ring-violet-500',
    primary: 'bg-[color:var(--vb-accent-primary-base)] text-white hover:bg-[color:var(--vb-accent-primary-border)] focus:ring-[color:var(--vb-accent-primary-base)]',
    secondary: 'bg-[color:var(--vb-bg-surface-elevated)] border border-[color:var(--vb-border-subtle)] text-[color:var(--vb-text-primary)] hover:bg-[color:var(--vb-bg-muted)]',
    ghost: 'text-[color:var(--vb-text-secondary)] hover:bg-[color:var(--vb-bg-muted)]',
    outline: 'border-2 border-[color:var(--vb-accent-primary-border)] text-[color:var(--vb-accent-primary-base)] hover:bg-[color:var(--vb-accent-primary-soft)]',
  },

  tag: {
    base: 'inline-flex items-center px-3 py-1 rounded-full text-xs font-medium',
    violet: 'bg-[color:var(--vb-accent-primary-soft)] text-[color:var(--vb-accent-primary-base)] border border-[color:var(--vb-accent-primary-border)]',
    muted: 'bg-[color:var(--vb-bg-muted)] text-[color:var(--vb-text-muted)]',
  },

  input: {
    base: 'w-full bg-[color:var(--vb-bg-surface-primary)] border border-[color:var(--vb-border-subtle)] rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[color:var(--vb-accent-primary-base)] focus:border-[color:var(--vb-accent-primary-border)] placeholder:text-[color:var(--vb-text-muted)] transition-all',
    textarea: 'w-full bg-[color:var(--vb-bg-surface-primary)] border border-[color:var(--vb-border-subtle)] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[color:var(--vb-accent-primary-base)] focus:border-[color:var(--vb-accent-primary-border)] placeholder:text-[color:var(--vb-text-muted)] min-h-[96px] transition-all',
  },
};

export const gradients = {
  brand: {
    primary: 'bg-gradient-to-r from-violet-600 to-indigo-600',
    soft: 'bg-[radial-gradient(circle_at_top,_rgba(124,58,237,0.12),_transparent_60%)]',
    overlay: 'bg-gradient-to-b from-violet-500/20 to-transparent',
  },

  text: {
    brand: 'bg-gradient-to-r from-violet-400 via-purple-400 to-indigo-400',
  },

  surface: {
    glass: 'bg-gradient-to-br from-white/10 to-white/5',
  },
};

export const motionVariants = {
  fadeUp: {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
    },
  },

  staggerContainer: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  },

  staggerItem: {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] }
    },
  },

  hover: {
    scale: { scale: 1.02, transition: { duration: 0.2 } },
    scaleSmall: { scale: 1.01, y: -2, transition: { duration: 0.2 } },
    lift: { y: -4, transition: { duration: 0.2 } },
  },
};

// Helper function to combine classes
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}
