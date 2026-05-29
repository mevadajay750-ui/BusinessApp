import { useThemeStore } from '@app/store/themeStore';
import { darkColors, lightColors, type ThemeColors } from '@app/theme';
import { useColorScheme } from 'react-native';

export function useTheme() {
  const systemScheme = useColorScheme();
  const mode = useThemeStore(s => s.mode);
  const setMode = useThemeStore(s => s.setMode);

  const resolved =
    mode === 'system' ? (systemScheme === 'dark' ? 'dark' : 'light') : mode;

  const colors: ThemeColors = resolved === 'dark' ? darkColors : lightColors;

  return {
    mode,
    setMode,
    resolved,
    colors,
    isDark: resolved === 'dark',
  };
}
