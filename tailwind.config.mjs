import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        base: {
          bg: '#080B10',
          surface: '#0D131C',
          elevated: '#121A25',
          border: '#1C2733',
          borderMuted: '#151E29',
        },
        ink: {
          primary: '#E7EDF4',
          secondary: '#9FADBC',
          muted: '#6B7A8C',
        },
        accent: {
          green: '#2DD4A6',
          blue: '#4C8DFF',
          deep: '#1B4B91',
        },
        signal: {
          tip: '#34D399',
          note: '#4C8DFF',
          warn: '#F5B942',
          danger: '#F16565',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        grid: 'linear-gradient(to right, #131C27 1px, transparent 1px), linear-gradient(to bottom, #131C27 1px, transparent 1px)',
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(45,212,166,0.15), 0 0 24px rgba(45,212,166,0.08)',
      },
      typography: () => ({
        invert: {
          css: {
            '--tw-prose-body': '#C7D2DD',
            '--tw-prose-headings': '#E7EDF4',
            '--tw-prose-links': '#2DD4A6',
            '--tw-prose-bold': '#E7EDF4',
            '--tw-prose-bullets': '#4C8DFF',
            '--tw-prose-quotes': '#9FADBC',
            '--tw-prose-code': '#2DD4A6',
            '--tw-prose-hr': '#1C2733',
            '--tw-prose-th-borders': '#1C2733',
            '--tw-prose-td-borders': '#1C2733',
          },
        },
      }),
    },
  },
  plugins: [typography],
};
