import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'sans-serif'],
      },
      // Igraliste Design System foundations (docs/agents/design-source.md u app repou)
      colors: {
        ink: '#0F172B',
        'ink-2': '#62748E',
        'ink-3': '#90A1B9',
        label: '#45556C',
        indigo: {
          DEFAULT: '#4F39F6',
          deep: '#3D2DD9',
          50: '#EEF2FF',
        },
        warm: '#FFF8F3',
        hairline: '#F1F5F9',
      },
    },
  },
  plugins: [],
}

export default config
