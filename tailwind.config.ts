import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./content/**/*.{md,mdx}"],
  theme: {
    extend: {
      colors: {
        zincnight: {
          50: "#f5f6f8",
          100: "#e5e7eb",
          200: "#d6dae1",
          300: "#b5bbc4",
          400: "#828696",
          500: "#555a69",
          600: "#3a3e4a",
          700: "#282b34",
          800: "#1c1e25",
          900: "#15171d",
          950: "#0c0d11",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "Inter", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "grid-slate": "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.05) 1px, transparent 0)",
      },
      animation: {
        "fade-up": "fadeUp 700ms ease-out both",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;