import { type ComponentProps, useEffect, useState } from 'react';
import { usePantry } from '../../pantryContext.ts';
import { toLocalDate } from '../../rules/dates.ts';
import { ID_LENGTH } from '../../rules/familyId.ts';
import type { Family, Visit } from '../../rules/types.ts';
import { useWords } from '../../words/index.ts';
import './CheckIn.css';
import { CheckedIn } from './CheckedIn.tsx';
import { FamilyFound } from './FamilyFound.tsx';
import { LastVisit } from './LastVisit.tsx';
import { NumberDisplay } from './NumberDisplay.tsx';
import { NumberPad } from './NumberPad.tsx';
import { useSettled } from './useSettled.ts';
import { useNumberKeys } from './useNumberKeys.ts';

/** How long "Checked in" stays if nobody types. */
const DONE_MESSAGE_MS = 4000;

/** What is on the check-in screen right now. */
type View =
  | { name: 'typing' }
  // The visit's id is made here, so pressing Check in twice still saves one visit.
  | { name: 'found'; family: Family; visitId: string }
  | { name: 'done'; family: Family; visitId: string };

/** The number pad comes back right where Check in was, so it rests for a moment. */
function RestedNumberPad(props: ComponentProps<typeof NumberPad>) {
  return <NumberPad {...props} resting={!useSettled()} />;
}

export function CheckIn() {
  const words = useWords();
  const pantry = usePantry();
  const [digits, setDigits] = useState('');
  const [view, setView] = useState<View>({ name: 'typing' });
  const [last, setLast] = useState<Visit | null>(null);

  useEffect(() => {
    void pantry.latestVisit(toLocalDate(new Date())).then(setLast);
  }, [pantry]);

  const undo = async (visit: Visit) => {
    await pantry.undoVisit(visit.id, new Date());
    setLast(await pantry.latestVisit(visit.date));
    setView({ name: 'typing' });
  };

  const keys = {
    onDigit: (digit: string) => {
      setView({ name: 'typing' });
      setDigits((typed) => (typed + digit).slice(0, ID_LENGTH));
    },
    onBack: () => setDigits((typed) => typed.slice(0, -1)),
    onClear: () => setDigits(''),
  };
  useNumberKeys(view.name !== 'found', keys);

  // The 4th digit is enough. Nobody has to press Enter.
  useEffect(() => {
    if (digits.length < ID_LENGTH) return;
    let current = true;
    void pantry.getFamily(digits).then((family) => {
      if (!current) return;
      setDigits('');
      if (family) {
        setView({ name: 'found', family, visitId: crypto.randomUUID() });
      }
    });
    return () => {
      current = false;
    };
  }, [digits, pantry]);

  useEffect(() => {
    if (view.name !== 'done') return;
    const timer = setTimeout(() => setView({ name: 'typing' }), DONE_MESSAGE_MS);
    return () => clearTimeout(timer);
  }, [view]);

  if (view.name === 'found') {
    const { family, visitId } = view;
    const checkIn = async () => {
      const now = new Date();
      setLast(await pantry.checkIn({ visitId, familyId: family.id, now, anyway: false }));
      setView({ name: 'done', family, visitId });
    };
    return (
      <FamilyFound
        family={family}
        onCheckIn={() => void checkIn()}
        onNotThisFamily={() => setView({ name: 'typing' })}
      />
    );
  }

  return (
    <>
      <div className="checkin">
        <section className="checkin-typed">
          {view.name === 'done' ? (
            <CheckedIn family={view.family} />
          ) : (
            <>
              <h1>{words.checkIn.prompt}</h1>
              <NumberDisplay digits={digits} />
            </>
          )}
        </section>
        <RestedNumberPad {...keys} />
      </div>
      <LastVisit visit={last} onUndo={(visit) => void undo(visit)} />
    </>
  );
}
