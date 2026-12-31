import { useEffect, useState } from 'react';
import { openPractice, type Pantry } from './data/index.ts';
import { PantryContext } from './pantryContext.ts';
import { Frame } from './parts/Frame.tsx';
import { CheckIn } from './screens/checkin/CheckIn.tsx';
import { useWords } from './words/index.ts';

export function App() {
  const words = useWords();
  const [pantry, setPantry] = useState<Pantry | null>(null);

  // Until there is a setup screen, the site always opens the practice pantry.
  useEffect(() => {
    void openPractice(new Date()).then(setPantry);
  }, []);

  if (!pantry) {
    return (
      <Frame pantryName={words.siteName}>
        <p role="status">{words.oneMoment}</p>
      </Frame>
    );
  }

  return (
    <PantryContext value={pantry}>
      <Frame pantryName={words.practiceName}>
        <CheckIn />
      </Frame>
    </PantryContext>
  );
}
