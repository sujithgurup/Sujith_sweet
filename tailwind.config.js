/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        maroon: {
          DEFAULT: "#5C1420",
          dark: "#3A0D15",
          light: "#7A1E2C",
        },
        brew: "#3D2418",
        cream: "#F7EEDE",
        gold: {
          DEFAULT: "#C89B3C",
          light: "#E0BC6E",
          dark: "#9C7526",
        },
        saffron: "#E0793A",
        beige: "#EFE3CC",
      },
      fontFamily: {
        display: ["'Cormorant Garamond'", "serif"],
        body: ["Poppins", "sans-serif"],
      },
      keyframes: {
        floatUp: {
          "0%": { transform: "translateY(0) scale(1)", opacity: "0.6" },
          "100%": { transform: "translateY(-140px) scale(1.4)", opacity: "0" },
        },
        steam: {
          "0%": { transform: "translateY(0) scaleX(1)", opacity: "0" },
          "15%": { opacity: "0.5" },
          "100%": { transform: "translateY(-60px) scaleX(1.6)", opacity: "0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        spinSlow: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        glowPulse: {
          "0%, 100%": { opacity: "0.35", transform: "scale(1)" },
          "50%": { opacity: "0.7", transform: "scale(1.08)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "200% 50%" },
        },
      },
      animation: {
        floatUp: "floatUp 6s ease-in infinite",
        steam: "steam 4s ease-in-out infinite",
        shimmer: "shimmer 3s linear infinite",
        float: "float 5s ease-in-out infinite",
        spinSlow: "spinSlow 30s linear infinite",
        glowPulse: "glowPulse 4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
