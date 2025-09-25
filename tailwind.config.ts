import type { Config } from "tailwindcss";

const config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
    "./constants/**/*.{ts,tsx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        "sm": "2rem",
        "lg": "4rem",
        "xl": "5rem",
        "2xl": "6rem",
      },
      screens: {
        "2xl": "1536px",
        "xl": "1280px",
        "lg": "1024px",
        "md": "768px",
        "sm": "640px",
      },
    },
    extend: {
      borderRadius: {
        sm: "var(--radius-sm)", // Maps to calc(var(--radius) - 4px)
        md: "var(--radius-md)", // Maps to calc(var(--radius) - 2px)
        lg: "var(--radius-lg)", // Maps to var(--radius)
        xl: "var(--radius-xl)", // Maps to calc(var(--radius) + 4px)
      },
    },
  },
  plugins: [],
} satisfies Config;

export default config;
