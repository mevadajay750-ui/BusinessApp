import { useThemeStore } from '@app/store/themeStore';
import { colorScheme } from 'nativewind';
import type { PropsWithChildren } from 'react';
import { useEffect, useState } from 'react';
import { StatusBar, View } from 'react-native';

import { useTheme } from './use-theme';

function ThemeSync({ children }: PropsWithChildren) {
  const mode = useThemeStore(s => s.mode);
  const hydrate = useThemeStore(s => s.hydrate);
  const { isDark } = useTheme();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    hydrate();
    setReady(true);
  }, [hydrate]);

  useEffect(() => {
    if (!ready) {
      return;
    }
    colorScheme.set(mode);
  }, [mode, ready]);

  if (!ready) {
    return <View className="flex-1 bg-background" />;
  }

  return (
    <>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
      {children}
    </>
  );
}

export function ThemeProvider({ children }: PropsWithChildren) {
  return <ThemeSync>{children}</ThemeSync>;
}
