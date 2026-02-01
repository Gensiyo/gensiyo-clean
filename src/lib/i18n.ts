// src/lib/i18n.ts
import i18next, { Resource } from "i18next";
import { initReactI18next } from "react-i18next";

export const ALL_NAMESPACES = [
  "common",
  "home",
  "about",
  "pricing",
  "footer",
  "mirror",
] as const;
type _NS = (typeof ALL_NAMESPACES)[number];
type Lng = "en" | "zh" | "de";

// —— 同步导入所有 JSON（最稳，不走异步）——
// en
import en_common from "@/../public/locales/en/common.json";
import en_home from "@/../public/locales/en/home.json";
import en_about from "@/../public/locales/en/about.json";
import en_pricing from "@/../public/locales/en/pricing.json";
import en_footer from "@/../public/locales/en/footer.json";
import en_mirror from "@/../public/locales/en/mirror.json";

// zh
import zh_common from "@/../public/locales/zh/common.json";
import zh_home from "@/../public/locales/zh/home.json";
import zh_about from "@/../public/locales/zh/about.json";
import zh_pricing from "@/../public/locales/zh/pricing.json";
import zh_footer from "@/../public/locales/zh/footer.json";
import zh_mirror from "@/../public/locales/zh/mirror.json";

// de
import de_common from "@/../public/locales/de/common.json";
import de_home from "@/../public/locales/de/home.json";
import de_about from "@/../public/locales/de/about.json";
import de_pricing from "@/../public/locales/de/pricing.json";
import de_footer from "@/../public/locales/de/footer.json";
import de_mirror from "@/../public/locales/de/mirror.json";

const resources: Resource = {
  en: {
    common: en_common,
    home: en_home,
    about: en_about,
    pricing: en_pricing,
    footer: en_footer,
    mirror: en_mirror,
  },
  zh: {
    common: zh_common,
    home: zh_home,
    about: zh_about,
    pricing: zh_pricing,
    footer: zh_footer,
    mirror: zh_mirror,
  },
  de: {
    common: de_common,
    home: de_home,
    about: de_about,
    pricing: de_pricing,
    footer: de_footer,
    mirror: de_mirror,
  },
};

export const i18n = i18next.createInstance();
let _initialized = false;

/** 只初始化一次；并把语言切到传入值 */
export function getI18n(initialLng: Lng = "en") {
  if (!_initialized) {
    i18n.use(initReactI18next).init({
      resources,
      lng: initialLng,             // 首次语言
      fallbackLng: "en",
      ns: ALL_NAMESPACES,          // 直接把所有命名空间注册进来
      defaultNS: "common",
      preload: ["en", "zh", "de"], // 预载全部语言，避免首屏缺字串
      interpolation: { escapeValue: false },
      react: { useSuspense: false },
    });
    _initialized = true;
  } else if (i18n.language !== initialLng) {
    i18n.changeLanguage(initialLng);
  }
  return i18n;
}
