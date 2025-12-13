/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary-blue': '#3b82f6',
        'light-bg': '#f8fafc',
        'text-blue': '#1e40af',
        'border-blue': '#bfdbfe',
      },
    },
  },
  plugins: [],
}
