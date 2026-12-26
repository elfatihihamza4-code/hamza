import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: { extend: {
    colors: { ink: "#172033", muted: "#748096", paper: "#F7F8FC", brand: "#6558E8", mint: "#DDF7EC", peach: "#FFE9D8" },
    boxShadow: { soft: "0 12px 35px rgba(33, 42, 70, .07)" }
  }},
  plugins: []
};
export default config;
