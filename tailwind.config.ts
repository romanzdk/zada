import type { Config } from "tailwindcss";

const hsl = (name: string) => `hsl(var(--${name}))`;

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: "1rem" },
    extend: {
      fontFamily: { sans: ["Inter Variable", "system-ui", "sans-serif"] },
      colors: {
        border: hsl("border"),
        ring: hsl("ring"),
        background: hsl("background"),
        foreground: hsl("foreground"),
        primary: { DEFAULT: hsl("primary"), foreground: hsl("primary-foreground") },
        destructive: { DEFAULT: hsl("destructive"), foreground: hsl("destructive-foreground") },
        muted: { DEFAULT: hsl("muted"), foreground: hsl("muted-foreground") },
        card: { DEFAULT: hsl("card"), foreground: hsl("card-foreground") },
        routine: { office: hsl("routine-office"), "5min": hsl("routine-5min"), "15min": hsl("routine-15min") },
      },
      borderRadius: { lg: "var(--radius)", "2xl": "1rem" },
    },
  },
} satisfies Config;
