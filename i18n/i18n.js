import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

import en from "./locales/en/translation.json";
import ar from "./locales/ar/translation.json";

// Prevent re-initializing when HMR (hot reload) in Next.js
if (!i18n.isInitialized) {
  i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
      resources: {
        en: { translation: en },
        ar: { translation: ar },
      },
      lng: "en", // default language
      fallbackLng: "en",
      interpolation: {
        escapeValue: false, // react already escapes
      },
      detection: {
        order: ["localStorage", "navigator"], // detect user lang
        caches: ["localStorage"], // save language
      },
    });
}

export default i18n;
