/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        'dashboard-primary': '#3b82f6',
        'dashboard-secondary': '#1e40af',
        'dashboard-accent': '#60a5fa',
        'dashboard-success': '#22c55e',
        'dashboard-warning': '#f59e0b',
        'dashboard-danger': '#ef4444',
        'dashboard-dark': '#1f2937',
        'dashboard-darker': '#111827',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
}
