/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html","./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Noto Sans TC"', 'ui-sans-serif', 'system-ui'],
        body: ['"Noto Sans TC"', 'ui-sans-serif', 'system-ui'],
      },
      boxShadow: {
        soft: "0 8px 24px rgba(0,0,0,0.06)",
      },
    },
  },
  plugins: [],
}
