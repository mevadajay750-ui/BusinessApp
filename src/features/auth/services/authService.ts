import auth from '@react-native-firebase/auth';

import type { AuthUser } from '../store/authStore';

/** Firebase phone OTP — requires Firebase console + SHA keys configured */
export const authService = {
  async sendOtp(phone: string): Promise<string> {
    const confirmation = await auth().signInWithPhoneNumber(`+91${phone}`);
    return confirmation.verificationId ?? '';
  },

  async verifyOtp(verificationId: string, code: string): Promise<AuthUser> {
    const credential = auth.PhoneAuthProvider.credential(verificationId, code);
    const result = await auth().signInWithCredential(credential);
    return {
      uid: result.user.uid,
      phone: result.user.phoneNumber ?? '',
      displayName: result.user.displayName ?? undefined,
    };
  },

  async signOut(): Promise<void> {
    await auth().signOut();
  },
};
