"use client";
import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('en');

  useEffect(() => {
    const savedLang = localStorage.getItem('language');
    if (savedLang) {
      setLanguage(savedLang);
    }
  }, []);

  const toggleLanguage = (lang) => {
    if (lang) {
      setLanguage(lang);
      localStorage.setItem('language', lang);
    } else {
      const nextLang = language === 'en' ? 'kn' : language === 'kn' ? 'hi' : 'en';
      setLanguage(nextLang);
      localStorage.setItem('language', nextLang);
    }
  };

  const t = (en, kn, hi) => {
    if (language === 'kn') return kn || en;
    if (language === 'hi') return hi || en;
    return en;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
