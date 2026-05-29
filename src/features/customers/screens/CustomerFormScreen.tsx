import { ROUTES } from '@app/constants/navigation';
import { useLocale } from '@app/hooks/useLocale';
import type { RootStackParamList } from '@app/types/navigation';
import { zodResolver } from '@hookform/resolvers/zod';
import type { RouteProp } from '@react-navigation/native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Button, Input, Screen, Text } from '@shared/ui';
import { Controller, useForm } from 'react-hook-form';
import { View } from 'react-native';
import { z } from 'zod';

import { mockCustomers } from '../data/mockCustomers';

const schema = z.object({
  name: z.string().min(2, 'Name is required'),
  phone: z.string().regex(/^[6-9]\d{9}$/, 'Valid phone required'),
  email: z.string().email().optional().or(z.literal('')),
});

type FormValues = z.infer<typeof schema>;

export function CustomerFormScreen() {
  const { t } = useLocale();
  const navigation = useNavigation();
  const route = useRoute<RouteProp<RootStackParamList, typeof ROUTES.CUSTOMER_FORM>>();
  const existing = mockCustomers.find(c => c.id === route.params?.customerId);

  const { control, handleSubmit } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: existing?.name ?? '',
      phone: existing?.phone ?? '',
      email: existing?.email ?? '',
    },
  });

  const onSubmit = handleSubmit(() => {
    navigation.goBack();
  });

  return (
    <Screen scrollable>
      <Text variant="h2" className="mb-6">
        {existing ? t('customers.edit') : t('customers.add')}
      </Text>
      <View className="gap-4">
        <Controller
          control={control}
          name="name"
          render={({ field: { onChange, value }, fieldState }) => (
            <Input
              label={t('customers.name')}
              value={value}
              onChangeText={onChange}
              error={fieldState.error?.message}
            />
          )}
        />
        <Controller
          control={control}
          name="phone"
          render={({ field: { onChange, value }, fieldState }) => (
            <Input
              label={t('customers.phone')}
              keyboardType="phone-pad"
              maxLength={10}
              value={value}
              onChangeText={onChange}
              error={fieldState.error?.message}
            />
          )}
        />
        <Controller
          control={control}
          name="email"
          render={({ field: { onChange, value } }) => (
            <Input
              label={t('customers.email')}
              keyboardType="email-address"
              value={value}
              onChangeText={onChange}
            />
          )}
        />
      </View>
      <View className="mt-8 gap-3">
        <Button label={t('common.save')} onPress={onSubmit} />
        <Button
          label={t('common.cancel')}
          variant="ghost"
          onPress={() => navigation.goBack()}
        />
      </View>
    </Screen>
  );
}
