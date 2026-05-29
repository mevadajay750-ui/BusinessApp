import { useTheme } from '@app/hooks/useTheme';
import { RootNavigator } from '@app/navigation/RootNavigator';
import { AppProviders } from '@app/providers/AppProviders';
import { StatusBar } from 'react-native';

export default function App() {
  const { isDark } = useTheme();

  return (
    <AppProviders>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
      <RootNavigator />
    </AppProviders>
  );
}
