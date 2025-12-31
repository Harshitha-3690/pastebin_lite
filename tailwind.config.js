/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}", // include if you have a /pages folder
  ],
  theme: {
    extend: {
      fontFamily: {
        cartoon: ["'Comic Neue'", "cursive"], // playful font
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      colors: {
        shinchanRed: "#ff4d4d",
        shinchanYellow: "#ffcc00",
        shinchanBlue: "#66ccff",
        shinchanPink: "#ff99cc",
      },
    },
  },
  plugins: [],
};