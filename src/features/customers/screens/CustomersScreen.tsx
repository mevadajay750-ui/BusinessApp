import { ROUTES } from '@app/constants/navigation';
import { useLocale } from '@app/hooks/useLocale';
import type { RootStackParamList } from '@app/types/navigation';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Button, Card, EmptyState, Header, Screen, Text } from '@shared/ui';
import { FlatList, Pressable } from 'react-native';

import { mockCustomers } from '../data/mockCustomers';
import type { Customer } from '../types/customer';

export function CustomersScreen() {
  const { t } = useLocale();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const renderItem = ({ item }: { item: Customer }) => (
    <Pressable
      onPress={() => navigation.navigate(ROUTES.CUSTOMER_FORM, { customerId: item.id })}>
      <Card className="mb-3">
        <Text variant="h3">{item.name}</Text>
        <Text variant="bodySm" className="mt-1">
          {item.phone}
        </Text>
        {item.address ? (
          <Text variant="caption" className="mt-1">
            {item.address}
          </Text>
        ) : null}
      </Card>
    </Pressable>
  );

  return (
    <Screen>
      <Header
        title={t('customers.title')}
        right={
          <Button
            label="+"
            variant="primary"
            className="min-h-10 w-10 px-0"
            onPress={() => navigation.navigate(ROUTES.CUSTOMER_FORM, {})}
          />
        }
      />
      <FlatList
        data={mockCustomers}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        ListEmptyComponent={
          <EmptyState title={t('common.empty')} actionLabel={t('customers.add')} />
        }
        contentContainerClassName="pb-6"
        showsVerticalScrollIndicator={false}
      />
    </Screen>
  );
}
