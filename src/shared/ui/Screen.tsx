import { cn } from '@app/lib/cn';
import type { PropsWithChildren } from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type Props = PropsWithChildren<{
  scrollable?: boolean;
  className?: string;
  contentClassName?: string;
}>;

export function Screen({
  children,
  scrollable = false,
  className,
  contentClassName,
}: Props) {
  const content = (
    <View className={cn('flex-1 px-screen py-4', contentClassName)}>{children}</View>
  );

  return (
    <SafeAreaView className={cn('flex-1 bg-background', className)}>
      {scrollable ? (
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerClassName="flex-grow"
          showsVerticalScrollIndicator={false}>
          {content}
        </ScrollView>
      ) : (
        content
      )}
    </SafeAreaView>
  );
}
