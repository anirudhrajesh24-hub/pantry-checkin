import { useEffect, useState } from 'react';
import { DoneMark } from '../../parts/pictures/DoneMark.tsx';
import { GroceryBag } from '../../parts/pictures/GroceryBag.tsx';
import { HouseholdPicture } from '../../parts/pictures/HouseholdPicture.tsx';
import { ID_LENGTH } from '../../rules/familyId.ts';
import { useWords } from '../../words/index.ts';
import { NumberDisplay } from '../checkin/NumberDisplay.tsx';
import './TabletDemo.css';

/** Invented, like every family in our pictures. */
const FAMILY = {
  id: '1032',
  name: 'Rosa Maplewood',
  household: { adults: 2, children: 2, seniors: 0 },
};
const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', ''];

/** When each step begins. It ends within 5 seconds, so nobody needs a stop button. */
const STEPS_MS = [700, 1000, 1300, 1600, 2000, 3500, 3800];
const FOUND = ID_LENGTH + 1;
const PRESSED = FOUND + 1;
const DONE = FOUND + 2;

/** Plays through one time and stays on the end. People who turned motion off get the middle. */
function useStep() {
  const [step, setStep] = useState(() =>
    matchMedia('(prefers-reduced-motion: reduce)').matches ? FOUND : 0,
  );
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timers = STEPS_MS.map((ms, index) => setTimeout(() => setStep(index + 1), ms));
    return () => timers.forEach(clearTimeout);
  }, []);
  return step;
}

/** A tablet that shows one whole check-in. It is a picture, so nothing in it can be pressed. */
export function TabletDemo() {
  const words = useWords();
  const step = useStep();
  const typed = FAMILY.id.slice(0, step);
  return (
    <div className="demo" aria-hidden="true">
      <div className="demo-tablet">
        <div className="demo-screen">
          <div className="demo-card">
            {step < FOUND && (
              <>
                <strong>{words.checkIn.prompt}</strong>
                <NumberDisplay digits={typed} />
              </>
            )}
            {(step === FOUND || step === PRESSED) && (
              <>
                <strong className="demo-name">{FAMILY.name}</strong>
                <HouseholdPicture household={FAMILY.household} />
                {words.people(4)}
              </>
            )}
            {step === DONE && (
              <>
                <DoneMark />
                <strong className="demo-name">{words.checkIn.checkedIn}</strong>
                {FAMILY.name}
              </>
            )}
          </div>
          {step === FOUND || step === PRESSED ? (
            <div className={`demo-button${step === PRESSED ? ' demo-pressed' : ''}`}>
              {words.checkIn.checkIn}
            </div>
          ) : (
            <div className="demo-pad">
              {KEYS.map((key, index) => (
                <span
                  key={index}
                  className={
                    key && step < FOUND && key === typed.at(-1)
                      ? 'demo-key-now'
                      : undefined
                  }
                >
                  {key}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
      <GroceryBag />
    </div>
  );
}
