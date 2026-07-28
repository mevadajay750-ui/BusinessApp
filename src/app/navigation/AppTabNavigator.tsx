import { ROUTES } from '@app/constants/navigation';
import { useTheme } from '@app/theme/use-theme';
import type { AppTabParamList } from '@app/types/navigation';
import { BillingScreen } from '@features/billing/screens/BillingScreen';
import { CustomersScreen } from '@features/customers/screens/CustomersScreen';
import { DashboardScreen } from '@features/dashboard/screens/DashboardScreen';
import { SettingsScreen } from '@features/settings/screens/SettingsScreen';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useTheme as useNavTheme } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const Tab = createBottomTabNavigator<AppTabParamList>();

function DashboardTabIcon({ color, size }: { color: string; size: number }) {
  return <Icon name="view-dashboard" size={size} color={color} />;
}

function CustomersTabIcon({ color, size }: { color: string; size: number }) {
  return <Icon name="account-group" size={size} color={color} />;
}

function BillingTabIcon({ color, size }: { color: string; size: number }) {
  return <Icon name="file-document" size={size} color={color} />;
}

function SettingsTabIcon({ color, size }: { color: string; size: number }) {
  return <Icon name="cog" size={size} color={color} />;
}

export function AppTabNavigator() {
  const { colors } = useTheme();
  const navTheme = useNavTheme();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: {
          backgroundColor: navTheme.colors.card,
          borderTopColor: colors.border,
        },
      }}>
      <Tab.Screen
        name={ROUTES.DASHBOARD}
        component={DashboardScreen}
        options={{ tabBarIcon: DashboardTabIcon }}
      />
      <Tab.Screen
        name={ROUTES.CUSTOMERS}
        component={CustomersScreen}
        options={{ tabBarIcon: CustomersTabIcon }}
      />
      <Tab.Screen
        name={ROUTES.BILLING}
        component={BillingScreen}
        options={{ tabBarIcon: BillingTabIcon }}
      />
      <Tab.Screen
        name={ROUTES.SETTINGS}
        component={SettingsScreen}
        options={{ tabBarLabel: 'Settings', tabBarIcon: SettingsTabIcon }}
      />
    </Tab.Navigator>
  );
}
