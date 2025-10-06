/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica",
          "Arial",
          "Noto Sans",
          "sans-serif",
        ],
      },
      boxShadow: {
        card: "0 1px 2px rgba(15,23,42,.06), 0 8px 24px rgba(15,23,42,.06)",
      },
      colors: {
        ink: "#0F172A",
        accent: "#0EA5E9",
        "gm-lime": {
          400: "#9BB300",
          500: "#B0CD01",
          600: "#9BB300",
        },
      },
      borderRadius: {
        xl2: "1rem",
        "2xl": "1rem",
      },
    },
  },
  safelist: [
    "text-ink",
    "bg-slate-50",
    "text-slate-800",
    "text-slate-600",
    "text-slate-700",
    "text-slate-900",
    "bg-white",
    "rounded-2xl",
    "shadow-card",
    "border-slate-200",
  ],
};
