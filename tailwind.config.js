
/** @type {import('tailwindcss').Config} */

const defaultTheme = require('tailwindcss/defaultTheme');
const plugin = require('tailwindcss/plugin');

module.exports = {
  darkMode: 'class',

  content: [
    './public/index.html',
    './index.html',
    './src/**/*.{js,jsx,ts,tsx,html,md,mdx}',
  ],

  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eef2ff',
          100: '#e0e7ff',
          200: '#c7d2fe',
          300: '#a5b4fc',
          400: '#818cf8',
          500: '#6366f1',
          600: '#4f46e5',
          700: '#4338ca',
          800: '#3730a3',
          900: '#312e81',
          950: '#1e1b4b',
        },

        secondary: {
          50: '#f5f3ff',
          100: '#ede9fe',
          200: '#ddd6fe',
          300: '#c4b5fd',
          400: '#a78bfa',
          500: '#8b5cf6',
          600: '#7c3aed',
          700: '#6d28d9',
          800: '#5b21b6',
          900: '#4c1d95',
          950: '#2e1065',
        },

        accent: {
          cyan: '#06b6d4',
          blue: '#3b82f6',
          violet: '#8b5cf6',
          pink: '#ec4899',
          emerald: '#10b981',
          orange: '#f97316',
        },

        surface: {
          light: '#ffffff',
          muted: '#f8fafc',
          subtle: '#f1f5f9',
          dark: '#09090f',
          sidebar: '#0f0f17',
          card: '#14141f',
          elevated: '#1c1c2b',
          hover: '#252538',
        },

        content: {
          primary: '#f8fafc',
          secondary: '#cbd5e1',
          muted: '#94a3b8',
          disabled: '#64748b',
          inverse: '#0f172a',
        },

        border: {
          light: '#e2e8f0',
          dark: '#29293d',
          active: '#6366f1',
        },

        ai: {
          primary: '#8b5cf6',
          secondary: '#6366f1',
          glow: '#a78bfa',
          active: '#06b6d4',
          generating: '#a855f7',
          completed: '#10b981',
        },

        status: {
          success: '#10b981',
          warning: '#f59e0b',
          error: '#ef4444',
          info: '#3b82f6',
          draft: '#94a3b8',
          scheduled: '#6366f1',
          published: '#22c55e',
          processing: '#a855f7',
          archived: '#64748b',
        },

        platform: {
          instagram: '#e1306c',
          facebook: '#1877f2',
          linkedin: '#0a66c2',
          twitter: '#1da1f2',
          x: '#0f1419',
          youtube: '#ff0000',
          threads: '#181818',
          pinterest: '#e60023',
          reddit: '#ff4500',
          whatsapp: '#25d366',
          medium: '#242424',
        },

        analytics: {
          blue: '#60a5fa',
          purple: '#a78bfa',
          cyan: '#22d3ee',
          green: '#34d399',
          orange: '#fb923c',
          pink: '#f472b6',
        },
      },

      fontFamily: {
        sans: ['Inter', ...defaultTheme.fontFamily.sans],
        heading: [
          'Plus Jakarta Sans',
          ...defaultTheme.fontFamily.sans,
        ],
        display: [
          'Space Grotesk',
          ...defaultTheme.fontFamily.sans,
        ],
        editor: [
          'Inter',
          ...defaultTheme.fontFamily.sans,
        ],
        mono: [
          'JetBrains Mono',
          ...defaultTheme.fontFamily.mono,
        ],
      },

      fontSize: {
        '2xs': ['0.625rem', { lineHeight: '1rem' }],
        hero: [
          'clamp(2.5rem, 6vw, 5.5rem)',
          {
            lineHeight: '1.05',
            letterSpacing: '-0.045em',
            fontWeight: '700',
          },
        ],
        'editor-sm': ['0.875rem', { lineHeight: '1.75' }],
        editor: ['1rem', { lineHeight: '1.85' }],
        'editor-lg': ['1.125rem', { lineHeight: '1.85' }],
      },

      letterSpacing: {
        tighter: '-0.045em',
        heading: '-0.035em',
        editorial: '-0.02em',
        label: '0.06em',
      },

      screens: {
        xs: '375px',
        '3xl': '1920px',
        '4xl': '2560px',
      },

      spacing: {
        18: '4.5rem',
        22: '5.5rem',
        30: '7.5rem',
        84: '21rem',
        112: '28rem',
        128: '32rem',
        sidebar: '17rem',
        'sidebar-collapsed': '4.75rem',
        header: '4.5rem',
      },

      maxWidth: {
        dashboard: '1680px',
        workspace: '1440px',
        editor: '850px',
        article: '75ch',
        modal: '640px',
        command: '720px',
      },

      gridTemplateColumns: {
        workspace: '17rem minmax(0, 1fr)',
        'workspace-collapsed': '4.75rem minmax(0, 1fr)',
        editor: 'minmax(0, 1fr) 20rem',
        calendar: 'repeat(7, minmax(0, 1fr))',
        bento: 'repeat(12, minmax(0, 1fr))',
      },

      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
        card: '1.25rem',
        button: '0.75rem',
        input: '0.75rem',
        panel: '1.5rem',
        widget: '1rem',
        modal: '1.5rem',
      },

      boxShadow: {
        soft: '0 4px 20px rgba(0,0,0,0.06)',
        card: '0 8px 30px rgba(0,0,0,0.08)',
        elevated: '0 20px 60px rgba(0,0,0,0.18)',
        dark: '0 12px 40px rgba(0,0,0,0.4)',
        dropdown: '0 12px 32px rgba(0,0,0,0.18)',
        editor: '0 20px 70px rgba(0,0,0,0.12)',
        glow: '0 0 25px rgba(99,102,241,0.35)',
        'glow-ai': '0 0 35px rgba(139,92,246,0.4)',
        'glow-cyan': '0 0 25px rgba(6,182,212,0.3)',
        'glow-success': '0 0 20px rgba(16,185,129,0.25)',
        'inner-soft': 'inset 0 1px 4px rgba(0,0,0,0.08)',
        focus: '0 0 0 4px rgba(99,102,241,0.15)',
      },

      backgroundImage: {
        'gradient-primary':
          'linear-gradient(135deg, #6366f1, #8b5cf6)',

        'gradient-ai':
          'linear-gradient(135deg, #4f46e5, #9333ea, #06b6d4)',

        'gradient-premium':
          'linear-gradient(135deg, #6366f1, #a855f7, #ec4899)',

        'gradient-dark':
          'linear-gradient(135deg, #09090f, #14141f)',

        'gradient-editor':
          'linear-gradient(180deg, rgba(99,102,241,0.06), transparent)',

        'gradient-mesh':
          'radial-gradient(at 10% 10%, rgba(99,102,241,0.18) 0%, transparent 50%), radial-gradient(at 90% 20%, rgba(139,92,246,0.15) 0%, transparent 45%), radial-gradient(at 50% 100%, rgba(6,182,212,0.10) 0%, transparent 50%)',

        'gradient-radial':
          'radial-gradient(var(--tw-gradient-stops))',

        'gradient-conic':
          'conic-gradient(from 180deg, var(--tw-gradient-stops))',

        'grid-pattern':
          'linear-gradient(to right, rgba(148,163,184,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.08) 1px, transparent 1px)',

        'dot-pattern':
          'radial-gradient(rgba(148,163,184,0.2) 1px, transparent 1px)',

        shimmer:
          'linear-gradient(90deg, transparent, rgba(148,163,184,0.18), transparent)',
      },

      backgroundSize: {
        '200%': '200% 200%',
        '300%': '300% 300%',
        grid: '32px 32px',
        dots: '20px 20px',
      },

      backdropBlur: {
        xs: '2px',
        '3xl': '48px',
      },

      keyframes: {
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },

        fadeUp: {
          from: {
            opacity: '0',
            transform: 'translateY(16px)',
          },
          to: {
            opacity: '1',
            transform: 'translateY(0)',
          },
        },

        fadeDown: {
          from: {
            opacity: '0',
            transform: 'translateY(-12px)',
          },
          to: {
            opacity: '1',
            transform: 'translateY(0)',
          },
        },

        scaleIn: {
          from: {
            opacity: '0',
            transform: 'scale(0.96)',
          },
          to: {
            opacity: '1',
            transform: 'scale(1)',
          },
        },

        slideLeft: {
          from: {
            opacity: '0',
            transform: 'translateX(20px)',
          },
          to: {
            opacity: '1',
            transform: 'translateX(0)',
          },
        },

        slideRight: {
          from: {
            opacity: '0',
            transform: 'translateX(-20px)',
          },
          to: {
            opacity: '1',
            transform: 'translateX(0)',
          },
        },

        float: {
          '0%, 100%': {
            transform: 'translateY(0)',
          },
          '50%': {
            transform: 'translateY(-8px)',
          },
        },

        shimmer: {
          from: {
            backgroundPosition: '-200% 0',
          },
          to: {
            backgroundPosition: '200% 0',
          },
        },

        gradientFlow: {
          '0%, 100%': {
            backgroundPosition: '0% 50%',
          },
          '50%': {
            backgroundPosition: '100% 50%',
          },
        },

        aiPulse: {
          '0%, 100%': {
            opacity: '0.7',
            transform: 'scale(1)',
          },
          '50%': {
            opacity: '1',
            transform: 'scale(1.06)',
          },
        },

        aiGlow: {
          '0%, 100%': {
            boxShadow: '0 0 12px rgba(139,92,246,0.2)',
          },
          '50%': {
            boxShadow: '0 0 32px rgba(139,92,246,0.45)',
          },
        },

        cursorBlink: {
          '0%, 49%': {
            opacity: '1',
          },
          '50%, 100%': {
            opacity: '0',
          },
        },

        thinking: {
          '0%, 80%, 100%': {
            transform: 'scale(0.75)',
            opacity: '0.4',
          },
          '40%': {
            transform: 'scale(1)',
            opacity: '1',
          },
        },

        successPop: {
          '0%': {
            transform: 'scale(0.85)',
            opacity: '0',
          },
          '70%': {
            transform: 'scale(1.08)',
            opacity: '1',
          },
          '100%': {
            transform: 'scale(1)',
            opacity: '1',
          },
        },

        progressIndeterminate: {
          from: {
            transform: 'translateX(-100%)',
          },
          to: {
            transform: 'translateX(300%)',
          },
        },

        accordionDown: {
          from: { height: '0' },
          to: {
            height: 'var(--radix-accordion-content-height)',
          },
        },

        accordionUp: {
          from: {
            height: 'var(--radix-accordion-content-height)',
          },
          to: { height: '0' },
        },
      },

      animation: {
        'fade-in': 'fadeIn 0.3s ease-out both',
        'fade-up': 'fadeUp 0.45s ease-out both',
        'fade-down': 'fadeDown 0.3s ease-out both',
        'scale-in': 'scaleIn 0.25s ease-out both',
        'slide-left': 'slideLeft 0.35s ease-out both',
        'slide-right': 'slideRight 0.35s ease-out both',
        float: 'float 5s ease-in-out infinite',
        shimmer: 'shimmer 2s linear infinite',
        'gradient-flow': 'gradientFlow 8s ease infinite',
        'ai-pulse': 'aiPulse 2s ease-in-out infinite',
        'ai-glow': 'aiGlow 3s ease-in-out infinite',
        'cursor-blink': 'cursorBlink 1s step-end infinite',
        thinking: 'thinking 1.4s ease-in-out infinite',
        'success-pop': 'successPop 0.4s ease-out both',
        'progress-indeterminate':
          'progressIndeterminate 1.5s linear infinite',
        'spin-slow': 'spin 4s linear infinite',
        'pulse-slow': 'pulse 4s ease-in-out infinite',
        'accordion-down': 'accordionDown 0.2s ease-out',
        'accordion-up': 'accordionUp 0.2s ease-out',
      },

      transitionDuration: {
        250: '250ms',
        350: '350ms',
        400: '400ms',
        600: '600ms',
        800: '800ms',
      },

      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.4, 0, 0.2, 1)',
        premium: 'cubic-bezier(0.16, 1, 0.3, 1)',
        spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },

      transitionProperty: {
        layout: 'width, height, padding, margin, gap',
        sidebar: 'width, transform, opacity',
        surface: 'background-color, border-color, box-shadow',
      },

      zIndex: {
        sidebar: '30',
        dropdown: '40',
        sticky: '50',
        overlay: '60',
        modal: '70',
        popover: '80',
        command: '85',
        tooltip: '90',
        toast: '100',
      },
    },
  },

  plugins: [
    plugin(function ({
      addBase,
      addComponents,
      addUtilities,
    }) {
      addBase({
        '::selection': {
          backgroundColor: 'rgba(99,102,241,0.25)',
        },

        ':focus-visible': {
          outline: '2px solid #6366f1',
          outlineOffset: '3px',
        },
      });

      addComponents({
        '.app-surface': {
          '@apply bg-surface-muted text-slate-900 dark:bg-surface-dark dark:text-slate-100':
            {},
        },

        '.dashboard-card': {
          '@apply rounded-card border border-slate-200 bg-white p-6 shadow-soft transition-surface duration-300 dark:border-border-dark dark:bg-surface-card':
            {},
        },

        '.glass-panel': {
          '@apply rounded-panel border border-white/20 bg-white/70 backdrop-blur-xl dark:border-white/10 dark:bg-surface-card/80':
            {},
        },

        '.ai-button': {
          '@apply inline-flex items-center justify-center gap-2 rounded-button bg-gradient-primary px-5 py-3 font-semibold text-white shadow-glow transition-all duration-300 hover:brightness-110 motion-safe:active:scale-95 disabled:pointer-events-none disabled:opacity-50':
            {},
        },

        '.secondary-button': {
          '@apply inline-flex items-center justify-center gap-2 rounded-button border border-slate-200 bg-white px-5 py-3 font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-border-dark dark:bg-surface-card dark:text-slate-200 dark:hover:bg-surface-hover disabled:pointer-events-none disabled:opacity-50':
            {},
        },

        '.workspace-input': {
          '@apply w-full rounded-input border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/30 dark:border-border-dark dark:bg-surface-dark dark:text-slate-100':
            {},
        },

        '.sidebar-item': {
          '@apply flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-slate-600 transition-colors hover:bg-primary-50 hover:text-primary-600 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-white':
            {},
        },

        '.sidebar-item-active': {
          '@apply bg-primary-50 font-semibold text-primary-700 dark:bg-primary-500/15 dark:text-primary-300':
            {},
        },

        '.editor-surface': {
          '@apply mx-auto w-full max-w-editor rounded-panel border border-slate-200 bg-white p-6 font-editor text-editor text-slate-800 shadow-editor md:p-10 dark:border-border-dark dark:bg-surface-card dark:text-slate-200':
            {},
          overflowWrap: 'anywhere',
        },

        '.ai-message': {
          '@apply rounded-panel border border-primary-500/15 bg-primary-50/60 p-5 dark:bg-primary-500/5':
            {},
        },

        '.status-pill': {
          '@apply inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium':
            {},
        },

        '.status-draft': {
          '@apply bg-slate-100 text-slate-700 dark:bg-slate-500/15 dark:text-slate-300':
            {},
        },

        '.status-scheduled': {
          '@apply bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300':
            {},
        },

        '.status-published': {
          '@apply bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300':
            {},
        },

        '.status-processing': {
          '@apply bg-purple-50 text-purple-700 dark:bg-purple-500/15 dark:text-purple-300':
            {},
        },

        '.status-error': {
          '@apply bg-red-50 text-red-700 dark:bg-red-500/15 dark:text-red-300':
            {},
        },

        '.skeleton': {
          '@apply rounded-lg bg-slate-200 motion-safe:animate-pulse dark:bg-surface-elevated':
            {},
        },

        '.content-prose': {
          '@apply font-editor text-editor text-slate-700 dark:text-slate-300':
            {},

          overflowWrap: 'anywhere',

          '& h1': {
            '@apply mb-5 mt-8 font-heading text-3xl font-bold tracking-heading':
              {},
          },

          '& h2': {
            '@apply mb-4 mt-7 font-heading text-2xl font-semibold tracking-heading':
              {},
          },

          '& h3': {
            '@apply mb-3 mt-6 text-xl font-semibold':
              {},
          },

          '& p': {
            '@apply mb-4 leading-relaxed': {},
          },

          '& ul': {
            '@apply mb-4 list-disc space-y-2 pl-6': {},
          },

          '& ol': {
            '@apply mb-4 list-decimal space-y-2 pl-6':
              {},
          },

          '& blockquote': {
            '@apply my-5 border-l-4 border-primary-500 bg-primary-500/5 py-3 pl-5 italic':
              {},
          },

          '& a': {
            '@apply font-medium text-primary-600 underline underline-offset-4 dark:text-primary-400':
              {},
          },

          '& code': {
            '@apply rounded bg-slate-100 px-1.5 py-0.5 font-mono text-sm dark:bg-surface-elevated':
              {},
          },

          '& pre': {
            '@apply my-5 overflow-x-auto rounded-xl bg-slate-950 p-5 text-slate-100':
              {},
          },

          '& pre code': {
            backgroundColor: 'transparent',
            padding: '0',
          },

          '& img': {
            '@apply my-5 max-w-full rounded-xl': {},
          },

          '& hr': {
            '@apply my-8 border-slate-200 dark:border-border-dark':
              {},
          },
        },
      });

      addUtilities({
        '.glass': {
          background: 'rgba(255,255,255,0.65)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          border: '1px solid rgba(148,163,184,0.2)',
        },

        '.glass-dark': {
          background: 'rgba(20,20,31,0.75)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          border: '1px solid rgba(255,255,255,0.08)',
        },

        '.text-gradient': {
          backgroundImage:
            'linear-gradient(135deg, #6366f1, #a855f7, #06b6d4)',
          backgroundClip: 'text',
          WebkitBackgroundClip: 'text',
          color: 'transparent',
        },

        '.border-gradient': {
          border: '1px solid transparent',
          background:
            'linear-gradient(var(--gradient-surface, #14141f), var(--gradient-surface, #14141f)) padding-box, linear-gradient(135deg, #6366f1, #a855f7, #06b6d4) border-box',
        },

        '.streaming-cursor': {
          '&::after': {
            content: '""',
            display: 'inline-block',
            width: '2px',
            height: '1em',
            marginLeft: '4px',
            verticalAlign: 'text-bottom',
            backgroundColor: '#8b5cf6',
            animation: 'cursorBlink 1s step-end infinite',
          },

          '@media (prefers-reduced-motion: reduce)': {
            '&::after': {
              animation: 'none',
            },
          },
        },

        '.scrollbar-hidden': {
          scrollbarWidth: 'none',
          '&::-webkit-scrollbar': {
            display: 'none',
          },
        },

        '.scrollbar-custom': {
          scrollbarWidth: 'thin',
          scrollbarColor: '#64748b transparent',

          '&::-webkit-scrollbar': {
            width: '6px',
            height: '6px',
          },

          '&::-webkit-scrollbar-track': {
            background: 'transparent',
          },

          '&::-webkit-scrollbar-thumb': {
            background: '#64748b',
            borderRadius: '9999px',
          },
        },

        '.content-auto': {
          contentVisibility: 'auto',
          containIntrinsicSize: 'auto 300px',
        },

        '.text-balance': {
          textWrap: 'balance',
        },

        '.text-pretty': {
          textWrap: 'pretty',
        },

        '.safe-area-top': {
          paddingTop: 'env(safe-area-inset-top, 0px)',
        },

        '.safe-area-bottom': {
          paddingBottom: 'env(safe-area-inset-bottom, 0px)',
        },

        '.animation-delay-100': {
          animationDelay: '100ms',
        },

        '.animation-delay-200': {
          animationDelay: '200ms',
        },

        '.animation-delay-300': {
          animationDelay: '300ms',
        },

        '.animation-delay-500': {
          animationDelay: '500ms',
        },
      });
    }),
  ],
};
