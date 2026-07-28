import { lightColors } from './colors';
import { lightShadows } from './shadows';

export const lightTheme = {
  colors: lightColors,
  shadows: lightShadows,
} as const;

export type AppTheme = typeof lightTheme;
