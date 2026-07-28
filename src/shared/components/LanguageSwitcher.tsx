import { useLocale } from '@app/hooks/useLocale';
import type { AppLocale } from '@app/localization/i18n';
import { Text } from '@shared/ui';
import { Pressable, View } from 'react-native';

const locales: { code: AppLocale; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'gu', label: 'ગુ' },
];

export function LanguageSwitcher() {
  const { locale, setLocale } = useLocale();

  return (
    <View className="flex-row gap-1 rounded-md bg-secondary p-1">
      {locales.map(({ code, label }) => (
        <Pressable
          key={code}
          accessibilityRole="button"
          onPress={() => setLocale(code)}
          className={`min-h-touch rounded-sm px-3 py-1.5 ${locale === code ? 'bg-card' : ''}`}>
          <Text
            variant="label"
            className={locale === code ? 'text-text-primary' : 'text-muted'}>
            {label}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}
