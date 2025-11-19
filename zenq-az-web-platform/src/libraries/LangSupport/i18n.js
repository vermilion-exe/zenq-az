import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import enTranslation from './locales/enTranslation.json';
import azTranslation from './locales/azTranslation.json';
import ruTranslation from './locales/ruTranslation.json';

i18n
  .use(LanguageDetector) 
  .use(initReactI18next) 
  .init({
    resources: {
      az: { translation: azTranslation },
      en: { translation: enTranslation },
      ru: { translation: ruTranslation },
    },
    detection: {
      order: ['localStorage', 'navigator'], 
      caches: ['localStorage'], 
    },
    fallbackLng: 'az',
    interpolation: {
      escapeValue: false, 
    },
    debug: false,
  });

export default i18n;