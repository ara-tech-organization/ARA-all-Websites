/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#12203D",
        body: "#4A5568",
        paper: "#F7F9FC",
        panel: "#EAF1FB",
        accent: "#2563EB",
        line: "#DCE6F5",
      },
      fontFamily: {
        serif: ["Poppins", "system-ui", "sans-serif"],
        sans: ["Poppins", "system-ui", "sans-serif"],
      },
      maxWidth: {
        prose: "40rem",
      },
    },
  },
  plugins: [],
};
