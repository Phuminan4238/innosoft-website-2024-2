const defaultTheme = require("tailwindcss/defaultTheme");

/**
 * Innosoft Website 2027 design tokens (Figma: "Design System & Component").
 * Legacy keys (primary.dark/light/title, natural, secondary.*) are kept so
 * pages that have not been redesigned yet (e.g. /blog) keep compiling.
 */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./node_modules/flowbite/**/*.js",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#F37220",
          50: "#FFF4ED",
          100: "#FFE6D5",
          200: "#FDC7A5",
          300: "#FBA56F",
          400: "#F98A45",
          500: "#F37220",
          600: "#D95E10",
          // legacy
          dark: "#4C535D",
          light: "#5184FA",
          title: "#2E3238",
        },
        secondary: {
          100: "#F4F5F7",
          200: "#E1E3E8",
          300: "#C3C7D1",
          400: "#9CA1AF",
          600: "#4A4E5C",
          700: "#333640",
          800: "#1E2028",
          900: "#0F1014",
          // legacy
          DEFAULT: "#F3533B",
          dark: "#EF6D5D",
          light: "#F87854",
          lightGreen: "#8CD77A",
          blue: "#50B6FA",
          gray: "#E8E8E8",
          paleYellow: "#FFF3DF",
        },
        neutral: {
          300: "#D9D9D9",
          500: "#757575",
          600: "#444444",
          700: "#383838",
          1000: "#111111",
        },
        grey: { base: "#4C535D" },
        // legacy
        natural: {
          DEFAULT: "#131B43",
          dark: "#333333",
          light: "#CCCCCC",
          white: "#FFFFFF",
        },
      },
      fontFamily: {
        sans: ["var(--font-plex-thai)", "IBM Plex Sans Thai", ...defaultTheme.fontFamily.sans],
        thai: ["var(--font-plex-thai)", "IBM Plex Sans Thai", ...defaultTheme.fontFamily.sans],
        brand: ["Arial Rounded MT Bold", "var(--font-plex-thai)", ...defaultTheme.fontFamily.sans],
      },
      fontSize: {
        // Figma text styles: [size, lineHeight]
        h1: ["48px", "64px"],
        h2: ["40px", "52px"],
        h3: ["32px", "42px"],
        h4: ["28px", "32px"],
        h5: ["24px", "32px"],
        h6: ["20px", "28px"],
        body: ["16px", "24px"],
        "body-sm": ["14px", "22px"],
        label: ["14px", "20px"],
        micro: ["12px", "16px"],
        // legacy
        headline: "24px",
        subtitle: "16px",
        caption: "12px",
        footnote: "12px",
      },
      spacing: {
        page: "80px",
      },
      maxWidth: {
        page: "1280px",
      },
      borderRadius: {
        xl: "20px",
      },
      boxShadow: {
        center: "0px 0px 16px 4px rgba(17,17,17,0.10)",
        nav: "0px 4px 5px rgba(0,0,0,0.02)",
      },
    },
  },
  plugins: [require("@tailwindcss/aspect-ratio"), require("flowbite/plugin")],
};
