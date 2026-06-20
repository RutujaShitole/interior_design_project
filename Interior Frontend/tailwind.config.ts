import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Nordic Spruce & Travertine theme tokens
        spruce: {
          DEFAULT: "#15221F", // Timeless sophisticated Spruce Green-Black
          light: "#20332F",
          lighter: "#2F4A45",
          dark: "#0D1614"
        },
        linen: {
          DEFAULT: "#F7F6F3", // Soft natural linen canvas white
          dark: "#EBEAE5",
          darker: "#DDDCD6"
        },
        travertine: {
          DEFAULT: "#DFDCD5", // Warm Travertine Sandstone
          dark: "#CCC9C1"
        },
        bronze: {
          DEFAULT: "#B39A74", // High-end brushed bronze accent
          dark: "#9A815C"
        },
        pearl: {
          DEFAULT: "#FCFCFB" // Premium pearl background sheen
        },

        // Transparent theme aliases to instantly update all pages to the new colors
        charcoal: {
          DEFAULT: "#15221F",
          light: "#20332F",
          lighter: "#2F4A45",
          dark: "#0D1614"
        },
        warm: {
          DEFAULT: "#F7F6F3",
          dark: "#EBEAE5",
          darker: "#DDDCD6"
        },
        sand: {
          DEFAULT: "#DFDCD5",
          dark: "#CCC9C1"
        },
        gold: {
          DEFAULT: "#B39A74",
          dark: "#9A815C"
        },
        stone: {
          DEFAULT: "#8C8C87",
          dark: "#6B6B65",
          darker: "#505050"
        }
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "serif"],
        sans: ["var(--font-inter)", "sans-serif"],
        display: ["var(--font-playfair)", "serif"]
      },
      animation: {
        "fade-in-up": "fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "fade-in": "fadeIn 0.5s ease-out forwards",
        "scale-up": "scaleUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards"
      },
      keyframes: {
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" }
        },
        scaleUp: {
          "0%": { opacity: "0", transform: "scale(0.95)" },
          "100%": { opacity: "1", transform: "scale(1)" }
        }
      }
    },
  },
  plugins: [],
};

export default config;
