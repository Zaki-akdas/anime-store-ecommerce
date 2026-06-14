/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Vibrant Anime Brand Colors
        anime: {
          50: '#eef2ff',
          100: '#e0e7ff',
          200: '#c7d2fe',
          300: '#a5b4fc',
          400: '#818cf8',
          500: '#6366f1',  // Main brand indigo
          600: '#4f46e5',
          700: '#4338ca',
          800: '#3730a3',
          900: '#312e81',
          950: '#1e1b4b',
        },
        
        // Beautiful Pink/Purple Accents
        accent: {
          50: '#fdf2f8',
          100: '#fce7f3',
          200: '#fbcfe8',
          300: '#f9a8d4',
          400: '#f472b6',
          500: '#ec4899',  // Main accent pink
          600: '#db2777',
          700: '#be185d',
          800: '#9d174d',
          900: '#831843',
          950: '#500724',
        },
        
        // Neon Green for Highlights
        neon: {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e',  // Main neon green
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#14532d',
          950: '#052e16',
        },
        
        // Cyber Yellow for Special Elements
        cyber: {
          50: '#fef3c7',
          100: '#fde68a',
          200: '#fcd34d',
          300: '#fbbf24',
          400: '#f59e0b',
          500: '#d97706',  // Main cyber orange
          600: '#b45309',
          700: '#92400e',
          800: '#78350f',
          900: '#451a03',
        },
        
        // Professional Dark Theme
        dark: {
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',  // Main dark background
          850: '#192230',  // Darker sections
          900: '#0f172a',  // Darkest elements
          950: '#020617'
        }
      },
      
      backgroundImage: {
        'gradient-anime': 'linear-gradient(135deg, #6366f1 0%, #ec4899 50%, #22c55e 100%)',
        'gradient-cyber': 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #ec4899 100%)',
        'gradient-neon': 'linear-gradient(135deg, #22c55e 0%, #06b6d4 50%, #6366f1 100%)',
        'gradient-dark': 'linear-gradient(135deg, #1e293b 0%, #334155 100%)',
        'gradient-glow': 'radial-gradient(circle at center, rgba(99, 102, 241, 0.15) 0%, transparent 70%)',
        'gradient-mesh': 'conic-gradient(from 0deg at 50% 50%, #6366f1, #ec4899, #22c55e, #f59e0b, #6366f1)',
        'gradient-aurora': 'linear-gradient(45deg, #6366f1, #8b5cf6, #ec4899, #22c55e, #06b6d4)',
      },
      
      boxShadow: {
        'anime': '0 10px 25px -5px rgba(99, 102, 241, 0.25), 0 8px 10px -6px rgba(99, 102, 241, 0.1)',
        'anime-lg': '0 20px 40px -5px rgba(99, 102, 241, 0.4), 0 10px 20px -5px rgba(99, 102, 241, 0.2)',
        'accent': '0 10px 25px -5px rgba(236, 72, 153, 0.25), 0 8px 10px -6px rgba(236, 72, 153, 0.1)',
        'accent-lg': '0 20px 40px -5px rgba(236, 72, 153, 0.4), 0 10px 20px -5px rgba(236, 72, 153, 0.2)',
        'neon': '0 0 20px rgba(34, 197, 94, 0.5), 0 0 40px rgba(34, 197, 94, 0.3)',
        'neon-lg': '0 0 30px rgba(34, 197, 94, 0.7), 0 0 60px rgba(34, 197, 94, 0.4)',
        'cyber': '0 0 20px rgba(245, 158, 11, 0.5), 0 0 40px rgba(245, 158, 11, 0.3)',
        'glow': '0 0 20px rgba(99, 102, 241, 0.4), 0 0 40px rgba(99, 102, 241, 0.2)',
        'glow-lg': '0 0 30px rgba(99, 102, 241, 0.6), 0 0 60px rgba(99, 102, 241, 0.3)',
        'rainbow': '0 0 30px rgba(99, 102, 241, 0.3), 0 0 60px rgba(236, 72, 153, 0.2), 0 0 90px rgba(34, 197, 94, 0.1)',
        'epic': '0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 60px rgba(99, 102, 241, 0.3)',
        'float': '0 15px 35px rgba(0, 0, 0, 0.1), 0 5px 15px rgba(0, 0, 0, 0.08)',
      },
      
      animation: {
        // Entrance Animations
        'fade-in': 'fadeIn 0.8s ease-out',
        'fade-in-up': 'fadeInUp 0.8s ease-out',
        'fade-in-down': 'fadeInDown 0.8s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'slide-in-left': 'slideInLeft 0.7s ease-out',
        'slide-in-right': 'slideInRight 0.7s ease-out',
        'zoom-in': 'zoomIn 0.5s ease-out',
        'zoom-out': 'zoomOut 0.5s ease-out',
        'bounce-in': 'bounceIn 0.8s ease-out',
        'flip': 'flip 0.6s ease-in-out',
        
        // Continuous Animations
        'bounce-gentle': 'bounceGentle 2s infinite',
        'pulse-glow': 'pulseGlow 3s infinite',
        'float': 'float 4s ease-in-out infinite',
        'wiggle': 'wiggle 1s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'rotate-slow': 'rotate 20s linear infinite',
        'scale-pulse': 'scalePulse 2s infinite',
        'neon-pulse': 'neonPulse 2s infinite',
        'rainbow-glow': 'rainbowGlow 3s infinite',
        'aurora': 'aurora 8s ease-in-out infinite',
        
        // Gradient Animations
        'gradient-x': 'gradientX 15s ease infinite',
        'gradient-y': 'gradientY 15s ease infinite',
        'gradient-xy': 'gradientXY 15s ease infinite',
        'gradient-spin': 'gradientSpin 8s linear infinite',
        
        // Special Effects
        'typewriter': 'typewriter 4s steps(40) 1s 1 normal both',
        'glow-breathing': 'glowBreathing 4s ease-in-out infinite',
        'levitate': 'levitate 6s ease-in-out infinite',
        'matrix': 'matrix 20s linear infinite',
      },
      
      keyframes: {
        // Entrance Animations
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInDown: {
          '0%': { opacity: '0', transform: 'translateY(-30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInLeft: {
          '0%': { opacity: '0', transform: 'translateX(-30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        zoomIn: {
          '0%': { opacity: '0', transform: 'scale(0.8)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        zoomOut: {
          '0%': { opacity: '1', transform: 'scale(1)' },
          '100%': { opacity: '0', transform: 'scale(0.8)' },
        },
        bounceIn: {
          '0%': { transform: 'scale(0.3)', opacity: '0' },
          '50%': { transform: 'scale(1.05)' },
          '70%': { transform: 'scale(0.9)' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        flip: {
          '0%': { transform: 'rotateY(0)' },
          '100%': { transform: 'rotateY(180deg)' },
        },
        
        // Continuous Animations
        bounceGentle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-5px)' },
        },
        pulseGlow: {
          '0%, 100%': { 
            boxShadow: '0 0 20px rgba(99, 102, 241, 0.4), 0 0 40px rgba(99, 102, 241, 0.2)',
            transform: 'scale(1)'
          },
          '50%': { 
            boxShadow: '0 0 30px rgba(99, 102, 241, 0.8), 0 0 60px rgba(99, 102, 241, 0.4)',
            transform: 'scale(1.02)'
          },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '33%': { transform: 'translateY(-10px) rotate(1deg)' },
          '66%': { transform: 'translateY(-5px) rotate(-1deg)' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
        scalePulse: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.05)' },
        },
        neonPulse: {
          '0%, 100%': { 
            textShadow: '0 0 5px #22c55e, 0 0 10px #22c55e, 0 0 15px #22c55e',
            filter: 'brightness(1)'
          },
          '50%': { 
            textShadow: '0 0 10px #22c55e, 0 0 20px #22c55e, 0 0 30px #22c55e',
            filter: 'brightness(1.2)'
          },
        },
        rainbowGlow: {
          '0%': { boxShadow: '0 0 30px rgba(99, 102, 241, 0.5)' },
          '25%': { boxShadow: '0 0 30px rgba(236, 72, 153, 0.5)' },
          '50%': { boxShadow: '0 0 30px rgba(34, 197, 94, 0.5)' },
          '75%': { boxShadow: '0 0 30px rgba(245, 158, 11, 0.5)' },
          '100%': { boxShadow: '0 0 30px rgba(99, 102, 241, 0.5)' },
        },
        aurora: {
          '0%, 100%': { 
            backgroundPosition: '0% 50%',
            transform: 'rotate(0deg) scale(1)'
          },
          '50%': { 
            backgroundPosition: '100% 50%',
            transform: 'rotate(180deg) scale(1.1)'
          },
        },
        
        // Gradient Animations
        gradientX: {
          '0%, 100%': {
            'background-size': '200% 200%',
            'background-position': 'left center'
          },
          '50%': {
            'background-size': '200% 200%',
            'background-position': 'right center'
          },
        },
        gradientY: {
          '0%, 100%': {
            'background-size': '200% 200%',
            'background-position': 'center top'
          },
          '50%': {
            'background-size': '200% 200%',
            'background-position': 'center bottom'
          },
        },
        gradientXY: {
          '0%, 100%': {
            'background-size': '400% 400%',
            'background-position': 'left center'
          },
          '50%': {
            'background-size': '400% 400%',
            'background-position': 'right center'
          },
        },
        gradientSpin: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        
        // Special Effects
        typewriter: {
          'from': { width: '0' },
          'to': { width: '100%' },
        },
        glowBreathing: {
          '0%, 100%': { 
            boxShadow: '0 0 20px rgba(99, 102, 241, 0.5)',
            filter: 'brightness(1)'
          },
          '50%': { 
            boxShadow: '0 0 40px rgba(99, 102, 241, 0.8)',
            filter: 'brightness(1.2)'
          },
        },
        levitate: {
          '0%, 100%': { 
            transform: 'translateY(0px) rotateX(0deg) rotateY(0deg)',
            boxShadow: '0 0 20px rgba(99, 102, 241, 0.3)'
          },
          '50%': { 
            transform: 'translateY(-20px) rotateX(5deg) rotateY(5deg)',
            boxShadow: '0 20px 40px rgba(99, 102, 241, 0.5)'
          },
        },
        matrix: {
          '0%': { 
            transform: 'translateY(-100%) rotateX(0deg)',
            opacity: '0'
          },
          '50%': { 
            transform: 'translateY(0%) rotateX(180deg)',
            opacity: '1'
          },
          '100%': { 
            transform: 'translateY(100%) rotateX(360deg)',
            opacity: '0'
          },
        }
      },
      
      backdropBlur: {
        'xs': '2px',
      },
      
      borderRadius: {
        'anime': '20px',
        'anime-lg': '32px'
      },
      
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
        'heading': ['Lexend', 'Inter', 'system-ui', 'sans-serif'],
        'mono': ['JetBrains Mono', 'Fira Code', 'monospace']
      },
    },
  },
  plugins: [],
}
