/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["*.{html,js}", "javascript/**/*.{js,ts}"],
  theme: {
    extend: {
      fontFamily: {
        latinMonoRegular: "latin-mono-regular, ui-mono",
        latinMonoCaps: "latin-mono-caps, ui-mono",
        latinMonoCondOblique:
          "latin-mono-cond-oblique, latin-mono-regular, ui-mono",
        latinRoman: "latin-roman, ui-serif",
        latinRomanCaps: "latin-roman-caps, ui-serif",
        latinRomanDunhillOblique:
          "latin-roman-dunhill-oblique, latin-mono-caps, ui-serif",
        lion: "Times New Roman, Times, serif",
      },
      colors: {
        epi: {
          blue: "#013AFB",
          light: "#F2F4F8",
          ink: "#181818",
          green: "#00FF97",
          orange: "#FF5A3A",
        },
      },
    },
  },
  plugins: [],
};
