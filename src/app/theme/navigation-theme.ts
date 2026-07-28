import type { ThemeColors } from '@app/theme/colors';
import type { Theme } from '@react-navigation/native';

export function buildNavigationTheme(colors: ThemeColors, isDark: boolean): Theme {
  return {
    dark: isDark,
    colors: {
      primary: colors.primary,
      background: colors.background,
      card: colors.card,
      text: colors.textPrimary,
      border: colors.border,
      notification: colors.danger,
    },
    fonts: {
      regular: { fontFamily: 'DMSans-Regular', fontWeight: '400' },
      medium: { fontFamily: 'DMSans-Medium', fontWeight: '500' },
      bold: { fontFamily: 'DMSans-Bold', fontWeight: '700' },
      heavy: { fontFamily: 'DMSans-Bold', fontWeight: '700' },
    },
  };
}
