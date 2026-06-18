import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        hakji: {
          yellow: "#F4D045",
          blue: "#3A82E5",
          ink: "#333333",
          line: "#DDDDDD",
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
