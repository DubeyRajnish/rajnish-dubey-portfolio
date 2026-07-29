import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: { ink: "#0F172A", electric: "#2563EB", sky: "#38BDF8" },
      boxShadow: { glow: "0 0 40px rgb(56 189 248 / 0.18)" },
    },
  },
  plugins: [],
} satisfies Config;
