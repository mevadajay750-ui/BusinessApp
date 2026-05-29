import { STORAGE_KEYS } from '@app/constants/storageKeys';
import { mmkvStorage } from '@app/database/mmkv';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import en from './locales/en.json';
import gu from './locales/gu.json';

export const SUPPORTED_LOCALES = ['en', 'gu'] as const;
export type AppLocale = (typeof SUPPORTED_LOCALES)[number];

const savedLocale = mmkvStorage.getString(STORAGE_KEYS.LOCALE) as AppLocale | undefined;

void i18n.use(initReactI18next).init({
  compatibilityJSON: 'v4',
  resources: {
    en: { translation: en },
    gu: { translation: gu },
  },
  lng: savedLocale ?? 'en',
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
});

export function setAppLocale(locale: AppLocale) {
  mmkvStorage.set(STORAGE_KEYS.LOCALE, locale);
  void i18n.changeLanguage(locale);
}

export default i18n;
