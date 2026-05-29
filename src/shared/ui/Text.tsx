import { cn } from '@app/lib/cn';
import type { TextProps as RNTextProps } from 'react-native';
import { Text as RNText } from 'react-native';

type Variant = 'h1' | 'h2' | 'h3' | 'body' | 'bodySm' | 'caption' | 'label';

const variantClass: Record<Variant, string> = {
  h1: 'text-3xl font-bold text-slate-900 dark:text-slate-50',
  h2: 'text-2xl font-semibold text-slate-900 dark:text-slate-50',
  h3: 'text-lg font-semibold text-slate-900 dark:text-slate-50',
  body: 'text-base text-slate-800 dark:text-slate-100',
  bodySm: 'text-sm text-slate-600 dark:text-slate-300',
  caption: 'text-xs text-slate-500 dark:text-slate-400',
  label: 'text-sm font-medium text-slate-700 dark:text-slate-200',
};

type Props = RNTextProps & {
  variant?: Variant;
  className?: string;
};

export function Text({ variant = 'body', className, ...props }: Props) {
  return <RNText className={cn(variantClass[variant], className)} {...props} />;
}
