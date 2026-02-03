/**
 * Tailwind CSS Configuration
 * @file frontend/tailwind.config.js
 */

module.exports = {
  content: [
    "./public/index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#10b981",
        secondary: "#f59e0b",
      },
    },
  },
  plugins: [],
};
