import { ROUTES } from '@app/constants/navigation';
import { useTheme } from '@app/hooks/useTheme';
import type { RootStackParamList } from '@app/types/navigation';
import { AuthNavigator } from '@features/auth/navigation/AuthNavigator';
import { InvoiceCreateScreen } from '@features/billing/screens/InvoiceCreateScreen';
import { CustomerFormScreen } from '@features/customers/screens/CustomerFormScreen';
import { SplashScreen } from '@features/splash/screens/SplashScreen';
import { DarkTheme, DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { AppTabNavigator } from './AppTabNavigator';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  const { isDark } = useTheme();

  return (
    <NavigationContainer theme={isDark ? DarkTheme : DefaultTheme}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name={ROUTES.SPLASH} component={SplashScreen} />
        <Stack.Screen name={ROUTES.AUTH} component={AuthNavigator} />
        <Stack.Screen name={ROUTES.APP} component={AppTabNavigator} />
        <Stack.Screen name={ROUTES.CUSTOMER_FORM} component={CustomerFormScreen} />
        <Stack.Screen name={ROUTES.INVOICE_CREATE} component={InvoiceCreateScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
