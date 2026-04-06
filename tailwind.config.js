/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './App.{js,jsx,ts,tsx}',
    './app/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        background: '#F5F0E8',
        primary: '#C4622D',
        accent: '#7D9B76',
        text: '#2C2C2C',
        textLight: '#8A8A8A',
        card: '#EDE8DF',
        subah: '#E8824A',
        raat: '#5C4A3A',
        white: '#FDFAF5'
      },
      fontFamily: {
        'jakarta': ['PlusJakartaSans', 'sans-serif']
      },
      spacing: {
        // Base unit: 4px
        '0.5': '2px',
        '1': '4px',
        '2': '8px',
        '3': '12px',
        '4': '16px',
        '5': '20px', // Screen horizontal padding
        '6': '24px',
        '8': '32px',
        '10': '40px',
        '12': '48px',
        '13': '52px', // Button height minimum
        '15': '60px'  // Bottom nav height
      },
      borderRadius: {
        'card': '16px',
        'button': '12px'
      }
    },
  },
  plugins: [],
};
