import { cn } from '@app/lib/cn';
import type { ReactNode } from 'react';
import { Pressable, View } from 'react-native';

import { Text } from './Text';

type Props = {
  title: string;
  subtitle?: string;
  onBack?: () => void;
  right?: ReactNode;
  className?: string;
};

export function Header({ title, subtitle, onBack, right, className }: Props) {
  return (
    <View className={cn('mb-4 flex-row items-center justify-between', className)}>
      <View className="flex-1 flex-row items-center gap-2">
        {onBack ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Go back"
            onPress={onBack}
            className="mr-1 min-h-touch min-w-touch items-center justify-center rounded-full bg-secondary">
            <Text variant="label" className="text-text-primary">
              ←
            </Text>
          </Pressable>
        ) : null}
        <View className="flex-1">
          <Text variant="heading2">{title}</Text>
          {subtitle ? (
            <Text variant="caption" className="mt-0.5">
              {subtitle}
            </Text>
          ) : null}
        </View>
      </View>
      {right}
    </View>
  );
}
