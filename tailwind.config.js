/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter"', "-apple-system", "BlinkMacSystemFont", "SF Pro Display", "Segoe UI", "sans-serif"],
      },
      colors: {
        ink: "#0A0204",
        burgundy: {
          950: "#1A0508",
          900: "#2B0A10",
          800: "#3F0D18",
          700: "#5C1020",
          600: "#741528",
          500: "#8E1B32",
          400: "#AD3550",
          300: "#C9566E",
          200: "#E39AA9",
        },
        rose: {
          gold: "#E8B9A6",
          light: "#F6DDD3",
        },
        gray: {
          DEFAULT: "#8d8487",
          100: "#a59a9c",
          200: "#c4b9bb",
          300: "#3a2a2e80",
        },
      },
      letterSpacing: {
        tightest: "-0.045em",
        apple: "-0.025em",
      },
      keyframes: {
        glow: {
          "0%, 100%": { opacity: "0.55", transform: "scale(1)" },
          "50%": { opacity: "0.9", transform: "scale(1.08)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "200% 50%" },
        },
      },
      animation: {
        glow: "glow 6s ease-in-out infinite",
        shimmer: "shimmer 8s linear infinite",
      },
    },
  },
  plugins: [],
};
