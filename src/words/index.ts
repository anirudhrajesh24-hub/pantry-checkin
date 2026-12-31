import { createContext, useContext } from 'react';
import { en, type Words } from './en.ts';

export type { Words };

export const WordsContext = createContext<Words>(en);

export const useWords = () => useContext(WordsContext);
