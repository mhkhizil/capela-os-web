import Colors from "@/app/configs/theme/colors";
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      colors: {
        "bg": {
          "unauthenticated": "#FFFFFF",
          "authenticated": "#1D2127",
          "sidebar": "#1D2127",
        },
        "bg-theme-unauthenticated": "#FFFFFF",
        "bg-theme-authenticated": "#1D2127",
        "c-white": "#FFFFFF",
        "c-black": "#212123",
        "c-dark-grey": "#1D2127",
      },
      fontSize: {
        "normal": "14px",
      }
    },
  },
  plugins: [],
};
export default config;
