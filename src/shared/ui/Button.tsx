import { cn } from '@app/lib/cn';
import { useTheme } from '@app/theme/use-theme';
import type { PressableProps } from 'react-native';
import { ActivityIndicator, Pressable } from 'react-native';

import { Text } from './Text';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';

type Props = PressableProps & {
  label: string;
  variant?: Variant;
  loading?: boolean;
  className?: string;
  labelClassName?: string;
};

const variantStyles: Record<Variant, string> = {
  primary: 'bg-primary active:opacity-90',
  secondary: 'bg-secondary active:opacity-80',
  ghost: 'bg-transparent border border-border active:opacity-80',
  danger: 'bg-danger active:opacity-90',
};

const labelStyles: Record<Variant, string> = {
  primary: 'text-primary-foreground',
  secondary: 'text-secondary-foreground',
  ghost: 'text-text-primary',
  danger: 'text-primary-foreground',
};

export function Button({
  label,
  variant = 'primary',
  loading = false,
  disabled,
  className,
  labelClassName,
  ...props
}: Props) {
  const { colors } = useTheme();
  const isDisabled = disabled || loading;

  const spinnerColor =
    variant === 'secondary' || variant === 'ghost'
      ? colors.textPrimary
      : colors.primaryForeground;

  return (
    <Pressable
      accessibilityRole="button"
      disabled={isDisabled}
      className={cn(
        'min-h-touch-comfort items-center justify-center rounded-md px-4 py-3',
        variantStyles[variant],
        isDisabled && 'opacity-disabled',
        className,
      )}
      {...props}>
      {loading ? (
        <ActivityIndicator color={spinnerColor} />
      ) : (
        <Text variant="button" className={cn(labelStyles[variant], labelClassName)}>
          {label}
        </Text>
      )}
    </Pressable>
  );
}
