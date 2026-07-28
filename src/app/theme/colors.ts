export type SemanticColors = {
  primary: string;
  primaryForeground: string;
  secondary: string;
  secondaryForeground: string;
  background: string;
  surface: string;
  card: string;
  border: string;
  textPrimary: string;
  textSecondary: string;
  muted: string;
  placeholder: string;
  success: string;
  warning: string;
  danger: string;
  info: string;
};

export type InvoiceStatusColors = {
  paid: string;
  pending: string;
  overdue: string;
  draft: string;
  cancelled: string;
};

export type PaymentStatusColors = {
  received: string;
  partial: string;
  due: string;
  refunded: string;
};

export type AnalyticsColors = {
  revenue: string;
  expense: string;
  profit: string;
  customers: string;
  inventory: string;
};

export type ThemeColors = SemanticColors & {
  invoice: InvoiceStatusColors;
  payment: PaymentStatusColors;
  analytics: AnalyticsColors;
};

export const lightSemanticColors: SemanticColors = {
  primary: '#0F6B52',
  primaryForeground: '#FFFFFF',
  secondary: '#E8F3EF',
  secondaryForeground: '#0A4838',
  background: '#F6F8F7',
  surface: '#FAFCFB',
  card: '#FFFFFF',
  border: '#DDE5E1',
  textPrimary: '#1A2421',
  textSecondary: '#4A5752',
  muted: '#7A8A84',
  placeholder: '#9AA8A2',
  success: '#15803D',
  warning: '#B45309',
  danger: '#B91C1C',
  info: '#0D9488',
};

export const darkSemanticColors: SemanticColors = {
  primary: '#3CB792',
  primaryForeground: '#0A1612',
  secondary: '#1E2E29',
  secondaryForeground: '#C5E4D9',
  background: '#141A18',
  surface: '#1C2421',
  card: '#232C29',
  border: '#2E3834',
  textPrimary: '#EDF2F0',
  textSecondary: '#A8B5B0',
  muted: '#6B7A74',
  placeholder: '#5C6B66',
  success: '#4ADE80',
  warning: '#FBBF24',
  danger: '#F87171',
  info: '#2DD4BF',
};

export const lightInvoiceColors: InvoiceStatusColors = {
  paid: '#15803D',
  pending: '#B45309',
  overdue: '#B91C1C',
  draft: '#7A8A84',
  cancelled: '#5C6B66',
};

export const darkInvoiceColors: InvoiceStatusColors = {
  paid: '#4ADE80',
  pending: '#FBBF24',
  overdue: '#F87171',
  draft: '#9AA8A2',
  cancelled: '#6B7A74',
};

export const lightPaymentColors: PaymentStatusColors = {
  received: '#15803D',
  partial: '#B45309',
  due: '#B91C1C',
  refunded: '#2A7B8C',
};

export const darkPaymentColors: PaymentStatusColors = {
  received: '#4ADE80',
  partial: '#FBBF24',
  due: '#F87171',
  refunded: '#5EEAD4',
};

export const lightAnalyticsColors: AnalyticsColors = {
  revenue: '#0F6B52',
  expense: '#BE5A5A',
  profit: '#0D9488',
  customers: '#2A7B8C',
  inventory: '#B45309',
};

export const darkAnalyticsColors: AnalyticsColors = {
  revenue: '#3CB792',
  expense: '#F0A0A0',
  profit: '#2DD4BF',
  customers: '#67C4D4',
  inventory: '#FBBF24',
};

export const lightColors: ThemeColors = {
  ...lightSemanticColors,
  invoice: lightInvoiceColors,
  payment: lightPaymentColors,
  analytics: lightAnalyticsColors,
};

export const darkColors: ThemeColors = {
  ...darkSemanticColors,
  invoice: darkInvoiceColors,
  payment: darkPaymentColors,
  analytics: darkAnalyticsColors,
};
