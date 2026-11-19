import type { Config } from "tailwindcss"

const config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
    "*.{js,ts,jsx,tsx,mdx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        // SlateMate palette: black & white from the eRaksha app logos + one warm orange gradient
        ink: "#0B0B0B",          // logo black: text + dark sections
        paper: "#FFFFFF",
        page: "#F7F6F3",         // warm off-white sections
        night: "#141414",
        hairline: "#E8E6E1",
        mute: "#6B6A66",
        honey: "#FFD98A",        // gradient start
        sun: "#F9BD60",          // SlateMate orange (original brand colour)
        flame: "#EE8A2A",        // gradient end
        ember: "#B8620E",        // orange for small text on white (readable)
        cream: "#FFF6E9",        // orange tint
        // legacy names, remapped so nothing on the site is blue or purple any more
        signal: { DEFAULT: "#0B0B0B", tint: "#F3F2EE" },
        violet: "#EE8A2A",
        blaze: "#EE8A2A",
        amber: "#FFD98A",
        pinkpop: "#F9BD60",
        deep: "#0B0B0B",
        periwinkle: "#B8620E",
        rasp: { DEFAULT: "#D64545", tint: "#FBEAEA" },
        safe: "#1F9D6B",
        warn: "#E0901F",
        danger: "#D64545",
        midnight: "#0B0B0B",
        electric: "#B8620E",
        emerald: "#1F9D6B",
        crimson: "#D64545",
        golden: "#F9BD60",
        orange: "#F9BD60",
        orangeLight: "hsl(var(--orange-light))",
        bluePrimary: "hsl(var(--blue-primary))",
        blueLight: "hsl(var(--blue-light))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        card: "hsl(var(--card))",
        "card-foreground": "hsl(var(--card-foreground))",
        popover: "hsl(var(--popover))",
        "popover-foreground": "hsl(var(--popover-foreground))",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 0.25rem)",
        sm: "calc(var(--radius) - 0.5rem)",
      },
      fontFamily: {
        sans: ["Poppins", "system-ui", "sans-serif"],
        kid: ["Poppins", "system-ui", "sans-serif"],
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      transitionTimingFunction: {
        standard: "cubic-bezier(0.2, 0, 0, 1)",
        enter: "cubic-bezier(0.05, 0.7, 0.1, 1)",
        exit: "cubic-bezier(0.3, 0, 0.8, 0.15)",
      },
      boxShadow: {
        sticker: "0 18px 40px -20px rgba(30, 42, 56, 0.35)",
        "sticker-sm": "0 6px 16px -8px rgba(30, 42, 56, 0.3)",
        soft: "0 18px 40px -20px rgba(30, 42, 56, 0.35)",
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        float: "float 6s ease-in-out infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config

export default config
