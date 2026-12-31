import { useWords } from '../../words/index.ts';

export function CheckIn() {
  const words = useWords();
  return <h1>{words.checkIn.prompt}</h1>;
}
