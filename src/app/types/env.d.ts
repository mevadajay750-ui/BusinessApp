declare module 'react-native-config' {
  export interface NativeConfig {
    APP_ENV?: string;
    API_BASE_URL?: string;
    FIREBASE_PROJECT_ID?: string;
    ENABLE_ANALYTICS?: string;
  }

  export const Config: NativeConfig;
  export default Config;
}
