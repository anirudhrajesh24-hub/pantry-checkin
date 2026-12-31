import { createContext, useContext } from 'react';
import { en, type Words } from './en.ts';
import { es } from './es.ts';

export type { Words };

/** One file for each language. The button on check-in moves to the next one. */
export const LANGUAGES = { en, es };
export type LanguageCode = keyof typeof LANGUAGES;

export const WordsContext = createContext<Words>(en);
export const useWords = () => useContext(WordsContext);

export const SwitchLanguageContext = createContext<() => void>(() => {});
export const useSwitchLanguage = () => useContext(SwitchLanguageContext);
