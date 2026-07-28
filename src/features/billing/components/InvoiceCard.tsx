import { useLocale } from '@app/hooks/useLocale';
import { Badge, Card, Text } from '@shared/ui';
import { memo } from 'react';
import { View } from 'react-native';

import type { Invoice } from '../types/invoice';

type Props = {
  invoice: Invoice;
  onPress?: () => void;
};

const statusBadgeVariant: Record<Invoice['status'], 'paid' | 'pending' | 'overdue'> = {
  paid: 'paid',
  pending: 'pending',
  overdue: 'overdue',
};

function InvoiceCardComponent({ invoice, onPress }: Props) {
  const { t } = useLocale();

  return (
    <Card onPress={onPress} className="mb-3">
      <View className="flex-row items-start justify-between">
        <View>
          <Text variant="heading3">{invoice.id}</Text>
          <Text variant="caption" className="mt-1">
            {invoice.customerName}
          </Text>
        </View>
        <Text variant="invoiceAmount">₹{invoice.amount.toLocaleString('en-IN')}</Text>
      </View>
      <View className="mt-3 flex-row items-center justify-between">
        <Text variant="caption">{invoice.createdAt}</Text>
        <Badge
          label={`${t('billing.status')}: ${invoice.status}`}
          variant={statusBadgeVariant[invoice.status]}
        />
      </View>
    </Card>
  );
}

export const InvoiceCard = memo(InvoiceCardComponent);
