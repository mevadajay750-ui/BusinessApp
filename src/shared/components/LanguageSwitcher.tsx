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
    <View className="flex-row gap-1 rounded-lg bg-slate-200 p-1 dark:bg-slate-700">
      {locales.map(({ code, label }) => (
        <Pressable
          key={code}
          accessibilityRole="button"
          onPress={() => setLocale(code)}
          className={`rounded-md px-2 py-1 ${locale === code ? 'bg-white dark:bg-slate-900' : ''}`}>
          <Text variant="caption">{label}</Text>
        </Pressable>
      ))}
    </View>
  );
}
