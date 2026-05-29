import { useLocale } from '@app/hooks/useLocale';
import { useNavigation } from '@react-navigation/native';
import { Button, Card, Header, Input, Screen, Text } from '@shared/ui';
import { View } from 'react-native';

export function InvoiceCreateScreen() {
  const { t } = useLocale();
  const navigation = useNavigation();

  return (
    <Screen scrollable>
      <Header title={t('billing.create')} onBack={() => navigation.goBack()} />
      <Card className="mb-4">
        <Text variant="bodySm">
          Invoice builder structure — connect to billing service & SQLite sync.
        </Text>
      </Card>
      <View className="gap-4">
        <Input label="Customer" placeholder="Select customer" />
        <Input label={t('billing.amount')} keyboardType="numeric" placeholder="0" />
        <Input label="Notes" placeholder="Optional" multiline />
      </View>
      <View className="mt-8">
        <Button label={t('common.save')} onPress={() => navigation.goBack()} />
      </View>
    </Screen>
  );
}
