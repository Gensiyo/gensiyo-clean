// src/lib/i18n.ts
import i18next, { Resource } from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

import enCommon from "@/../public/locales/en/common.json";
import enFooter from "@/../public/locales/en/footer.json";
import enHome from "@/../public/locales/en/home.json";
import enMirror from "@/../public/locales/en/mirror.json";
import enPricing from "@/../public/locales/en/pricing.json";
import enAbout from "@/../public/locales/en/about.json";
import enAuth from "@/../public/locales/en/auth.json";

import zhCommon from "@/../public/locales/zh/common.json";
import zhFooter from "@/../public/locales/zh/footer.json";
import zhHome from "@/../public/locales/zh/home.json";
import zhMirror from "@/../public/locales/zh/mirror.json";
import zhPricing from "@/../public/locales/zh/pricing.json";
import zhAbout from "@/../public/locales/zh/about.json";
import zhAuth from "@/../public/locales/zh/auth.json";

import deCommon from "@/../public/locales/de/common.json";
import deFooter from "@/../public/locales/de/footer.json";
import deHome from "@/../public/locales/de/home.json";
import deMirror from "@/../public/locales/de/mirror.json";
import dePricing from "@/../public/locales/de/pricing.json";
import deAbout from "@/../public/locales/de/about.json";
import deAuth from "@/../public/locales/de/auth.json";

const resources: Resource = {
  en: {
    common: enCommon,
    footer: enFooter,
    home: enHome,
    mirror: enMirror,
    pricing: enPricing,
    about: enAbout,
    auth: enAuth,
  },
  zh: {
    common: zhCommon,
    footer: zhFooter,
    home: zhHome,
    mirror: zhMirror,
    pricing: zhPricing,
    about: zhAbout,
    auth: zhAuth,
  },
  de: {
    common: deCommon,
    footer: deFooter,
    home: deHome,
    mirror: deMirror,
    pricing: dePricing,
    about: deAbout,
    auth: deAuth,
  },
};

const i18n = i18next.createInstance();

i18n
  .use(initReactI18next)
  .use(LanguageDetector)
  .init({
    resources,
    fallbackLng: "en",
    defaultNS: "common",
    ns: ["common", "footer", "home", "mirror", "pricing", "about", "auth"],
    interpolation: { escapeValue: false },
    react: { useSuspense: false },
    detection: {
      order: ["querystring", "cookie", "localStorage", "navigator"],
      caches: ["cookie", "localStorage"],
    },
  });

export default i18n;

