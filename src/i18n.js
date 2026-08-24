import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import english from "./language/en.json";
import arabic from "./language/ar.json";
import frensh from "./language/fr.json";
import LanguageDetector from 'i18next-browser-languagedetector';
// the translations
// (tip move them in a JSON file and import them,
// or even better, manage them separated from your code: https://react.i18next.com/guides/multiple-translation-files)
const resources = {
  en: {
    translation: english
  },
  ar: {
    translation: arabic
  },
  fr: {
    translation: frensh
  }
};

i18n.use(LanguageDetector)
  .use(initReactI18next) // passes i18n down to react-i18next
  .init({
    resources,
    detection: {
    order: ['localStorage', 'htmlTag'],
    caches: ['localStorage'],

    },
    interpolation: {
      escapeValue: false // react already safes from xss
    }
  });

  export default i18n;