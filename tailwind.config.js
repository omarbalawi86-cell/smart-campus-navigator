/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-jakarta)', 'var(--font-ibm-arabic)', 'system-ui', 'sans-serif'],
        arabic: ['var(--font-ibm-arabic)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      colors: {
        obsidian: '#05070B',
        yarmouk: {
          emerald: '#10B981',
          gold: '#F59E0B',
          cyan: '#38BDF8',
        },
      },
      boxShadow: {
        glass: '0 20px 50px -12px rgba(0, 0, 0, 0.55)',
      },
    },
  },
  plugins: [],
};
