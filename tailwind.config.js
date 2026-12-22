/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          green: '#2E7D32',
          'green-dark': '#1F5A23',
          'green-light': '#E8F3E8',
          lime: '#8BC34A',
          'lime-soft': '#DCEFC3',
          cream: '#FFF8E7',
          'cream-dark': '#F5EAD1',
          brown: '#6D4C41',
          'brown-light': '#8D6E63',
          charcoal: '#1F2937',
          muted: '#4B5563',
          orange: '#FF8A3D',
          'orange-hover': '#F07422',
        },
      },
      fontFamily: {
        heading: ['Poppins', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 8px 30px rgba(31, 41, 55, 0.06)',
        card: '0 12px 32px -8px rgba(46, 125, 50, 0.10)',
        lift: '0 20px 44px -12px rgba(31, 41, 55, 0.14)',
        cta: '0 10px 26px -6px rgba(255, 138, 61, 0.45)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      backgroundImage: {
        'organic-glow':
          'radial-gradient(circle at 20% 20%, rgba(139, 195, 74, 0.18), transparent 45%), radial-gradient(circle at 80% 10%, rgba(255, 138, 61, 0.12), transparent 40%)',
        'leaf-gradient':
          'linear-gradient(135deg, #2E7D32 0%, #3E8E41 55%, #558B2F 100%)',
      },
    },
  },
  plugins: [],
};
