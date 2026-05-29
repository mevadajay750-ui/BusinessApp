import { type AppLocale, setAppLocale } from '@app/localization/i18n';
import { useTranslation } from 'react-i18next';

export function useLocale() {
  const { t, i18n } = useTranslation();

  return {
    t,
    locale: i18n.language as AppLocale,
    setLocale: setAppLocale,
    isGujarati: i18n.language === 'gu',
  };
}
