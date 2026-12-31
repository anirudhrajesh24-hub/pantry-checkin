import { createContext, useContext } from 'react';
import type { Pantry } from './data/index.ts';

export const PantryContext = createContext<Pantry | null>(null);

/** The pantry that is open. Every screen below the frame can count on there being one. */
export function usePantry(): Pantry {
  const pantry = useContext(PantryContext);
  if (!pantry) throw new Error('No pantry is open yet');
  return pantry;
}
