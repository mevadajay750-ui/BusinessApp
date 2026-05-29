import { cn } from '@app/lib/cn';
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
  primary: 'bg-primary-600 active:bg-primary-700',
  secondary: 'bg-slate-200 dark:bg-slate-700 active:opacity-80',
  ghost: 'bg-transparent border border-slate-300 dark:border-slate-600',
  danger: 'bg-red-600 active:bg-red-700',
};

const labelStyles: Record<Variant, string> = {
  primary: 'text-white',
  secondary: 'text-slate-900 dark:text-slate-100',
  ghost: 'text-slate-800 dark:text-slate-100',
  danger: 'text-white',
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
  const isDisabled = disabled || loading;

  return (
    <Pressable
      accessibilityRole="button"
      disabled={isDisabled}
      className={cn(
        'min-h-12 items-center justify-center rounded-xl px-4 py-3',
        variantStyles[variant],
        isDisabled && 'opacity-50',
        className,
      )}
      {...props}>
      {loading ? (
        <ActivityIndicator color={variant === 'secondary' ? '#0f172a' : '#fff'} />
      ) : (
        <Text variant="label" className={cn(labelStyles[variant], labelClassName)}>
          {label}
        </Text>
      )}
    </Pressable>
  );
}
