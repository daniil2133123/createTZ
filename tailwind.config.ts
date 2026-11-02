import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: 'class',
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)'], // Стандартный шрифт
        mono: ['var(--font-mono)', 'monospace'], // Шрифт для терминала
      },
      colors: {
        orange: { /* ... твои цвета изумрудные ... */ }
      }
    },
  },
  plugins: [],
};
export default config;