import { ROUTES } from '@app/constants/navigation';
import { useLocale } from '@app/hooks/useLocale';
import type { AuthStackParamList } from '@app/types/navigation';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Button, Input, Screen, Text } from '@shared/ui';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { View } from 'react-native';
import { z } from 'zod';

import { authService } from '../services/authService';

const schema = z.object({
  phone: z.string().regex(/^[6-9]\d{9}$/, 'Enter valid 10-digit Indian mobile number'),
});

type FormValues = z.infer<typeof schema>;

export function LoginScreen() {
  const { t } = useLocale();
  const navigation =
    useNavigation<NativeStackNavigationProp<AuthStackParamList, typeof ROUTES.LOGIN>>();
  const [loading, setLoading] = useState(false);
  const [verificationId, setVerificationId] = useState<string | null>(null);

  const { control, handleSubmit, formState } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { phone: '' },
  });

  const onSubmit = handleSubmit(async ({ phone }) => {
    setLoading(true);
    try {
      const id = await authService.sendOtp(phone);
      setVerificationId(id);
      navigation.navigate(ROUTES.OTP_VERIFY, { phone });
    } catch {
      // Dev fallback when Firebase is not configured
      navigation.navigate(ROUTES.OTP_VERIFY, { phone });
    } finally {
      setLoading(false);
    }
  });

  return (
    <Screen scrollable>
      <Text variant="h1" className="mb-2">
        {t('auth.title')}
      </Text>
      <Text variant="bodySm" className="mb-8 text-slate-500">
        {t('splash.tagline')}
      </Text>
      <Controller
        control={control}
        name="phone"
        render={({ field: { onChange, onBlur, value } }) => (
          <Input
            label={t('auth.phoneLabel')}
            placeholder={t('auth.phonePlaceholder')}
            keyboardType="phone-pad"
            maxLength={10}
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            error={formState.errors.phone?.message}
          />
        )}
      />
      <View className="mt-6">
        <Button label={t('auth.sendOtp')} loading={loading} onPress={onSubmit} />
      </View>
      {verificationId ? (
        <Text variant="caption" className="mt-4">
          Dev: verification started
        </Text>
      ) : null}
    </Screen>
  );
}
