import { useEffect, useState } from 'react';
import { openPractice, type Pantry, startPracticeOver } from './data/index.ts';
import { PantryContext } from './pantryContext.ts';
import { Frame } from './parts/Frame.tsx';
import { go } from './route.ts';
import { Screens } from './screens/Screens.tsx';
import { Welcome } from './screens/welcome/Welcome.tsx';
import { useWords } from './words/index.ts';
import { DoorContext } from './doorContext.ts';

/** Remembers that this device was practicing, so reloading does not lose the place. */
const PRACTICING = 'pantry-checkin:practicing';

type Door = 'opening' | 'welcome' | Pantry;

export function App() {
  const words = useWords();
  const [door, setDoor] = useState<Door>(() =>
    localStorage.getItem(PRACTICING) ? 'opening' : 'welcome',
  );

  const startPractice = async () => {
    localStorage.setItem(PRACTICING, 'yes');
    setDoor('opening');
    setDoor(await openPractice(new Date()));
  };

  useEffect(() => {
    if (!localStorage.getItem(PRACTICING)) return;
    void openPractice(new Date()).then(setDoor);
  }, []);

  if (door === 'opening') {
    return (
      <Frame>
        <p className="page" role="status">
          {words.oneMoment}
        </p>
      </Frame>
    );
  }
  if (door === 'welcome') {
    return (
      <Welcome
        onPractice={() => {
          go('practice');
          void startPractice();
        }}
      />
    );
  }
  const ways = {
    leavePractice: () => {
      localStorage.removeItem(PRACTICING);
      go('');
      setDoor('welcome');
    },
    startPracticeOver: async () => {
      setDoor('opening');
      await startPracticeOver(new Date());
      setDoor(await openPractice(new Date()));
    },
  };
  return (
    <DoorContext value={ways}>
      <PantryContext value={door}>
        <Screens />
      </PantryContext>
    </DoorContext>
  );
}
