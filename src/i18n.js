import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import en from "./locales/en.json";
import de from "./locales/de.json";
import ar from "./locales/ar.json";

const supported = ["de", "en", "ar"];

function initialLanguage() {
  let saved = null;
  try {
    saved = localStorage.getItem("language");
  } catch {
    // Storage can be blocked; fall back to the browser language.
  }

  return (
    [saved, ...(navigator.languages || [])]
      .map((language) => language?.slice(0, 2).toLowerCase())
      .find((language) => supported.includes(language)) || "en"
  );
}

function applyToDocument(language) {
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
}

i18n.on("languageChanged", applyToDocument);

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        translation: en,
      },
      de: {
        translation: de,
      },
      ar: {
        translation: ar,
      },
    },

    lng: initialLanguage(),

    fallbackLng: "en",

    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;