import { transform } from 'typescript';

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'poppins': ['Inter', 'sans-serif'],
      },
      colors: {
        'primary': '#EA1F27',
        'primary-light': '#D35F5F',
        'primary-dark': '#2C0000',
        'brand-black': '#00012C',
        'primary-bg': '#f7f7f7',
        'primary-shadow': '#E7ECEF',
        'brand-gray': '#969694',
        'brand-green': '#4CAF50',
      },
      borderRadius: {
        'base': '16px',
        'lg': '10px',
        'xl': '32px'
      },
      fontSize: {
        'base': ['16px', {
          lineHeight: '20px'
        }],
        'lg': ['18px', {
          lineHeight: '24px'
        }],
        iconsize: '20px',
        '3xl': ['28px', {
          lineHeight: '36px'
        }],
        'icon': '32px'
      },
      spacing: {
        'base': '30px'
      },
      width: {
        'button': '324px',
        'icon-btn': '15px',
        'catbtn': '157px',
        'iconbtn': '20px'
      },
      height: {
        'button': '58px',
        'bottomtab': '60px',
        'icon-btn': '15px',
        'catbtn': '50px',
        'iconbtn': '20px'
      },
      // Add keyframes for animations
      keyframes: {
        slideLeft: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-100%)' },
        },
        slideRight: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(100%)' },
        },
         slideInFromRight: {
          '0%': {  transform: 'translateX(0)' },
          '100%': { transform: 'translateX(100%)' },
        },
      },
      // Add animation classes
      animation: {
        'slide-left': 'slideLeft 0.3s ease-in-out',
        'slide-right': 'slideRight 0.3s ease-in-out',
        'slide-in-right': 'slideInFromRight 0,3s ease-in-out',
      },
      zIndex: {         
        '100': '100',          
      },   
    },
  },
  plugins: [
    function({ addUtilities }) {
      addUtilities({
        '.start': {
          display: 'flex',
          'align-items': 'start',
          'justify-content': 'start',
        },
        '.center': {
          display: 'flex',
          'align-items': 'center',
          'justify-content': 'center',
        },
        '.start-center': {
          display: 'flex',
          'align-items': 'start',
          'justify-content': 'center',
        },
        '.center-start': {
          display: 'flex',
          'align-items': 'center',
          'justify-content': 'start',
        },
        '.center-between': {
          display: 'flex',
          'align-items': 'center',
          'justify-content': 'space-between',
        },
        '.end': {
          display: 'flex',
          'align-items': 'end',
          'justify-content': 'end',
        },
        '.start-col': {
          display: 'flex',
          'flex-direction': 'column',
          'align-items': 'start',
          'justify-content': 'start',
        },
        '.center-col': {
          display: 'flex',
          'flex-direction': 'column',
          'align-items': 'center',
          'justify-content': 'center',
        },
        '.col-between': {
          display: 'flex',
          'flex-direction': 'column',
          'align-items': 'center',
          'justify-content': 'space-between',
        },
        '.center-start-col': {
          display: 'flex',
          'flex-direction': 'column',
          'align-items': 'center',
          'justify-content': 'start',
        },
        '.center-absolute': {
          position: 'absolute',
          left: '50%',
          top: '50%',
          transform: 'translate(-50%, -50%)',
        },
        '.center-fixed': {
          position: 'fixed',
          left: '50%',
          top: '50%',
          transform: 'translate(-50%, -50%)',
        },
        '.no-spinner': {
          '-webkit-appearance': 'none',
          'margin': '0',
        },
        '.no-spinner::-webkit-inner-spin-button': {
          '-webkit-appearance': 'none',
          'margin': '0',
        },
        '.no-spinner::-webkit-outer-spin-button': {
          '-webkit-appearance': 'none',
          'margin': '0',
        },
        '.no-scrollbar': {
          '-ms-overflow-style': 'none',  // for Internet Explorer and Edge
          'scrollbar-width': 'none',     // for Firefox
        },
        '.no-scrollbar::-webkit-scrollbar': {
          'display': 'none',             // for Chrome, Safari, and Opera
        },
      });
    }
  ],
};