/** @type {import('tailwindcss').Config} */
const defaultTheme = require('tailwindcss/defaultTheme');
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        white: "#fff",
        "variant-background": "#003061",
        "border-1": "#eaeeff",
        "border-2": "#d0dbff",
        text: "#828284",
        accent: "#3aa9e9",
        primary: "#050509",
        secondary: "#58585b",
        "main-background": "#f3f5fc",
        gray: {
          "100": "#1e1e1e",
          "200": "#09090a",
          "300": "rgba(21, 40, 61, 0.5)",
        },
        tomato: "#ee5a28",
        black: "#000",
      },
      spacing: {},
      fontFamily: {
        sans: ["'DM Sans'", "sans-serif"],
        "heading-2": ["'DM Sans'", "sans-serif"],
        inherit: "inherit",
        "body-body-2": ["'DM Sans'", "sans-serif"],
      },
      borderRadius: {
        "80xl": "99px",
        xl: "20px",
      },
    },
    fontSize: {
      base: "16px",
      lg: "18px",
      "5xl": "24px",
      "29xl": "48px",
      "19xl": "38px",
      "15xl": "34px",
      sm: "14px",
      xl: "20px",
      "3xl": "22px",
      xs: "12px",
      inherit: "inherit",
    },
    screens: {
      ...defaultTheme.screens,
      lg: {
        max: "1200px",
      },
      mq750: {
        raw: "screen and (max-width: 750px)",
      },
      mq450: {
        raw: "screen and (max-width: 450px)",
      },
    },
  },
  corePlugins: {
    preflight: false,
  },
  plugins: [require('@tailwindcss/typography')],
};
