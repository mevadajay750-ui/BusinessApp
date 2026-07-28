import { STORAGE_KEYS } from '@app/constants/storageKeys';
import { mmkvStorage } from '@app/database/mmkv';
import { colorScheme } from 'nativewind';
import { create } from 'zustand';

export type ThemeMode = 'light' | 'dark' | 'system';

type ThemeState = {
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
  hydrate: () => void;
};

export const useThemeStore = create<ThemeState>(set => ({
  mode: 'system',
  setMode: mode => {
    mmkvStorage.set(STORAGE_KEYS.THEME_MODE, mode);
    colorScheme.set(mode);
    set({ mode });
  },
  hydrate: () => {
    const saved = mmkvStorage.getString(STORAGE_KEYS.THEME_MODE) as ThemeMode | undefined;
    if (saved) {
      colorScheme.set(saved);
      set({ mode: saved });
    }
  },
}));
