import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        red: 'rgb(var(--red-rgb) / <alpha-value>)',
        crimson: 'rgb(var(--crimson-rgb) / <alpha-value>)',
        mustard: 'rgb(var(--mustard-rgb) / <alpha-value>)',
        gold: 'rgb(var(--gold-rgb) / <alpha-value>)',
        cream: 'rgb(var(--cream-rgb) / <alpha-value>)',
        charcoal: 'rgb(var(--charcoal-rgb) / <alpha-value>)',
      },
      fontFamily: {
        display: ['"Yatra One"', '"Rozha One"', 'Georgia', 'serif'],
        'display-alt': ['"Rozha One"', '"Yatra One"', 'Georgia', 'serif'],
        sans: ['"Josefin Sans"', '"Helvetica Neue"', 'Arial', 'sans-serif'],
        hindi: ['"Tiro Devanagari Hindi"', '"Yatra One"', 'serif'],
      },
      boxShadow: {
        poster: '6px 6px 0 var(--crimson)',
        'poster-sm': '4px 4px 0 var(--crimson)',
        'poster-charcoal': '6px 6px 0 var(--charcoal)',
        'poster-mustard': '6px 6px 0 var(--mustard)',
        'poster-lg': '10px 10px 0 var(--crimson)',
      },
      borderRadius: {
        none: '0px',
        poster: '2px',
      },
    },
  },
  plugins: [],
} satisfies Config;
