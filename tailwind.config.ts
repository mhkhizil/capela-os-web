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
      },
      keyframes:{
        dropdown:{
          '0%':{ opacity: '0',transform: 'translateY(-10%)' },
          '20%':{ opacity: '0.2',transform: 'translateY(-8%)' },
          '40%':{ opacity: '0.4',transform: 'translateY(-6%)' },
          '60%':{ opacity: '0.6',transform: 'translateY(-4%)' },
          '80%':{ opacity: '0.8',transform: 'translateY(-2%)' },
          '100%':{ opacity: '1',transform: 'translateY(0%)' },
        }
      },
      animation:{
        dropdown:'dropdown 0.2s ease-in-out'
      },
      boxShadow:{
        'sub-menu': '0px 4px 4px 0px #FFFFF)',
      }
    },
  },
  plugins: [],
};
export default config;
