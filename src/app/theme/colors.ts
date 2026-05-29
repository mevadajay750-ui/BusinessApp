export const lightColors = {
  background: '#f8fafc',
  surface: '#ffffff',
  card: '#ffffff',
  text: '#0f172a',
  textMuted: '#64748b',
  border: '#e2e8f0',
  primary: '#2563eb',
  primaryForeground: '#ffffff',
  success: '#16a34a',
  warning: '#d97706',
  danger: '#dc2626',
} as const;

export const darkColors = {
  background: '#0f172a',
  surface: '#1e293b',
  card: '#1e293b',
  text: '#f8fafc',
  textMuted: '#94a3b8',
  border: '#334155',
  primary: '#3b82f6',
  primaryForeground: '#ffffff',
  success: '#22c55e',
  warning: '#f59e0b',
  danger: '#ef4444',
} as const;

export type ThemeColors = {
  background: string;
  surface: string;
  card: string;
  text: string;
  textMuted: string;
  border: string;
  primary: string;
  primaryForeground: string;
  success: string;
  warning: string;
  danger: string;
};
