/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          purple: '#8B5CF6',
          blue: '#3B82F6',
          cyan: '#06B6D4',
        },
        secondary: {
          purple: '#A855F7',
          blue: '#60A5FA',
          pink: '#EC4899',
          emerald: '#10B981',
        },
        dark: {
          primary: '#0A0A0F',
          secondary: '#111827',
          tertiary: '#1F2937',
        },
        glass: {
          bg: 'rgba(139, 92, 246, 0.05)',
          border: 'rgba(139, 92, 246, 0.2)',
          shadow: 'rgba(139, 92, 246, 0.1)',
        }
      },
      fontFamily: {
        'display': ['Clash Display', 'sans-serif'],
        'body': ['Manrope', 'sans-serif'],
        'accent': ['Sora', 'sans-serif'],
        'mono': ['JetBrains Mono', 'monospace'],
        'primary': ['Inter', 'sans-serif'],
      },
      fontSize: {
        '8xl': '6rem',
        '9xl': '8rem',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      backdropBlur: {
        '4xl': '72px',
      },
      animation: {
        'gentle-float': 'gentleFloat 20s ease-in-out infinite',
        'gradient-flow': 'gradientFlow 10s ease-in-out infinite',
        'gentle-bounce': 'gentleBounce 4s infinite',
        'gentle-pulse': 'gentlePulse 4s infinite',
        'card-float': 'cardFloat 12s ease-in-out infinite',
        'shimmer': 'shimmer 4s infinite',
      },
      keyframes: {
        gentleFloat: {
          '0%, 100%': { 
            transform: 'translateY(0px)',
            opacity: '0.25'
          },
          '25%': { 
            transform: 'translateY(-10px)',
            opacity: '0.3'
          },
          '50%': { 
            transform: 'translateY(-5px)',
            opacity: '0.28'
          },
          '75%': { 
            transform: 'translateY(-15px)',
            opacity: '0.32'
          }
        },
        gradientFlow: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' }
        },
        gentleBounce: {
          '0%, 20%, 50%, 80%, 100%': { 
            transform: 'translateY(0)' 
          },
          '40%': { 
            transform: 'translateY(-3px)' 
          },
          '60%': { 
            transform: 'translateY(-2px)' 
          }
        },
        gentlePulse: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.6' }
        },
        cardFloat: {
          '0%, 100%': { 
            transform: 'translateY(0px)' 
          },
          '50%': { 
            transform: 'translateY(-8px)' 
          }
        },
        shimmer: {
          '0%': { 
            transform: 'translateX(-100%)',
            opacity: '0'
          },
          '50%': { 
            opacity: '1'
          },
          '100%': { 
            transform: 'translateX(100%)',
            opacity: '0'
          }
        }
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #8B5CF6, #3B82F6, #06B6D4)',
        'gradient-secondary': 'linear-gradient(135deg, #A855F7, #EC4899)',
        'gradient-glass': 'linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(59, 130, 246, 0.05) 50%, rgba(6, 182, 212, 0.1) 100%)',
        'gradient-dark': 'linear-gradient(135deg, rgba(17, 24, 39, 0.5) 0%, rgba(31, 41, 55, 0.3) 100%)',
      },
      boxShadow: {
        'glass': '0 8px 32px rgba(139, 92, 246, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
        'glass-hover': '0 12px 40px rgba(139, 92, 246, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
        'glow': '0 8px 25px rgba(139, 92, 246, 0.3)',
      },
      screens: {
        'xs': '480px',
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
}
