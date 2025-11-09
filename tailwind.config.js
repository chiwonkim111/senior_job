/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontSize: {
        'base': '18px',      // 기본 글씨 크기 증가
        'lg': '22px',        // 큰 글씨
        'xl': '26px',        // 더 큰 글씨
        '2xl': '32px',       // 헤딩용
        '3xl': '40px',       // 큰 헤딩
        '4xl': '48px',       // 메인 타이틀
      },
      colors: {
        // 높은 대비 색상
        primary: {
          50: '#e6f2ff',
          100: '#cce5ff',
          200: '#99ccff',
          300: '#66b2ff',
          400: '#3399ff',
          500: '#0080ff',   // 메인 색상
          600: '#0066cc',
          700: '#004d99',
          800: '#003366',
          900: '#001a33',
        },
      },
      spacing: {
        '18': '4.5rem',     // 큰 터치 영역
        '22': '5.5rem',     // 더 큰 터치 영역
      },
    },
  },
  plugins: [],
}
