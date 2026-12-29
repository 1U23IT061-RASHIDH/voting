/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#080B12",
        sapphire: "#172B50",
        champagne: "#D9BC83",
        ivory: "#F5F0E6",
        platinum: "#D9DEE8",
        midnight: "#080D19",
        royal: "#111C30",
        luxgold: "#C8A96B",
        warmivory: "#F4EFE5",
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', "Georgia", "serif"],
        editorial: ['"Playfair Display"', "Georgia", "serif"],
        sans: ['"Inter"', "system-ui", "-apple-system", "sans-serif"],
      },
      boxShadow: {
        glass: "0 24px 60px rgba(4, 7, 15, 0.65), inset 0 1px 0 rgba(217, 222, 232, 0.14)",
        goldGlow: "0 0 32px rgba(217, 188, 131, 0.22), inset 0 1px 0 rgba(217, 188, 131, 0.28)",
      },
    },
  },
  plugins: [],
};
