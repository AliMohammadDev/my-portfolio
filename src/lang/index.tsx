'use client';

import {
  createContext, Fragment, useContext, useEffect, useLayoutEffect,
  useState, type ReactNode,
} from 'react';
import { ar } from './ar';
import { en, type Translation } from './en';

export type Locale = 'ar' | 'en';
const storageKey = 'portfolio-language';
const translations: Record<Locale, Translation> = { ar, en };

export function format(text: string, values: Record<string, string | number>) {
  return text.replace(/\{(\w+)\}/g, (placeholder, key) =>
    values[key] === undefined ? placeholder : String(values[key]),
  );
}

// Keep sentences in the dictionaries intact while isolating mixed-direction numbers.
export function LocalizedText({ text, values }: {
  text: string;
  values: Record<string, ReactNode>;
}) {
  return text.split(/(\{\w+\})/g).map((part, index) => (
    <Fragment key={index}>
      {part.startsWith('{') ? values[part.slice(1, -1)] ?? part : part}
    </Fragment>
  ));
}

function browserLocale(): Locale {
  return navigator.language.toLowerCase().startsWith('ar') ? 'ar' : 'en';
}

const LanguageContext = createContext<{
  locale: Locale;
  t: Translation;
  setLocale: (locale: Locale) => void;
} | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [selectedLocale, updateLocale] = useState<Locale | null>(null);
  const locale = selectedLocale ?? 'en';
  const t = translations[locale];

  useEffect(() => {
    updateLocale(document.documentElement.lang === 'ar' ? 'ar' : 'en');
  }, []);

  useLayoutEffect(() => {
    if (selectedLocale === null) return;
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
  }, [locale, selectedLocale]);

  useEffect(() => {
    const syncTabs = (event: StorageEvent) => {
      if (event.key !== storageKey && event.key !== null) return;
      updateLocale(event.newValue === 'ar' || event.newValue === 'en' ? event.newValue : browserLocale());
    };
    window.addEventListener('storage', syncTabs);
    return () => window.removeEventListener('storage', syncTabs);
  }, []);

  const setLocale = (next: Locale) => {
    try { localStorage.setItem(storageKey, next); } catch { /* Keep working when storage is disabled. */ }
    updateLocale(next);
  };

  return (
    <LanguageContext.Provider value={{ locale, t, setLocale }}>
      <title>{t.meta.title}</title>
      <meta name="description" content={t.meta.description} />
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const value = useContext(LanguageContext);
  if (!value) throw new Error('useLanguage must be used within LanguageProvider');
  return value;
}
