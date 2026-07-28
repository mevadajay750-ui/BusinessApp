/** @type {import('tailwindcss').Config} */
const themeTokens = require('./tailwind.theme.js');

const withAlpha = variable => `rgb(var(${variable}) / <alpha-value>)`;

module.exports = {
  content: ['./App.tsx', './src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: withAlpha('--color-primary'),
          foreground: withAlpha('--color-primary-foreground'),
        },
        secondary: {
          DEFAULT: withAlpha('--color-secondary'),
          foreground: withAlpha('--color-secondary-foreground'),
        },
        background: withAlpha('--color-background'),
        surface: withAlpha('--color-surface'),
        card: withAlpha('--color-card'),
        border: withAlpha('--color-border'),
        'text-primary': withAlpha('--color-text-primary'),
        'text-secondary': withAlpha('--color-text-secondary'),
        muted: withAlpha('--color-muted'),
        placeholder: withAlpha('--color-placeholder'),
        success: withAlpha('--color-success'),
        warning: withAlpha('--color-warning'),
        danger: withAlpha('--color-danger'),
        info: withAlpha('--color-info'),
        invoice: {
          paid: withAlpha('--color-invoice-paid'),
          pending: withAlpha('--color-invoice-pending'),
          overdue: withAlpha('--color-invoice-overdue'),
          draft: withAlpha('--color-invoice-draft'),
          cancelled: withAlpha('--color-invoice-cancelled'),
        },
        analytics: {
          revenue: withAlpha('--color-analytics-revenue'),
          expense: withAlpha('--color-analytics-expense'),
          profit: withAlpha('--color-analytics-profit'),
          customers: withAlpha('--color-analytics-customers'),
          inventory: withAlpha('--color-analytics-inventory'),
        },
      },
      fontFamily: themeTokens.fontFamily,
      fontSize: themeTokens.fontSize,
      spacing: themeTokens.spacing,
      borderRadius: themeTokens.borderRadius,
      opacity: themeTokens.opacity,
    },
  },
  plugins: [],
};
