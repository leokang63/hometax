/** @type {import('tailwindcss').Config} */
export default { darkMode: 'class', content: ['./index.html', './src/**/*.{ts,tsx}'], theme: { extend: { colors: { brand: { 50: '#edf7ff', 100: '#d7edff', 500: '#1677c8', 600: '#0d64ac', 700: '#084f8c' } }, boxShadow: { card: '0 8px 24px rgba(18, 70, 120, .08)' } } }, plugins: [] };
