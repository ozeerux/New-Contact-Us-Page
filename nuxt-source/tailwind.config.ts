import type { Config } from "tailwindcss";
export default <Partial<Config>>{
  content: ["./components/**/*.vue", "./pages/**/*.vue", "./app.vue"],
  theme: {
    extend: {
      colors: { brand: { DEFAULT: "#c21c22", deep: "#a8171c", soft: "#fdf2f2", softer: "#fbe7e7" } },
      opacity: { 6: "0.06", 8: "0.08", 12: "0.12", 15: "0.15", 35: "0.35", 45: "0.45", 55: "0.55", 65: "0.65", 85: "0.85" },
    },
  },
};
