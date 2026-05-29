import { ROUTES } from '@app/constants/navigation';
import { useLocale } from '@app/hooks/useLocale';
import type { RootStackParamList } from '@app/types/navigation';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Button, Header, Screen } from '@shared/ui';
import { FlatList } from 'react-native';

import { InvoiceCard } from '../components/InvoiceCard';
import { mockInvoices } from '../data/mockInvoices';

export function BillingScreen() {
  const { t } = useLocale();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  return (
    <Screen>
      <Header
        title={t('billing.title')}
        right={
          <Button
            label={t('billing.create')}
            variant="secondary"
            className="min-h-10 px-3"
            onPress={() => navigation.navigate(ROUTES.INVOICE_CREATE)}
          />
        }
      />
      <FlatList
        data={mockInvoices}
        keyExtractor={item => item.id}
        renderItem={({ item }) => <InvoiceCard invoice={item} />}
        contentContainerClassName="pb-6"
        showsVerticalScrollIndicator={false}
      />
    </Screen>
  );
}
