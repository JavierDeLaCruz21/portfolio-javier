/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        night: {
          DEFAULT: '#0B1622',
          soft: '#0F2537',
          card: '#16324A',
          line: '#1E3A5F',
        },
        ink: {
          DEFAULT: '#E6F1FF',
          muted: '#9FB3C8',
        },
        accent: {
          DEFAULT: '#38BDF8',
          soft: '#22D3EE',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 60px -12px rgba(56, 189, 248, 0.55)',
      },
    },
  },
  plugins: [],
};
