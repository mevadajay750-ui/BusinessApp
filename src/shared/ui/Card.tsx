import { cn } from '@app/lib/cn';
import type { PropsWithChildren } from 'react';
import { Pressable, View } from 'react-native';

type Props = PropsWithChildren<{
  onPress?: () => void;
  className?: string;
}>;

export function Card({ children, onPress, className }: Props) {
  const base = cn(
    'rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800',
    className,
  );

  if (onPress) {
    return (
      <Pressable accessibilityRole="button" onPress={onPress} className={base}>
        {children}
      </Pressable>
    );
  }

  return <View className={base}>{children}</View>;
}
