/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        graphite: "#101418",
        panel: "#151b21",
        concrete: "#8e969d",
        steel: "#f36f45",
        stirrup: "#f5c542",
        load: "#ef4444",
        reaction: "#22c55e",
        cyanline: "#39d3ff",
      },
      boxShadow: {
        technical: "0 18px 70px rgba(0, 0, 0, 0.28)",
      },
    },
  },
  plugins: [],
};
