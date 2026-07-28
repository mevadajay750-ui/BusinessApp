import { ROUTES } from '@app/constants/navigation';
import { getDatabase } from '@app/database/sqlite';
import { useLocale } from '@app/hooks/useLocale';
import type { RootStackParamList } from '@app/types/navigation';
import { useAuthStore } from '@features/auth/store/authStore';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Text } from '@shared/ui';
import { useEffect, useRef } from 'react';
import { Animated, View } from 'react-native';

export function SplashScreen() {
  const { t } = useLocale();
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList, typeof ROUTES.SPLASH>>();
  const isAuthenticated = useAuthStore(s => s.isAuthenticated);
  const isHydrated = useAuthStore(s => s.isHydrated);
  const scale = useRef(new Animated.Value(0.8)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scale, { toValue: 1, useNativeDriver: true, friction: 6 }),
      Animated.timing(opacity, { toValue: 1, duration: 600, useNativeDriver: true }),
    ]).start();
  }, [opacity, scale]);

  useEffect(() => {
    if (!isHydrated) {
      return;
    }

    const init = async () => {
      try {
        await getDatabase();
      } catch {
        // SQLite may fail on simulator without proper setup
      }

      await new Promise<void>(resolve => setTimeout(resolve, 1800));

      navigation.reset({
        index: 0,
        routes: [{ name: isAuthenticated ? ROUTES.APP : ROUTES.AUTH }],
      });
    };

    void init();
  }, [isAuthenticated, isHydrated, navigation]);

  return (
    <View className="flex-1 items-center justify-center bg-primary">
      <Animated.View style={{ transform: [{ scale }], opacity }} className="items-center">
        <Text variant="h1" className="text-primary-foreground">
          {t('common.appName')}
        </Text>
        <Text variant="body" className="mt-2 text-center text-primary-foreground/80">
          {t('splash.tagline')}
        </Text>
      </Animated.View>
    </View>
  );
}
