export const primitiveColors = {
  emerald: {
    50: '#E8F3EF',
    100: '#C5E4D9',
    200: '#9DD4C3',
    300: '#6BBFA3',
    400: '#3CB792',
    500: '#0F6B52',
    600: '#0D5A45',
    700: '#0A4838',
    800: '#07362A',
    900: '#04241C',
  },
  neutral: {
    50: '#F6F8F7',
    100: '#EDF2F0',
    200: '#DDE5E1',
    300: '#C4D0CB',
    400: '#9AA8A2',
    500: '#7A8A84',
    600: '#5C6B66',
    700: '#4A5752',
    800: '#2E3834',
    900: '#1A2421',
    950: '#141A18',
  },
  amber: {
    500: '#B45309',
    600: '#92400E',
  },
  red: {
    500: '#B91C1C',
    600: '#991B1B',
  },
  teal: {
    500: '#0D9488',
    600: '#0F766E',
  },
  rose: {
    500: '#BE5A5A',
    600: '#A84848',
  },
  blueGreen: {
    500: '#2A7B8C',
    600: '#236878',
  },
} as const;

export const fontFamilies = {
  dmSans: {
    regular: 'DMSans-Regular',
    medium: 'DMSans-Medium',
    semiBold: 'DMSans-SemiBold',
    bold: 'DMSans-Bold',
  },
  notoGujarati: {
    regular: 'NotoSansGujarati-Regular',
    medium: 'NotoSansGujarati-Medium',
    semiBold: 'NotoSansGujarati-SemiBold',
    bold: 'NotoSansGujarati-Bold',
  },
} as const;

export const fontSize = {
  xs: 12,
  sm: 13,
  base: 16,
  md: 17,
  lg: 18,
  xl: 22,
  '2xl': 24,
  '3xl': 28,
  '4xl': 32,
} as const;

export const lineHeight = {
  xs: 16,
  sm: 18,
  base: 22,
  md: 24,
  lg: 24,
  xl: 28,
  '2xl': 30,
  '3xl': 34,
  '4xl': 38,
} as const;

export const fontWeight = {
  regular: '400',
  medium: '500',
  semiBold: '600',
  bold: '700',
} as const;

export const opacity = {
  disabled: 0.5,
  muted: 0.7,
  overlay: 0.4,
} as const;

export const iconSize = {
  xs: 16,
  sm: 20,
  md: 24,
  lg: 28,
  xl: 32,
} as const;

/** Flat token export for AI / tooling consumption */
export const designTokensFlat = {
  colors: primitiveColors,
  fontFamilies,
  fontSize,
  lineHeight,
  fontWeight,
  opacity,
  iconSize,
} as const;
