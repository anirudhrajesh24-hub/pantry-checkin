import { createContext, useContext } from 'react';
import type { Pantry } from './data/index.ts';
import { DEFAULT_SETTINGS, type Settings } from './rules/settings.ts';

export const PantryContext = createContext<Pantry | null>(null);

/** The pantry that is open. Every screen below the frame can count on there being one. */
export function usePantry(): Pantry {
  const pantry = useContext(PantryContext);
  if (!pantry) throw new Error('No pantry is open yet');
  return pantry;
}

export const SettingsContext = createContext<Settings>(DEFAULT_SETTINGS);

export const useSettings = () => useContext(SettingsContext);
