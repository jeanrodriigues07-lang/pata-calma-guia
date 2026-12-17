import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        body: ["Poppins", "sans-serif"],
        heading: ["Montserrat", "sans-serif"],
        headline: ['"Public Sans"', "sans-serif"],
      },
      colors: {
        caramel: "#b17246",
        red: { brand: "#dd1d1d" },
        brandred: "#dd1d1d",
        ink: "#121212",
        ink2: "#2e2a39",
        check: "#53af01",
        cream: "#fdfbf7",
        line: "#e3e3e3",
        gold: "#dca963",
      },
      keyframes: {
        ticker: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "toast-in": {
          "0%": { opacity: "0", transform: "translate(-50%, 8px)" },
          "100%": { opacity: "1", transform: "translate(-50%, 0)" },
        },
      },
      animation: {
        ticker: "ticker 40s linear infinite",
        "toast-in": "toast-in .2s ease-out",
      },
    },
  },
  plugins: [],
} satisfies Config;
