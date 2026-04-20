import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: { "2xl": "1200px" },
    },
    extend: {
      colors: {
        bgDeep: "#0A0C0F",
        surface: "#10131A",
        surface2: "#14192A",
        subtle: "#A09880",
        cream: "#E8E2D5",
        gold: "#C6A84B",
        goldDim: "#8B7A5A",
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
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
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        profit: "hsl(var(--profit))",
        loss: "hsl(var(--loss))",
        warning: "hsl(var(--warning))",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "Playfair Display", "Georgia", "serif"],
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "JetBrains Mono", "monospace"],
      },
      borderRadius: {
        sm: "calc(var(--radius) - 2px)",
        md: "var(--radius)",
        lg: "10px",
      },
      boxShadow: {
        panel: "0 8px 32px rgba(0,0,0,0.5)",
        gold: "0 4px 14px hsla(43,55%,54%,0.25), inset 0 1px 0 hsla(0,0%,100%,0.2)",
        goldLift: "0 6px 18px hsla(43,55%,54%,0.3), inset 0 1px 0 hsla(0,0%,100%,0.2)",
      },
      keyframes: {
        "pulse-live": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.3" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(18px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "vigil-pulse": {
          "0%": { boxShadow: "0 0 0 0 rgba(74,155,127,0.55)" },
          "70%": { boxShadow: "0 0 0 6px rgba(74,155,127,0)" },
          "100%": { boxShadow: "0 0 0 0 rgba(74,155,127,0)" },
        },
      },
      animation: {
        "pulse-live": "pulse-live 1.8s ease-in-out infinite",
        "fade-up": "fade-up 0.55s ease both",
        "fade-up-delay": "fade-up 0.55s ease 0.18s both",
        "vigil-pulse": "vigil-pulse 2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
