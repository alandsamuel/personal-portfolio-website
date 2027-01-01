import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.tsx"],
  theme: {
    colors: {
      transparent: "transparent",
      current: "currentColor",
      ground: "#13171F",
      line: "#2A3140",
      ink: "#F8FAFC",
      soft: "#94A3B8",
      accent: "#00C8FF",
    },
    fontFamily: { sans: ["Archivo", "Archivo Fallback", "Arial", "sans-serif"] },
    extend: {
      fontSize: {
        ui: ["0.9375rem", "1.4"],
        lead: ["clamp(1.1875rem, 1.1rem + 0.35vw, 1.4375rem)", { lineHeight: "1.35", letterSpacing: "-0.01em" }],
        project: ["clamp(1.625rem, 1.2rem + 1.7vw, 2.625rem)", { lineHeight: "1.1", letterSpacing: "-0.025em" }],
        title: ["clamp(1.875rem, 1.5rem + 1.5vw, 2.75rem)", { lineHeight: "1.1", letterSpacing: "-0.025em" }],
        display: ["clamp(2.125rem, 1.3rem + 3.3vw, 4rem)", { lineHeight: "1.08", letterSpacing: "-0.035em" }],
        stat: ["clamp(2.75rem, 1.8rem + 3.6vw, 5rem)", { lineHeight: "1", letterSpacing: "-0.045em" }],
      },
    },
  },
} satisfies Config;
