import { MMKV } from 'react-native-mmkv';

export const storage = new MMKV({ id: 'business-app-storage' });

export const mmkvStorage = {
  getString: (key: string) => storage.getString(key),
  set: (key: string, value: string | number | boolean) => storage.set(key, value),
  delete: (key: string) => storage.delete(key),
  contains: (key: string) => storage.contains(key),
};
