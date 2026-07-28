import { ROUTES } from '@app/constants/navigation';
import type { NavigatorScreenParams } from '@react-navigation/native';

export type AuthStackParamList = {
  [ROUTES.LOGIN]: undefined;
  [ROUTES.OTP_VERIFY]: { phone: string };
};

export type AppTabParamList = {
  [ROUTES.DASHBOARD]: undefined;
  [ROUTES.CUSTOMERS]: undefined;
  [ROUTES.BILLING]: undefined;
  [ROUTES.SETTINGS]: undefined;
};

export type RootStackParamList = {
  [ROUTES.SPLASH]: undefined;
  [ROUTES.AUTH]: NavigatorScreenParams<AuthStackParamList>;
  [ROUTES.APP]: NavigatorScreenParams<AppTabParamList>;
  [ROUTES.CUSTOMER_FORM]: { customerId?: string };
  [ROUTES.INVOICE_CREATE]: undefined;
  [ROUTES.THEME_SHOWCASE]: undefined;
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
