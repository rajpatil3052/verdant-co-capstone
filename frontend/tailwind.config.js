/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ivory: "#FAF6F1",
        moss: "#4A5D45",
        "moss-dark": "#333F30",
        clay: "#B8695A",
        "clay-dark": "#96513F",
        sand: "#E4D9C8",
        sage: "#DCE3D3",
        charcoal: "#2B2723",
      },
      fontFamily: {
        display: ["'Fraunces'", "serif"],
        body: ["'Work Sans'", "sans-serif"],
        mono: ["'IBM Plex Mono'", "monospace"],
      },
    },
  },
  plugins: [],
};
