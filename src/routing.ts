import { defineRouting } from 'next-intl/routing';
import { locales, defaultLocale } from './i18n/config';

export const routing = defineRouting({
  locales,
  defaultLocale,
  localePrefix: 'always'
});

export type Locale = (typeof routing.locales)[number];
