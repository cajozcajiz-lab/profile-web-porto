tailwind.config = {
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        syne: ['Syne', 'sans-serif'],
        serif: ['Italiana', 'serif'],
        sans: ['Plus Jakarta Sans', 'sans-serif'],
      },
      colors: {
        forest: {
          900: '#071e19',
          800: '#0c2d26',
          700: '#144137',
          600: '#1e5a4d',
        },
        sand: {
          50: '#FAF8F5',
          100: '#F4EFEA',
          200: '#E8DFD5',
          300: '#D5C7B8',
          400: '#BAA38D',
          800: '#4A3E34',
          900: '#231B15',
        },
        clay: {
          500: '#C28254',
          600: '#A7683C',
          700: '#844D25',
        },
        accent: '#D4A373'
      },
      backgroundImage: {
        'noise': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.035'/%3E%3C/svg%3E\")",
      }
    }
  }
}
