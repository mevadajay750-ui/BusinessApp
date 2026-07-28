import { type ThemeMode, useThemeStore } from '@app/store/themeStore';
import { darkColors, lightColors, type ThemeColors } from '@app/theme/colors';
import { darkShadows, lightShadows, type ShadowTokens } from '@app/theme/shadows';
import { useColorScheme as useSystemColorScheme } from 'react-native';

export function useTheme() {
  const systemScheme = useSystemColorScheme();
  const mode = useThemeStore(s => s.mode);
  const setMode = useThemeStore(s => s.setMode);

  const resolved: 'light' | 'dark' =
    mode === 'system' ? (systemScheme === 'dark' ? 'dark' : 'light') : mode;

  const colors: ThemeColors = resolved === 'dark' ? darkColors : lightColors;
  const shadows: ShadowTokens = resolved === 'dark' ? darkShadows : lightShadows;

  return {
    mode,
    setMode,
    resolved,
    colors,
    shadows,
    isDark: resolved === 'dark',
  };
}

export type { ThemeMode };
