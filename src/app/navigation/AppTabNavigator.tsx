import { ROUTES } from '@app/constants/navigation';
import type { AppTabParamList } from '@app/types/navigation';
import { BillingScreen } from '@features/billing/screens/BillingScreen';
import { CustomersScreen } from '@features/customers/screens/CustomersScreen';
import { DashboardScreen } from '@features/dashboard/screens/DashboardScreen';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const Tab = createBottomTabNavigator<AppTabParamList>();

export function AppTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#2563eb',
        tabBarInactiveTintColor: '#94a3b8',
        tabBarIcon: ({ color, size }) => {
          const iconMap: Record<keyof AppTabParamList, string> = {
            [ROUTES.DASHBOARD]: 'view-dashboard',
            [ROUTES.CUSTOMERS]: 'account-group',
            [ROUTES.BILLING]: 'file-document',
          };
          return (
            <Icon
              name={iconMap[route.name as keyof AppTabParamList]}
              size={size}
              color={color}
            />
          );
        },
      })}>
      <Tab.Screen name={ROUTES.DASHBOARD} component={DashboardScreen} />
      <Tab.Screen name={ROUTES.CUSTOMERS} component={CustomersScreen} />
      <Tab.Screen name={ROUTES.BILLING} component={BillingScreen} />
    </Tab.Navigator>
  );
}
