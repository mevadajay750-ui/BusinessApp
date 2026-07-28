import { cn } from '@app/lib/cn';
import { useTheme } from '@app/theme/use-theme';
import type { TextInputProps } from 'react-native';
import { TextInput, View } from 'react-native';

import { Text } from './Text';

type Props = TextInputProps & {
  label?: string;
  error?: string;
  containerClassName?: string;
};

export function Input({ label, error, containerClassName, className, ...props }: Props) {
  const { colors } = useTheme();

  return (
    <View className={cn('gap-1.5', containerClassName)}>
      {label ? <Text variant="label">{label}</Text> : null}
      <TextInput
        placeholderTextColor={colors.placeholder}
        className={cn(
          'min-h-touch-comfort rounded-md border border-border bg-card px-4 font-dm-sans text-base text-text-primary',
          error && 'border-danger',
          className,
        )}
        {...props}
      />
      {error ? (
        <Text variant="caption" className="text-danger">
          {error}
        </Text>
      ) : null}
    </View>
  );
}
