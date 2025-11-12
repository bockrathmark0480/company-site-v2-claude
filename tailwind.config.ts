import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: {
          DEFAULT: "#0A2463",
          50: "#E6EAF4",
          100: "#CCD5E9",
          200: "#99ABD3",
          300: "#6681BD",
          400: "#3357A7",
          500: "#0A2463",
          600: "#081D4F",
          700: "#06163B",
          800: "#040F27",
          900: "#020813",
        },
        secondary: {
          DEFAULT: "#00D9FF",
          50: "#E6F9FF",
          100: "#CCF3FF",
          200: "#99E7FF",
          300: "#66DBFF",
          400: "#33CFFF",
          500: "#00D9FF",
          600: "#00AED9",
          700: "#0082A3",
          800: "#00566D",
          900: "#002B37",
        },
        accent: {
          DEFAULT: "#00F5A0",
          50: "#E6FFF5",
          100: "#CCFFEB",
          200: "#99FFD7",
          300: "#66FFC3",
          400: "#33FFAF",
          500: "#00F5A0",
          600: "#00C480",
          700: "#009360",
          800: "#006240",
          900: "#003120",
        },
        orange: {
          DEFAULT: "#FF6B35",
          50: "#FFF4F0",
          100: "#FFE9E0",
          200: "#FFD3C2",
          300: "#FFBDA3",
          400: "#FFA785",
          500: "#FF6B35",
          600: "#FF4500",
          700: "#CC3700",
          800: "#992900",
          900: "#661B00",
        },
        dark: "#0F1419",
        gray: {
          DEFAULT: "#64748B",
          50: "#F8FAFC",
          100: "#F1F5F9",
          200: "#E2E8F0",
          300: "#CBD5E1",
          400: "#94A3B8",
          500: "#64748B",
          600: "#475569",
          700: "#334155",
          800: "#1E293B",
          900: "#0F172A",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      keyframes: {
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "slide-in": {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(0)" },
        },
        "scale-in": {
          "0%": { transform: "scale(0.95)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        "count-up": {
          "0%": { transform: "translateY(10px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.5s ease-out",
        "slide-in": "slide-in 0.5s ease-out",
        "scale-in": "scale-in 0.3s ease-out",
        "count-up": "count-up 0.5s ease-out",
      },
    },
  },
  plugins: [],
};

export default config;
