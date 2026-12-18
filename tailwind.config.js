/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#080d13",
        panel: "#101821",
        signal: "#9fe870"
      }
    }
  },
  plugins: []
};
