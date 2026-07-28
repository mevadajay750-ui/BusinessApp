import { useLocale } from '@app/hooks/useLocale';
import { Card, Header, Screen, Text } from '@shared/ui';
import { View } from 'react-native';

const stats = [
  { key: 'sales', value: '₹24,500', color: 'text-analytics-revenue' },
  { key: 'customers', value: '128', color: 'text-analytics-customers' },
  { key: 'pending', value: '₹8,200', color: 'text-analytics-inventory' },
] as const;

export function DashboardScreen() {
  const { t } = useLocale();

  return (
    <Screen scrollable>
      <Header title={t('dashboard.title')} subtitle="Gujarat MSME" />
      <Text variant="caption" className="mb-4">
        Welcome back! Here is your business snapshot.
      </Text>
      <View className="gap-3">
        {stats.map(stat => (
          <Card className="mb-0">
            <Text variant="caption">{t(`dashboard.${stat.key}`)}</Text>
            <Text variant="invoiceAmount" className={`mt-1 ${stat.color}`}>
              {stat.value}
            </Text>
          </Card>
        ))}
      </View>
    </Screen>
  );
}
