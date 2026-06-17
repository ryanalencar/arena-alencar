import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        arena: {
          black: "#050505",
          charcoal: "#101010",
          graphite: "#191919",
          pink: "#ff1f8f",
          pinkSoft: "#ff62b3",
          sand: "#f3efe7"
        }
      },
      boxShadow: {
        glow: "0 0 40px rgba(255, 31, 143, 0.28)"
      }
    }
  },
  plugins: []
} satisfies Config;
