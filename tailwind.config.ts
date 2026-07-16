import type { Config } from 'tailwindcss'

const withAlpha = (variable: string) => `rgb(var(${variable}) / <alpha-value>)`

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './content/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-dm-sans)', 'DM Sans', 'sans-serif'],
      },
      // Igralište semantic tokens. Raw values live in globals.css primitives.
      colors: {
        ink: withAlpha('--color-text-rgb'),
        'ink-2': withAlpha('--color-text-muted-rgb'),
        'ink-3': withAlpha('--color-text-subtle-rgb'),
        label: withAlpha('--color-label-rgb'),
        indigo: {
          DEFAULT: withAlpha('--color-primary-rgb'),
          deep: withAlpha('--color-primary-deep-rgb'),
          50: withAlpha('--color-primary-soft-rgb'),
          100: withAlpha('--color-primary-border-rgb'),
          600: withAlpha('--color-primary-label-rgb'),
        },
        sunny: withAlpha('--color-live-rgb'),
        success: {
          DEFAULT: withAlpha('--color-success-rgb'),
          50: withAlpha('--color-success-soft-rgb'),
          700: withAlpha('--color-success-strong-rgb'),
        },
        sport: {
          50: withAlpha('--color-sport-soft-rgb'),
          700: withAlpha('--color-sport-strong-rgb'),
        },
        warm: withAlpha('--color-background-rgb'),
        surface: withAlpha('--color-surface-rgb'),
        field: withAlpha('--color-field-rgb'),
        hairline: withAlpha('--color-border-rgb'),
      },
    },
  },
  plugins: [],
}

export default config
