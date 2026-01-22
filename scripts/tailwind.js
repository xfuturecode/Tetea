tailwind.config = {
  theme: {
    extend: {
      colors: {
        primary: '#0F766E', // Teal 700 - Professional & Trustworthy
        primaryLight: '#14B8A6', // Teal 500
        primaryDark: '#0D5F56',
        secondary: '#F59E0B', // Amber 500 - Warmth & Hope
        dark: '#111827',
        light: '#F9FAFB',
      },
      fontFamily: {
        sans: ['Montserrat', 'sans-serif'],
        display: ['Montserrat', 'sans-serif'],
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(to right, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.85) 50%, rgba(255,255,255,0) 100%)',
      }
    }
  }
}