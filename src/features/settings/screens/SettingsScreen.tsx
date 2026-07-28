import { ROUTES } from '@app/constants/navigation';
import { useLocale } from '@app/hooks/useLocale';
import { type ThemeMode, useTheme } from '@app/theme/use-theme';
import type { RootStackParamList } from '@app/types/navigation';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { LanguageSwitcher } from '@shared/components/LanguageSwitcher';
import { Button, Card, Header, Screen, Text } from '@shared/ui';
import { Pressable, View } from 'react-native';

const themeModes: { mode: ThemeMode; labelKey: string }[] = [
  { mode: 'light', labelKey: 'settings.themeLight' },
  { mode: 'dark', labelKey: 'settings.themeDark' },
  { mode: 'system', labelKey: 'settings.themeSystem' },
];

export function SettingsScreen() {
  const { t } = useLocale();
  const { mode, setMode } = useTheme();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  return (
    <Screen scrollable>
      <Header title={t('settings.title')} subtitle={t('settings.subtitle')} />

      <Card className="mb-4">
        <Text variant="heading3">{t('settings.appearance')}</Text>
        <Text variant="caption" className="mb-3 mt-1">
          {t('settings.appearanceHint')}
        </Text>
        <View className="flex-row flex-wrap gap-2">
          {themeModes.map(({ mode: themeMode, labelKey }) => (
            <Pressable
              key={themeMode}
              accessibilityRole="button"
              onPress={() => setMode(themeMode)}
              className={`min-h-touch rounded-md px-4 py-2 ${
                mode === themeMode ? 'bg-primary' : 'bg-secondary'
              }`}>
              <Text
                variant="label"
                className={
                  mode === themeMode ? 'text-primary-foreground' : 'text-text-primary'
                }>
                {t(labelKey)}
              </Text>
            </Pressable>
          ))}
        </View>
      </Card>

      <Card className="mb-4">
        <Text variant="heading3">{t('settings.language')}</Text>
        <Text variant="caption" className="mb-3 mt-1">
          {t('settings.languageHint')}
        </Text>
        <LanguageSwitcher />
      </Card>

      <Card className="mb-4">
        <Text variant="heading3">{t('settings.designSystem')}</Text>
        <Text variant="caption" className="mb-3 mt-1">
          {t('settings.designSystemHint')}
        </Text>
        <Button
          label={t('settings.openShowcase')}
          variant="secondary"
          onPress={() => navigation.navigate(ROUTES.THEME_SHOWCASE)}
        />
      </Card>
    </Screen>
  );
}
