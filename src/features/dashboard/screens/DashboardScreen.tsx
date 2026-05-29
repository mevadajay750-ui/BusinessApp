import { useLocale } from '@app/hooks/useLocale';
import { LanguageSwitcher } from '@shared/components/LanguageSwitcher';
import { Card, Header, Screen, Text } from '@shared/ui';
import { View } from 'react-native';

const stats = [
  { key: 'sales', value: '₹24,500', color: 'text-emerald-600' },
  { key: 'customers', value: '128', color: 'text-blue-600' },
  { key: 'pending', value: '₹8,200', color: 'text-amber-600' },
] as const;

export function DashboardScreen() {
  const { t } = useLocale();

  return (
    <Screen scrollable>
      <Header
        title={t('dashboard.title')}
        subtitle="Gujarat MSME"
        right={<LanguageSwitcher />}
      />
      <Text variant="bodySm" className="mb-4">
        Welcome back! Here is your business snapshot.
      </Text>
      <View className="gap-3">
        {stats.map(stat => (
          <Card key={stat.key}>
            <Text variant="caption">{t(`dashboard.${stat.key}`)}</Text>
            <Text variant="h2" className={`mt-1 ${stat.color}`}>
              {stat.value}
            </Text>
          </Card>
        ))}
      </View>
    </Screen>
  );
}
