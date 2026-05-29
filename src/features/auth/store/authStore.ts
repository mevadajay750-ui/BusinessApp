import { STORAGE_KEYS } from '@app/constants/storageKeys';
import { mmkvStorage } from '@app/database/mmkv';
import { create } from 'zustand';

export type AuthUser = {
  uid: string;
  phone: string;
  displayName?: string;
};

type AuthState = {
  user: AuthUser | null;
  isHydrated: boolean;
  isAuthenticated: boolean;
  setUser: (user: AuthUser | null) => void;
  hydrate: () => void;
  signOut: () => void;
};

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  isHydrated: false,
  isAuthenticated: false,
  setUser: user => {
    if (user) {
      mmkvStorage.set(STORAGE_KEYS.USER_PROFILE, JSON.stringify(user));
      mmkvStorage.set(STORAGE_KEYS.AUTH_TOKEN, user.uid);
    } else {
      mmkvStorage.delete(STORAGE_KEYS.USER_PROFILE);
      mmkvStorage.delete(STORAGE_KEYS.AUTH_TOKEN);
    }
    set({ user, isAuthenticated: Boolean(user) });
  },
  hydrate: () => {
    const raw = mmkvStorage.getString(STORAGE_KEYS.USER_PROFILE);
    if (raw) {
      try {
        const user = JSON.parse(raw) as AuthUser;
        set({ user, isAuthenticated: true, isHydrated: true });
        return;
      } catch {
        // invalid cache
      }
    }
    set({ user: null, isAuthenticated: false, isHydrated: true });
  },
  signOut: () => {
    get().setUser(null);
  },
}));
