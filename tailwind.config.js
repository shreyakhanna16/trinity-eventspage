/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // Scans all files in src directory with these extensions
  ],
  theme: {
    extend: {
      colors: {
        // Optional: Add custom colors if needed (e.g., matching your gradient-border)
        'custom-purple': '#8b5cf6',
        'custom-teal': '#06b6d4',
        'custom-green': '#10b981',
      },
    },
  },
  plugins: [],
}