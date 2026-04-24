// tailwind.config.js
module.exports = {
  darkMode: 'class',
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        'invoice-purple': '#7C5DFA', // Buttons, icons
        'invoice-purple-light': '#9277FF', // Hover state
        'invoice-dark-sidebar': '#373B53', // Sidebar background
        'invoice-dark-main': '#141625', // Main background (not visible here, but common in this design type)
        'invoice-text-light': '#888EB0', // Secondary text
        'invoice-pending-bg': 'rgba(255, 143, 0, 0.06)', // Status background
        'invoice-pending-text': '#FF8F00', // Status text
        'dark-bg-paper': '#1E2139',      // The color of the invoice cards in dark mode
        'dark-bg-main': '#141625',       // The main background
        'dark-text-white': '#DFE3FA',
      },
      fontFamily: {
        'spartan': ['League Spartan', 'sans-serif'], // The font used in the design
      },
      keyframes: {
      slideIn: {
        '0%': { transform: 'translateX(-100%)' },
        '100%': { transform: 'translateX(0)' },
      }
    },
      animation: {
       'slide-in': 'slideIn 0.4s ease-out forwards',
    } 
    },
  },
  plugins: [],
}
