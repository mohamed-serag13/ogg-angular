import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    "./src/**/*.{html,ts}",
    "./src/**/*.html",
    "./src/**/*.ts"
  ],
  theme: {
    extend: {
    },
  },
  plugins: [],
}

export default config;
