import { type ReactNode, useEffect, useState } from 'react';
import {
  type LanguageCode,
  LANGUAGES,
  SwitchLanguageContext,
  WordsContext,
} from './index.ts';

/** Belongs to this device and not to a pantry, so practice and setup have it too. */
const LANGUAGE = 'pantry-checkin:language';

function rememberedLanguage(): LanguageCode {
  try {
    return localStorage.getItem(LANGUAGE) === 'es' ? 'es' : 'en';
  } catch {
    // Some private windows refuse even to look. The site explains that elsewhere.
    return 'en';
  }
}

export function WordsProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState(rememberedLanguage);

  // Tells screen readers which voice to use.
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const switchLanguage = () => {
    const next = language === 'en' ? 'es' : 'en';
    localStorage.setItem(LANGUAGE, next);
    setLanguage(next);
  };

  return (
    <WordsContext value={LANGUAGES[language]}>
      <SwitchLanguageContext value={switchLanguage}>{children}</SwitchLanguageContext>
    </WordsContext>
  );
}
