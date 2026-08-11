import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ocean: {
          950: "#020914", // Deep abyssal trench
          900: "#040F1E", // Midnight ocean blue
          800: "#091E36", // Deep sea indigo
          700: "#103154", // Marine blue
          600: "#1A497A", // Coastal water
          500: "#2B68A4",
        },
        aqua: {
          400: "#38BDF8", // Tropical cyan
          300: "#22D3EE", // Shimmering reef blue
          200: "#67E8F9",
          glow: "#00C2A8", // Bioluminescent teal
        },
        coral: {
          500: "#E07A5F",
          400: "#FB7185", // Soft coral pink
          300: "#FDA4AF",
          glow: "#F48498",
        },
        sand: {
          400: "#D6CCA8",
          300: "#E6DEC8", // Beach sand beige
          200: "#F2ECE1",
          100: "#F9F6F0",
        },
        pearl: {
          white: "#F5F9FC",
          silver: "#CAD5E2",
          dim: "#8899AD",
        },
        gold: {
          soft: "#D4B26E",
          bright: "#EAD098",
          dark: "#997A3D",
        }
      },
      fontFamily: {
        sans: [
          '"Noto Sans JP"', 
          '"Hiragino Kaku Gothic ProN"', 
          '"Meiryo"', 
          'sans-serif'
        ],
        serif: [
          '"Noto Serif JP"', 
          '"Yu Mincho"', 
          '"Hiragino Mincho ProN"', 
          'serif'
        ],
        mono: [
          '"JetBrains Mono"', 
          '"Roboto Mono"', 
          'monospace'
        ]
      },
      keyframes: {
        bubbleRise: {
          "0%": { transform: "translateY(110%) translateX(0px) scale(0.6)", opacity: "0" },
          "20%": { opacity: "0.8" },
          "50%": { transform: "translateY(50%) translateX(15px) scale(0.9)" },
          "80%": { opacity: "0.8" },
          "100%": { transform: "translateY(-20%) translateX(-10px) scale(1.1)", opacity: "0" }
        },
        lightRay: {
          "0%, 100%": { opacity: "0.25", transform: "skewX(-15deg) scaleY(1)" },
          "50%": { opacity: "0.5", transform: "skewX(-10deg) scaleY(1.08)" }
        },
        fishSwim: {
          "0%": { transform: "translateX(-120%) translateY(0) scaleX(1)", opacity: "0" },
          "10%": { opacity: "0.2" },
          "90%": { opacity: "0.2" },
          "100%": { transform: "translateX(120vw) translateY(-20px) scaleX(1)", opacity: "0" }
        },
        waveSlow: {
          "0%, 100%": { transform: "translateY(0px) scaleX(1)" },
          "50%": { transform: "translateY(-8px) scaleX(1.02)" }
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "0.8" }
        }
      },
      animation: {
        "bubble-slow": "bubbleRise 14s ease-in infinite",
        "bubble-med": "bubbleRise 10s ease-in-out infinite",
        "bubble-fast": "bubbleRise 7s ease-in infinite",
        "light-ray": "lightRay 6s ease-in-out infinite",
        "fish-swim-slow": "fishSwim 35s linear infinite",
        "fish-swim-med": "fishSwim 25s linear infinite",
        "wave-slow": "waveSlow 5s ease-in-out infinite",
        "pulse-glow": "pulseGlow 4s ease-in-out infinite",
      }
    },
  },
  plugins: [],
};
export default config;
