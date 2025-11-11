import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#FFFFFF",
        foreground: "#0B0B0C",
        ink: {
          DEFAULT: "#0B0B0C",
          muted: "#6B7280",
        },
        accent: {
          DEFAULT: "#00E0C7",
          hover: "#00C4B0",
        },
        card: {
          DEFAULT: "#F7F9FB",
          border: "#E5E7EB",
        },
      },
      borderRadius: {
        DEFAULT: "8px",
        lg: "12px",
        md: "8px",
        sm: "4px",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
      },
      maxWidth: {
        'content': '1200px',
      },
      boxShadow: {
        'accent': '0 0 0 1px rgba(0, 224, 199, 0.3)',
        'accent-glow': '0 0 0 1px #00E0C7, 0 0 12px rgba(0, 224, 199, 0.4)',
        'card': '0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06)',
      },
    },
  },
  plugins: [],
};

export default config;
