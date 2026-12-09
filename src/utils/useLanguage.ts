import { useState, useEffect } from 'react';
import { vkSdk } from './vkSdk';
import { Language, translations } from './translations';

export function useLanguage() {
  const [lang, setLang] = useState<Language>(vkSdk.getLang());

  useEffect(() => {
    const unsubscribe = vkSdk.subscribeLang((newLang) => {
      setLang(newLang);
    });
    return unsubscribe;
  }, []);

  return {
    lang,
    t: translations[lang],
    setLanguage: (newLang: Language) => vkSdk.setLanguageManually(newLang),
  };
}
