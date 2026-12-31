import { createContext, useContext } from 'react';

/** Ways in and out of a pantry. */
export interface Door {
  /** Opens the practice pantry. The real one stays as it is. */
  startPractice: () => Promise<void>;
  startPracticeOver: () => Promise<void>;
  /** Goes back to the welcome screen. Nothing is erased. */
  leavePractice: () => void;
}

export const DoorContext = createContext<Door | null>(null);

export function useDoor(): Door {
  const door = useContext(DoorContext);
  if (!door) throw new Error('No pantry is open yet');
  return door;
}
