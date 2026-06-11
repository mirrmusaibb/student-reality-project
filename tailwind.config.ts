import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1.25rem",
        md: "2rem"
      }
    },
    extend: {
      colors: {
        bg: "#F7F8F7",
        surface: "#FFFFFF",
        "surface-subtle": "#FAFAFA",
        text: "#1F2428",
        muted: "#667085",
        border: "#E4E7EC",
        accent: "#2D7D78",
        "accent-soft": "#E6F3F1",
        reflect: "#4B5EAA",
        success: "#2F855A",
        warning: "#B7791F",
        danger: "#B42318"
      },
      boxShadow: {
        soft: "0 20px 60px rgba(31, 36, 40, 0.08)",
        line: "0 0 0 1px rgba(228, 231, 236, 0.9)"
      },
      borderRadius: {
        sm: "6px",
        md: "8px",
        lg: "12px"
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif"
        ]
      },
      transitionTimingFunction: {
        premium: "cubic-bezier(0.2, 0.8, 0.2, 1)"
      }
    }
  },
  plugins: []
};

export default config;
