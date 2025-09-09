// tailwind.config.js — Tailwind v4
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/**/*.html",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  "#f5f9ff",
          100: "#e0efff",
          200: "#b8dbff",
          300: "#8ec6ff",
          400: "#5baaff",
          500: "#2a8fff",
          600: "#006ae6",   // bg-brand-600
          700: "#0052b4",   // hover:bg-brand-700
          800: "#003b82",
          900: "#002551",
        },
      },
      boxShadow: {
        card: "0 6px 24px rgba(0,0,0,0.06)",
      },
    },
  },
  safelist: [
    "bg-brand-600",
    "hover:bg-brand-700",
    "text-brand-600",
    "border-brand-600",
  ],
  plugins: [],
};

