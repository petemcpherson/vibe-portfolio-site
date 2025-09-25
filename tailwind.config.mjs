/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        'violent-red': '#E10600',
      },
      fontFamily: {
        'khand': ['Khand', 'sans-serif'],
        'switzer': ['Switzer', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
