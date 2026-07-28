import { useLocale } from '@app/hooks/useLocale';
import { cn } from '@app/lib/cn';
import type { TypographyVariant } from '@app/theme/typography';
import type { TextProps as RNTextProps } from 'react-native';
import { Text as RNText } from 'react-native';

const variantClass: Record<TypographyVariant, string> = {
  display: 'text-4xl font-dm-sans-bold text-text-primary',
  heading1: 'text-3xl font-dm-sans-bold text-text-primary',
  heading2: 'text-xl font-dm-sans-semibold text-text-primary',
  heading3: 'text-lg font-dm-sans-semibold text-text-primary',
  title: 'text-md font-dm-sans-semibold text-text-primary',
  body: 'text-base font-dm-sans text-text-primary',
  caption: 'text-sm font-dm-sans text-text-secondary',
  label: 'text-sm font-dm-sans-medium text-text-secondary',
  button: 'text-base font-dm-sans-semibold text-text-primary',
  invoiceAmount: 'text-2xl font-dm-sans-semibold tabular-nums text-text-primary',
};

type LegacyVariant = 'h1' | 'h2' | 'h3' | 'bodySm';

const legacyVariantMap: Record<LegacyVariant, TypographyVariant> = {
  h1: 'heading1',
  h2: 'heading2',
  h3: 'heading3',
  bodySm: 'caption',
};

type Props = RNTextProps & {
  variant?: TypographyVariant | LegacyVariant;
  className?: string;
};

function resolveVariant(variant: TypographyVariant | LegacyVariant): TypographyVariant {
  if (variant in legacyVariantMap) {
    return legacyVariantMap[variant as LegacyVariant];
  }
  return variant as TypographyVariant;
}

export function Text({ variant = 'body', className, style, ...props }: Props) {
  const { locale } = useLocale();
  const isGujarati = locale === 'gu';
  const resolvedVariant = resolveVariant(variant);

  const gujaratiWeightClass =
    resolvedVariant === 'display' || resolvedVariant === 'heading1'
      ? 'font-noto-gujarati-bold'
      : resolvedVariant === 'heading2' ||
          resolvedVariant === 'heading3' ||
          resolvedVariant === 'title' ||
          resolvedVariant === 'button' ||
          resolvedVariant === 'invoiceAmount'
        ? 'font-noto-gujarati-semibold'
        : resolvedVariant === 'label'
          ? 'font-noto-gujarati-medium'
          : 'font-noto-gujarati';

  return (
    <RNText
      allowFontScaling
      className={cn(
        variantClass[resolvedVariant],
        isGujarati && gujaratiWeightClass,
        isGujarati && 'leading-relaxed',
        className,
      )}
      style={[
        resolvedVariant === 'invoiceAmount'
          ? { fontVariant: ['tabular-nums'] }
          : undefined,
        style,
      ]}
      {...props}
    />
  );
}

// Backward-compatible aliases
export type TextVariant = TypographyVariant;
