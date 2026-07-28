export const spacing = {
  '3xs': 2,
  '2xs': 4,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  '2xl': 32,
  '3xl': 48,
  touchMin: 44,
  touchComfort: 48,
  screenPadding: 16,
} as const;

export type Spacing = typeof spacing;
