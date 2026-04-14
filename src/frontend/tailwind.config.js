import typography from "@tailwindcss/typography";
import containerQueries from "@tailwindcss/container-queries";
import animate from "tailwindcss-animate";

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["index.html", "src/**/*.{js,ts,jsx,tsx,html,css}"],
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
        border: "oklch(var(--border))",
        input: "oklch(var(--input))",
        ring: "oklch(var(--ring) / <alpha-value>)",
        background: "oklch(var(--background))",
        foreground: "oklch(var(--foreground))",
        primary: {
          DEFAULT: "oklch(var(--primary) / <alpha-value>)",
          foreground: "oklch(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "oklch(var(--secondary) / <alpha-value>)",
          foreground: "oklch(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "oklch(var(--destructive) / <alpha-value>)",
          foreground: "oklch(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "oklch(var(--muted) / <alpha-value>)",
          foreground: "oklch(var(--muted-foreground) / <alpha-value>)",
        },
        accent: {
          DEFAULT: "oklch(var(--accent) / <alpha-value>)",
          foreground: "oklch(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "oklch(var(--popover))",
          foreground: "oklch(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "oklch(var(--card))",
          foreground: "oklch(var(--card-foreground))",
        },
        chart: {
          1: "oklch(var(--chart-1))",
          2: "oklch(var(--chart-2))",
          3: "oklch(var(--chart-3))",
          4: "oklch(var(--chart-4))",
          5: "oklch(var(--chart-5))",
        },
        sidebar: {
          DEFAULT: "oklch(var(--sidebar))",
          foreground: "oklch(var(--sidebar-foreground))",
          primary: "oklch(var(--sidebar-primary))",
          "primary-foreground": "oklch(var(--sidebar-primary-foreground))",
          accent: "oklch(var(--sidebar-accent))",
          "accent-foreground": "oklch(var(--sidebar-accent-foreground))",
          border: "oklch(var(--sidebar-border))",
          ring: "oklch(var(--sidebar-ring))",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      boxShadow: {
        xs: "0 1px 2px 0 rgba(0,0,0,0.05)",
        glow: "0 0 20px 0 rgba(0, 217, 255, 0.3)",
        "glow-sm": "0 0 10px 0 rgba(0, 217, 255, 0.2)",
        elevated: "0 20px 40px 0 rgba(0, 0, 0, 0.3)",
        subtle: "0 4px 12px 0 rgba(0, 0, 0, 0.1)",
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
         "fade-in": {
           "0%": { opacity: "0" },
           "100%": { opacity: "1" },
         },
         "fade-in-up": {
           "0%": { opacity: "0", transform: "translateY(10px)" },
           "100%": { opacity: "1", transform: "translateY(0)" },
         },
         "glow-pulse": {
           "0%, 100%": { boxShadow: "0 0 10px rgba(0, 217, 255, 0.2)" },
           "50%": { boxShadow: "0 0 20px rgba(0, 217, 255, 0.4)" },
         },
         "shimmer-slide": {
           "0%": { backgroundPosition: "-200% center" },
           "100%": { backgroundPosition: "200% center" },
         },
         "data-flow": {
           "0%": { transform: "translateY(0)" },
           "100%": { transform: "translateY(2px)" },
         },
         "pulse-glow": {
           "0%, 100%": { opacity: "0.3" },
           "50%": { opacity: "0.8" },
         },
         "grid-scroll": {
           "0%": { transform: "translateY(0)" },
           "100%": { transform: "translateY(25px)" },
         },
         "float-particle": {
           "0%, 100%": { transform: "translateY(0px) scale(1)", opacity: "0.5" },
           "50%": { transform: "translateY(-18px) scale(1.2)", opacity: "1" },
         },
         "float-particle-slow": {
           "0%, 100%": { transform: "translateY(0px) translateX(0px)", opacity: "0.3" },
           "33%": { transform: "translateY(-12px) translateX(6px)", opacity: "0.7" },
           "66%": { transform: "translateY(-6px) translateX(-4px)", opacity: "0.5" },
         },
         "leader-glow": {
           "0%, 100%": { boxShadow: "0 0 15px 2px oklch(0.65 0.22 270 / 0.25), 0 0 30px 4px oklch(0.65 0.22 270 / 0.1)" },
           "50%": { boxShadow: "0 0 25px 4px oklch(0.65 0.22 270 / 0.45), 0 0 50px 8px oklch(0.65 0.22 270 / 0.2)" },
         },
          "stat-shine": {
            "0%": { backgroundPosition: "-200% center" },
            "100%": { backgroundPosition: "200% center" },
          },
          "float-up": {
            "0%": { transform: "translateY(0) scale(1)", opacity: "0.7" },
            "50%": { transform: "translateY(-14px) scale(1.15)", opacity: "1" },
            "100%": { transform: "translateY(-28px) scale(0.8)", opacity: "0" },
          },
          "data-flow-drift": {
            "0%": { transform: "translate(0, 0)", opacity: "0.6" },
            "50%": { transform: "translate(-3px, -12px)", opacity: "1" },
            "100%": { transform: "translate(0, -24px)", opacity: "0" },
          },
          "dot-pulse": {
            "0%, 100%": { opacity: "0.3", transform: "scale(1)" },
            "50%": { opacity: "1", transform: "scale(1.4)" },
          },
       },
       animation: {
         "accordion-down": "accordion-down 0.2s ease-out",
         "accordion-up": "accordion-up 0.2s ease-out",
         "fade-in": "fade-in 0.5s ease-out",
         "fade-in-up": "fade-in-up 0.6s ease-out",
         "glow-pulse": "glow-pulse 3s ease-in-out infinite",
         "shimmer": "shimmer-slide 3s ease-in-out infinite",
         "data-flow": "data-flow 2s ease-in-out infinite",
         "pulse-glow": "pulse-glow 2s ease-in-out infinite",
         "float-particle": "float-particle 3s ease-in-out infinite",
         "float-particle-slow": "float-particle-slow 5s ease-in-out infinite",
         "leader-glow": "leader-glow 3s ease-in-out infinite",
          "stat-shine": "stat-shine 4s linear infinite",
          "float-up": "float-up 2.5s ease-out infinite",
          "data-flow-drift": "data-flow-drift 3s ease-in-out infinite",
          "dot-pulse": "dot-pulse 2s ease-in-out infinite",
         "grid-scroll": "grid-scroll 8s linear infinite",
       },
    },
  },
  plugins: [typography, containerQueries, animate],
};
