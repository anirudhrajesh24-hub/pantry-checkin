import { useEffect, useState } from 'react';
import {
  askToKeepData,
  openPantry,
  openPractice,
  type Pantry,
  startPracticeOver,
} from './data/index.ts';
import { DoorContext } from './doorContext.ts';
import { PantryContext } from './pantryContext.ts';
import { Frame } from './parts/Frame.tsx';
import { go } from './route.ts';
import type { Settings } from './rules/settings.ts';
import { Screens } from './screens/Screens.tsx';
import { Setup } from './screens/setup/Setup.tsx';
import { Welcome } from './screens/welcome/Welcome.tsx';
import { useWords } from './words/index.ts';
import { needsHomeScreen } from './screens/setup/homeScreen.ts';
import { HomeScreenSteps } from './screens/setup/HomeScreenSteps.tsx';

/** Remembers that this device was practicing, so reloading does not lose the place. */
const PRACTICING = 'pantry-checkin:practicing';

type Place = 'opening' | 'welcome' | 'setup' | Pantry;

/** Practice if that is what this device was doing, then the real pantry if there is one. */
async function findPlace(): Promise<Place> {
  if (localStorage.getItem(PRACTICING)) return openPractice(new Date());
  const real = openPantry('real');
  return (await real.getSettings()) ? real : 'welcome';
}

export function App() {
  const words = useWords();
  const [place, setPlace] = useState<Place>('opening');

  useEffect(() => {
    void findPlace().then(setPlace);
  }, []);

  const startPractice = async () => {
    localStorage.setItem(PRACTICING, 'yes');
    // Nothing can be tapped until practice is open. It used to open late, on top of someone
    // who had already left.
    setPlace('opening');
    const practice = await openPractice(new Date());
    go('practice');
    setPlace(practice);
  };

  const finishSetup = async (settings: Settings, pin: string) => {
    const real = openPantry('real');
    const code = await real.setLock(pin);
    await real.saveSettings(settings);
    void askToKeepData();
    return code;
  };

  const door = {
    startPractice,
    leavePractice: () => {
      localStorage.removeItem(PRACTICING);
      go('');
      void findPlace().then(setPlace);
    },
    startPracticeOver: async () => {
      setPlace('opening');
      await startPracticeOver(new Date());
      setPlace(await openPractice(new Date()));
    },
  };

  if (place === 'opening') {
    return (
      <Frame>
        <p className="page" role="status">
          {words.oneMoment}
        </p>
      </Frame>
    );
  }
  if (place === 'welcome') {
    return (
      <Welcome
        onPractice={() => void startPractice()}
        onSetUp={() => setPlace('setup')}
      />
    );
  }
  if (place === 'setup') {
    if (needsHomeScreen()) return <HomeScreenSteps onBack={() => setPlace('welcome')} />;
    return (
      <Setup
        onSave={finishSetup}
        onDone={() => {
          go('');
          void findPlace().then(setPlace);
        }}
        onBack={() => setPlace('welcome')}
      />
    );
  }
  return (
    <DoorContext value={door}>
      <PantryContext value={place}>
        <Screens />
      </PantryContext>
    </DoorContext>
  );
}
