const colors = require("tailwindcss/colors");

module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    fontFamily: {
      sans: ["Athiti", "sans-serif"],
      display: ["Space Grotesk", "sans-serif"],
    },
    colors: {
      ...colors,
      "dark-900": "#0a0a0a",
    },
    extend: {},
  },
  plugins: [],
  darkMode: "class",
};
