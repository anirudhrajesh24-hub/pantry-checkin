import { use } from 'react';
import { PantryContext } from '../pantryContext.ts';
import { useWords } from '../words/index.ts';
import './PracticeBand.css';

/** On every screen and every printout of the practice pantry, and nowhere else. */
export function PracticeBand() {
  const words = useWords();
  if (use(PantryContext)?.which !== 'practice') return null;
  return <p className="band">{words.practice.band}</p>;
}
