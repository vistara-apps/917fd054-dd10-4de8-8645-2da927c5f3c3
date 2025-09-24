/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(210, 30%, 95%)',
        text: 'hsl(210, 40%, 20%)',
        accent: 'hsl(320, 70%, 60%)',
        border: 'hsl(210, 20%, 85%)',
        primary: 'hsl(200, 80%, 50%)',
        surface: 'hsl(0, 0%, 100%)',
        'text-muted': 'hsl(210, 20%, 50%)',
      },
      borderRadius: {
        lg: '12px',
        md: '8px',
        sm: '4px',
      },
      boxShadow: {
        card: '0 2px 8px hsla(210, 40%, 20%, 0.08)',
      },
      spacing: {
        lg: '16px',
        md: '8px',
        sm: '4px',
        xl: '24px',
      },
      transitionDuration: {
        base: '200ms',
        fast: '100ms',
      },
      transitionTimingFunction: {
        'ease-in-out': 'ease-in-out',
      },
    },
  },
  plugins: [],
}

