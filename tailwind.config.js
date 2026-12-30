export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ["Fraunces", "Georgia", "serif"],
        sans: ['"Plus Jakarta Sans"', "system-ui", "-apple-system", "sans-serif"],
        mono: ['"JetBrains Mono"', "Consolas", "monospace"],
      },
      colors: {
        paper: {
          DEFAULT: "#FAF9F6",
          soft: "#F3EFE6",
          deep: "#EAE4D7",
        },
        ink: {
          DEFAULT: "#181715",
          muted: "#57534E",
          faint: "#78716C",
        },
        rule: "#E5DFD3",
        cobalt: "#1E3A5F",
        terra: "#B45309",
      },
    },
  },
  plugins: [],
};
