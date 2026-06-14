/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#0F172A",
        primary: "#2563EB",
        accent: "#F97316",
        surface: "#F8FAFC",
        muted: "#64748B",
        border: "#E2E8F0",
        success: "#16A34A",
        warning: "#F59E0B",
      },
      boxShadow: {
        soft: "0 16px 40px rgba(15, 23, 42, 0.08)",
        nav: "0 10px 30px rgba(15, 23, 42, 0.08)",
      },
    },
  },
  plugins: [],
};
