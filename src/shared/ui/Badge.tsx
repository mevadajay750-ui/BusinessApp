import { cn } from '@app/lib/cn';
import { View } from 'react-native';

import { Text } from './Text';

type BadgeVariant =
  | 'default'
  | 'success'
  | 'warning'
  | 'danger'
  | 'info'
  | 'paid'
  | 'pending'
  | 'overdue'
  | 'draft'
  | 'cancelled';

type Props = {
  label: string;
  variant?: BadgeVariant;
  className?: string;
};

const variantStyles: Record<BadgeVariant, string> = {
  default: 'bg-secondary',
  success: 'bg-success/15',
  warning: 'bg-warning/15',
  danger: 'bg-danger/15',
  info: 'bg-info/15',
  paid: 'bg-invoice-paid/15',
  pending: 'bg-invoice-pending/15',
  overdue: 'bg-invoice-overdue/15',
  draft: 'bg-invoice-draft/15',
  cancelled: 'bg-invoice-cancelled/15',
};

const labelStyles: Record<BadgeVariant, string> = {
  default: 'text-secondary-foreground',
  success: 'text-success',
  warning: 'text-warning',
  danger: 'text-danger',
  info: 'text-info',
  paid: 'text-invoice-paid',
  pending: 'text-invoice-pending',
  overdue: 'text-invoice-overdue',
  draft: 'text-invoice-draft',
  cancelled: 'text-invoice-cancelled',
};

export function Badge({ label, variant = 'default', className }: Props) {
  return (
    <View
      className={cn(
        'self-start rounded-sm px-2.5 py-1',
        variantStyles[variant],
        className,
      )}>
      <Text variant="label" className={cn('text-xs', labelStyles[variant])}>
        {label}
      </Text>
    </View>
  );
}

export type { BadgeVariant };
