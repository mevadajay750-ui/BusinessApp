import { fontSize, lineHeight } from './tokens';

export type TypographyVariant =
  | 'display'
  | 'heading1'
  | 'heading2'
  | 'heading3'
  | 'title'
  | 'body'
  | 'caption'
  | 'label'
  | 'button'
  | 'invoiceAmount';

export type TypographyStyle = {
  fontSize: number;
  lineHeight: number;
  fontWeight: '400' | '500' | '600' | '700';
  letterSpacing?: number;
  fontVariant?: ('tabular-nums' | 'lining-nums')[];
};

export const typography: Record<TypographyVariant, TypographyStyle> = {
  display: {
    fontSize: fontSize['4xl'],
    lineHeight: lineHeight['4xl'],
    fontWeight: '700',
  },
  heading1: {
    fontSize: fontSize['3xl'],
    lineHeight: lineHeight['3xl'],
    fontWeight: '700',
  },
  heading2: {
    fontSize: fontSize.xl,
    lineHeight: lineHeight.xl,
    fontWeight: '600',
  },
  heading3: {
    fontSize: fontSize.lg,
    lineHeight: lineHeight.lg,
    fontWeight: '600',
  },
  title: {
    fontSize: fontSize.md,
    lineHeight: lineHeight.md,
    fontWeight: '600',
  },
  body: {
    fontSize: fontSize.base,
    lineHeight: lineHeight.base,
    fontWeight: '400',
  },
  caption: {
    fontSize: fontSize.sm,
    lineHeight: lineHeight.sm,
    fontWeight: '400',
  },
  label: {
    fontSize: fontSize.base - 2,
    lineHeight: lineHeight.sm,
    fontWeight: '500',
  },
  button: {
    fontSize: fontSize.base,
    lineHeight: lineHeight.base,
    fontWeight: '600',
  },
  invoiceAmount: {
    fontSize: fontSize['2xl'],
    lineHeight: lineHeight['2xl'],
    fontWeight: '600',
    letterSpacing: -0.3,
    fontVariant: ['tabular-nums'],
  },
};

/** Gujarati locale gets slightly taller line heights for readability */
export const gujaratiLineHeightAdjust: Partial<Record<TypographyVariant, number>> = {
  body: 24,
  caption: 20,
  label: 20,
};

export type TypographyVariantClass = TypographyVariant;
