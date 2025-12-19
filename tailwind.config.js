/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'brand-start': '#396F97',
        'brand-end': '#9130AE',
      },
      screens: {
        'xs': '475px',
        // Mobile-first breakpoints:
        // Base: 0px (mobile)
        // xs: 475px (small mobile)
        // sm: 640px (large mobile)
        // md: 768px (tablet)
        // lg: 1024px (desktop)
        // xl: 1280px (large desktop)
      },
      spacing: {
        'touch': '44px', // Minimum touch target size
      },
      fontSize: {
        // Mobile-first font sizes
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.5rem' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
        '5xl': ['3rem', { lineHeight: '1' }],
        '6xl': ['3.75rem', { lineHeight: '1' }],
      },
    },
  },
  plugins: [],
};
