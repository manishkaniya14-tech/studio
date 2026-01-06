
"use client";

import { createContext, useContext, useState, useMemo, ReactNode, useEffect } from 'react';
import en from '@/lib/locales/en.json';
import hi from '@/lib/locales/hi.json';
import kn from '@/lib/locales/kn.json';
import tulu from '@/lib/locales/tulu.json';

export type Language = "en" | "hi" | "kn" | "tulu";

export const languageMap: Record<Language, string> = {
    en: 'English',
    hi: 'हिंदी', // Hindi
    kn: 'ಕನ್ನಡ', // Kannada
    tulu: 'ತುಳು', // Tulu
};

const translationsData = { en, hi, kn, tulu };

type Translations = typeof en;

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  translations: Translations;
  languageMap: Record<Language, string>;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en');

  useEffect(() => {
    const storedLanguage = localStorage.getItem('appLanguage') as Language;
    if (storedLanguage && languageMap[storedLanguage]) {
      setLanguageState(storedLanguage);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    localStorage.setItem('appLanguage', lang);
    setLanguageState(lang);
  };

  const translations = useMemo(() => translationsData[language], [language]);

  const value = {
    language,
    setLanguage,
    translations,
    languageMap,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
