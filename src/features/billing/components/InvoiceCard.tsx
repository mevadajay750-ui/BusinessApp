import { useLocale } from '@app/hooks/useLocale';
import { Card, Text } from '@shared/ui';
import { memo } from 'react';
import { View } from 'react-native';

import type { Invoice } from '../types/invoice';

type Props = {
  invoice: Invoice;
  onPress?: () => void;
};

const statusColor: Record<Invoice['status'], string> = {
  paid: 'text-emerald-600',
  pending: 'text-amber-600',
  overdue: 'text-red-600',
};

function InvoiceCardComponent({ invoice, onPress }: Props) {
  const { t } = useLocale();

  return (
    <Card onPress={onPress} className="mb-3">
      <View className="flex-row items-start justify-between">
        <View>
          <Text variant="h3">{invoice.id}</Text>
          <Text variant="bodySm" className="mt-1">
            {invoice.customerName}
          </Text>
        </View>
        <Text variant="h3">₹{invoice.amount.toLocaleString('en-IN')}</Text>
      </View>
      <View className="mt-3 flex-row justify-between">
        <Text variant="caption">{invoice.createdAt}</Text>
        <Text variant="label" className={statusColor[invoice.status]}>
          {t('billing.status')}: {invoice.status}
        </Text>
      </View>
    </Card>
  );
}

export const InvoiceCard = memo(InvoiceCardComponent);
