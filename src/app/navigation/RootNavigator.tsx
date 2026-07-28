import { ROUTES } from '@app/constants/navigation';
import { buildNavigationTheme } from '@app/theme/navigation-theme';
import { useTheme } from '@app/theme/use-theme';
import type { RootStackParamList } from '@app/types/navigation';
import { AuthNavigator } from '@features/auth/navigation/AuthNavigator';
import { InvoiceCreateScreen } from '@features/billing/screens/InvoiceCreateScreen';
import { CustomerFormScreen } from '@features/customers/screens/CustomerFormScreen';
import { ThemeShowcaseScreen } from '@features/settings/screens/ThemeShowcaseScreen';
import { SplashScreen } from '@features/splash/screens/SplashScreen';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useMemo } from 'react';

import { AppTabNavigator } from './AppTabNavigator';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  const { isDark, colors } = useTheme();
  const navigationTheme = useMemo(
    () => buildNavigationTheme(colors, isDark),
    [colors, isDark],
  );

  return (
    <NavigationContainer theme={navigationTheme}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name={ROUTES.SPLASH} component={SplashScreen} />
        <Stack.Screen name={ROUTES.AUTH} component={AuthNavigator} />
        <Stack.Screen name={ROUTES.APP} component={AppTabNavigator} />
        <Stack.Screen name={ROUTES.CUSTOMER_FORM} component={CustomerFormScreen} />
        <Stack.Screen name={ROUTES.INVOICE_CREATE} component={InvoiceCreateScreen} />
        <Stack.Screen name={ROUTES.THEME_SHOWCASE} component={ThemeShowcaseScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
