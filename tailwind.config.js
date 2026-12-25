/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          canvas: '#f8fafc',
          card: '#ffffff',
          cardHover: '#f1f5f9',
          subtle: '#f8fafc',
          border: '#e2e8f0',
          borderDark: '#cbd5e1',
          accent: '#0f766e',
          teal: '#0d9488',
          sapphire: '#2563eb',
          amber: '#d97706',
          gold: '#f59e0b',
          dark: '#0f172a',
          darker: '#020617',
          muted: '#64748b',
          text: '#1e293b'
        }
      },
      screens: {
        'xs': '420px',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Outfit', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      animation: {
        'fadeIn': 'fadeIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'glow': 'glow 3s infinite alternate',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 15px rgba(15, 118, 110, 0.12)' },
          '100%': { boxShadow: '0 0 30px rgba(37, 99, 235, 0.22)' },
        }
      }
    },
  },
  plugins: [],
}
