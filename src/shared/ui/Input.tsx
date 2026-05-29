import { cn } from '@app/lib/cn';
import { forwardRef } from 'react';
import type { TextInputProps } from 'react-native';
import { TextInput, View } from 'react-native';

import { Text } from './Text';

type Props = TextInputProps & {
  label?: string;
  error?: string;
  containerClassName?: string;
};

export const Input = forwardRef<TextInput, Props>(function Input(
  { label, error, containerClassName, className, ...props },
  ref,
) {
  return (
    <View className={cn('gap-1.5', containerClassName)}>
      {label ? <Text variant="label">{label}</Text> : null}
      <TextInput
        ref={ref}
        placeholderTextColor="#94a3b8"
        className={cn(
          'min-h-12 rounded-xl border border-slate-200 bg-white px-4 text-base text-slate-900 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-50',
          error && 'border-red-500',
          className,
        )}
        {...props}
      />
      {error ? (
        <Text variant="caption" className="text-red-500">
          {error}
        </Text>
      ) : null}
    </View>
  );
});
