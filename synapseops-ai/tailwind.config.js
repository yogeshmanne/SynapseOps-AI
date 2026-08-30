/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./src/pages/**/*.{js,jsx}', './src/components/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef4ff',
          100: '#d9e6ff',
          400: '#6d8bff',
          500: '#4763f0',
          600: '#3548d6',
          700: '#2a39ab',
        },
        agent: {
          planner: '#8b5cf6',
          execution: '#3b82f6',
          validation: '#10b981',
          recovery: '#f59e0b',
          monitoring: '#64748b',
        },
      },
    },
  },
  plugins: [],
};
