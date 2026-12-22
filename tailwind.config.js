/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      // Exact colors from the Nio (Seafood Tasting Menu) template:
      //   background #141414 · alt surface #161718 · card #2A2A2A
      //   text #E6E1D8 · muted #A29D95 · copper #B87341 / #CF9264
      //   borders: #E6E1D8 at 15% opacity (border-cream/15)
      colors: {
        page: "#141414",
        surface: "#161718",
        card: "#2A2A2A",
        cream: "#E6E1D8", // main text (and light overlays)
        muted: "#A29D95",
        maroon: {
          // legacy token names, now neutral dark surfaces
          DEFAULT: "#161718",
          dark: "#141414",
          light: "#2A2A2A",
        },
        gold: {
          // copper text / labels / highlights
          DEFAULT: "#CF9264",
          light: "#E6E1D8",
          dark: "#B87341",
        },
        saffron: {
          // copper buttons
          DEFAULT: "#B87341",
          light: "#CF9264",
          dark: "#CF9264",
        },
      },
      fontFamily: {
        hero: ["'Playfair Display'", "Georgia", "serif"],
        display: ["'Cormorant Garamond'", "serif"],
        body: ["Manrope", "sans-serif"],
        mono: ["'JetBrains Mono'", "ui-monospace", "monospace"],
      },
      boxShadow: {
        premium: "0 24px 60px -24px rgba(0,0,0,0.85), 0 0 0 1px rgba(230,225,216,0.08)",
        copper: "0 10px 30px -10px rgba(184,115,65,0.55)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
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
        marquee: "marquee 40s linear infinite",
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
