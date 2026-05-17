import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        neon: {
          green: "#39ff14",
          cyan: "#00f0ff",
          purple: "#bf00ff",
          pink: "#ff00ff",
        },
        dark: {
          bg: "#0a0a0f",
          card: "#12121a",
          border: "#1e1e2e",
        },
      },
      boxShadow: {
        "neon-green": "0 0 10px #39ff14, 0 0 20px #39ff14, 0 0 40px #39ff14",
        "neon-cyan": "0 0 10px #00f0ff, 0 0 20px #00f0ff, 0 0 40px #00f0ff",
        "neon-purple": "0 0 10px #bf00ff, 0 0 20px #bf00ff, 0 0 40px #bf00ff",
        "neon-pink": "0 0 10px #ff00ff, 0 0 20px #ff00ff, 0 0 40px #ff00ff",
      },
      animation: {
        "glow-pulse": "glowPulse 2s ease-in-out infinite",
        "float": "float 3s ease-in-out infinite",
      },
      keyframes: {
        glowPulse: {
          "0%, 100%": { opacity: "0.5", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.05)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
