/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        dominant: '#050505',
        accent: '#E8E8E8',
        neutral: '#1A1A1A',
        surface: '#0D0D0D',
        highlight: '#FFFFFF',
        'text-primary': '#F0F0F0',
        'text-secondary': '#666666',
      },
      fontFamily: {
        heading: ['var(--font-space-grotesk)', '"Space Grotesk"', 'sans-serif'],
        body: ['var(--font-inter)', '"Inter"', 'sans-serif'],
        mono: ['var(--font-jetbrains-mono)', '"JetBrains Mono"', 'monospace'],
        display: ['var(--font-space-grotesk)', '"Space Grotesk"', 'sans-serif'],
      },
      fontSize: {
        hero: 'clamp(3rem, 8vw, 9rem)',
        h1: 'clamp(2rem, 5vw, 5rem)',
        h2: 'clamp(1.5rem, 3vw, 3rem)',
        body: 'clamp(0.875rem, 1.5vw, 1.125rem)',
        label: '0.75rem',
      },
      spacing: {
        section: 'clamp(4rem, 10vh, 8rem)',
      },
      borderRadius: {
        none: '0',
      },
    },
  },
  plugins: [],
}
