// src/i18n.ts
import i18next, { Resource } from 'i18next';
import { initReactI18next } from 'react-i18next';


// 直接从 public/locales 引入多命名空间 JSON
import enCommon from '@/../public/locales/en/common.json';
import zhCommon from '@/../public/locales/zh/common.json';
import deCommon from '@/../public/locales/de/common.json';

import enPricing from '@/../public/locales/en/pricing.json';
import zhPricing from '@/../public/locales/zh/pricing.json';
import dePricing from '@/../public/locales/de/pricing.json';

import enAbout from '@/../public/locales/en/about.json';
import zhAbout from '@/../public/locales/zh/about.json';
import deAbout from '@/../public/locales/de/about.json';

import enFooter from '@/../public/locales/en/footer.json';
import zhFooter from '@/../public/locales/zh/footer.json';
import deFooter from '@/../public/locales/de/footer.json';

const resources: Resource = {
  en: { common: enCommon, pricing: enPricing, about: enAbout, footer: enFooter },
  zh: { common: zhCommon, pricing: zhPricing, about: zhAbout, footer: zhFooter },
  de: { common: deCommon, pricing: dePricing, about: deAbout, footer: deFooter }
};

i18next
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',                 // 初始值；实际由 LanguageRouter 跟随 Next 切换
    fallbackLng: 'en',
    ns: ['common', 'pricing', 'about', 'footer'],
    defaultNS: 'common',
    interpolation: { escapeValue: false },
    react: { useSuspense: false }
  });

export default i18next;

