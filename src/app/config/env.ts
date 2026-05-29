import Config from 'react-native-config';

export type AppEnvironment = 'development' | 'production' | 'staging';

export const env = {
  appEnv: (Config.APP_ENV ?? 'development') as AppEnvironment,
  apiBaseUrl: Config.API_BASE_URL ?? 'https://api.businessapp.in',
  firebaseProjectId: Config.FIREBASE_PROJECT_ID ?? '',
  enableAnalytics: Config.ENABLE_ANALYTICS === 'true',
  isDev: Config.APP_ENV === 'development',
  isProd: Config.APP_ENV === 'production',
} as const;
