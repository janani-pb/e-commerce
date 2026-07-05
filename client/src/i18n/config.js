import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import enCommon from '../locales/en/common.json';
import enAuth from '../locales/en/auth.json';
import enFeed from '../locales/en/feed.json';
import enProduct from '../locales/en/product.json';
import enOrder from '../locales/en/order.json';
import enChat from '../locales/en/chat.json';

import taCommon from '../locales/ta/common.json';
import taAuth from '../locales/ta/auth.json';
import taFeed from '../locales/ta/feed.json';
import taProduct from '../locales/ta/product.json';
import taOrder from '../locales/ta/order.json';
import taChat from '../locales/ta/chat.json';

import hiCommon from '../locales/hi/common.json';
import hiAuth from '../locales/hi/auth.json';
import hiFeed from '../locales/hi/feed.json';
import hiProduct from '../locales/hi/product.json';
import hiOrder from '../locales/hi/order.json';
import hiChat from '../locales/hi/chat.json';

export const supportedLanguages = {
  en: { label: 'English', nativeLabel: 'English' },
  ta: { label: 'Tamil', nativeLabel: 'தமிழ்' },
  hi: { label: 'Hindi', nativeLabel: 'हिन्दी' },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { common: enCommon, auth: enAuth, feed: enFeed, product: enProduct, order: enOrder, chat: enChat },
      ta: { common: taCommon, auth: taAuth, feed: taFeed, product: taProduct, order: taOrder, chat: taChat },
      hi: { common: hiCommon, auth: hiAuth, feed: hiFeed, product: hiProduct, order: hiOrder, chat: hiChat },
    },
    fallbackLng: 'en',
    defaultNS: 'common',
    interpolation: { escapeValue: false },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
    },
  });

export default i18n;
