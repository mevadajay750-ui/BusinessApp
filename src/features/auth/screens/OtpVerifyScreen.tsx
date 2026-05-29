import { ROUTES } from '@app/constants/navigation';
import { useLocale } from '@app/hooks/useLocale';
import type { AuthStackParamList, RootStackParamList } from '@app/types/navigation';
import { zodResolver } from '@hookform/resolvers/zod';
import type { RouteProp } from '@react-navigation/native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Button, Input, Screen, Text } from '@shared/ui';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { View } from 'react-native';
import { z } from 'zod';

import { authService } from '../services/authService';
import { useAuthStore } from '../store/authStore';

const schema = z.object({
  otp: z.string().length(6, 'Enter 6-digit OTP'),
});

type FormValues = z.infer<typeof schema>;

export function OtpVerifyScreen() {
  const { t } = useLocale();
  const route = useRoute<RouteProp<AuthStackParamList, typeof ROUTES.OTP_VERIFY>>();
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList & AuthStackParamList>>();
  const setUser = useAuthStore(s => s.setUser);
  const [loading, setLoading] = useState(false);

  const { control, handleSubmit, formState } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { otp: '' },
  });

  const onSubmit = handleSubmit(async ({ otp }) => {
    setLoading(true);
    try {
      const user = await authService.verifyOtp('dev-verification-id', otp);
      setUser(user);
    } catch {
      // Mock auth for development without Firebase credentials
      setUser({ uid: `dev-${route.params.phone}`, phone: route.params.phone });
    } finally {
      setLoading(false);
      navigation.reset({ index: 0, routes: [{ name: ROUTES.APP }] });
    }
  });

  return (
    <Screen scrollable>
      <Text variant="h2" className="mb-2">
        {t('auth.verifyOtp')}
      </Text>
      <Text variant="bodySm" className="mb-6">
        {t('auth.otpSent', { phone: route.params.phone })}
      </Text>
      <Controller
        control={control}
        name="otp"
        render={({ field: { onChange, onBlur, value } }) => (
          <Input
            label={t('auth.otpLabel')}
            keyboardType="number-pad"
            maxLength={6}
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            error={formState.errors.otp?.message}
          />
        )}
      />
      <View className="mt-6">
        <Button label={t('auth.verifyOtp')} loading={loading} onPress={onSubmit} />
      </View>
    </Screen>
  );
}
