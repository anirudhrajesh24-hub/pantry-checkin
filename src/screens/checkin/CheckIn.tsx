import { type ComponentProps, useCallback, useEffect, useRef, useState } from 'react';
import { useLive } from '../../data/useLive.ts';
import { usePantry, useSettings } from '../../pantryContext.ts';
import { Button } from '../../parts/Button.tsx';
import { Frame } from '../../parts/Frame.tsx';
import { Notice } from '../../parts/Notice.tsx';
import { ID_LENGTH } from '../../rules/familyId.ts';
import {
  countPeople,
  type Family,
  type LocalDate,
  type Visit,
} from '../../rules/types.ts';
import { alreadyCame, limitSpan } from '../../rules/visitLimit.ts';
import { useToday } from '../../useToday.ts';
import { formatDay } from '../../words/format.ts';
import { useSwitchLanguage, useWords } from '../../words/index.ts';
import { go } from '../../route.ts';
import { FoodRow } from '../../parts/pictures/Food.tsx';
import { CardOnTable } from './CardOnTable.tsx';
import './CheckIn.css';
import { CheckedIn } from './CheckedIn.tsx';
import { CameraScan } from './CameraScan.tsx';
import { FamilyFound } from './FamilyFound.tsx';
import { FindFamily } from './FindFamily.tsx';
import { LastVisit } from './LastVisit.tsx';
import { NumberDisplay } from './NumberDisplay.tsx';
import { NumberPad } from './NumberPad.tsx';
import { TodayCount } from './TodayCount.tsx';
import { useScannerGuard } from './useScannerGuard.ts';
import { useSettled } from './useSettled.ts';
import { useNumberKeys } from './useNumberKeys.ts';

const ON_THE_CARD = ['can', 'carrot', 'milk', 'bread', 'apple'] as const;

/** How long "Checked in" stays if nobody types. */
const DONE_MESSAGE_MS = 4000;

/** What is on the check-in screen right now. */
type View =
  | { name: 'typing'; noFamily?: string }
  // The visit's id is made here, so pressing Check in twice still saves one visit.
  | {
      name: 'found';
      family: Family;
      visitId: string;
      cameOn: LocalDate | null;
      typedAt: number | null;
    }
  | { name: 'finding' }
  | { name: 'scanning' }
  | { name: 'done'; family: Family; visitId: string };

function latestOf(visits: Visit[]): Visit | null {
  return visits.toSorted((a, b) => a.at.localeCompare(b.at)).at(-1) ?? null;
}

/** Never below 0, even if the tablet's clock was just set back. */
const secondsSince = (start: number, now: Date) =>
  Math.max(0, Math.round((now.getTime() - start) / 1000));

/** The number pad comes back right where Check in was, so it rests for a moment. */
function RestedNumberPad(props: ComponentProps<typeof NumberPad>) {
  return <NumberPad {...props} resting={!useSettled()} />;
}

interface Props {
  /** A family to show right away, such as one that was just added. */
  startWith?: string;
}

export function CheckIn({ startWith = '' }: Props) {
  const words = useWords();
  const switchLanguage = useSwitchLanguage();
  const pantry = usePantry();
  const { visitLimit, extraTools } = useSettings();
  const [digits, setDigits] = useState(startWith);
  const [view, setView] = useState<View>({ name: 'typing' });
  const today = useToday();
  const askToday = useCallback(() => pantry.listVisits(today, today), [pantry, today]);
  const visitsToday = useLive(askToday);

  const undo = async (visit: Visit) => {
    await pantry.undoVisit(visit.id, new Date());
    setView({ name: 'typing' });
  };

  /** When the first digit was typed. Finding by name has no such moment. */
  const firstDigitAt = useRef<number | null>(null);

  const keys = {
    onDigit: (digit: string) => {
      if (digits === '') firstDigitAt.current = Date.now();
      setView({ name: 'typing' });
      setDigits((typed) => (typed + digit).slice(0, ID_LENGTH));
    },
    onBack: () => setDigits((typed) => typed.slice(0, -1)),
    onClear: () => setDigits(''),
  };
  const listening = ['typing', 'done', 'scanning'].includes(view.name);
  useNumberKeys(listening, keys);

  /** Finds the family, along with whether they have already come. */
  const lookUp = useCallback(
    async (id: string, typedAt: number | null): Promise<View | null> => {
      const family = await pantry.getFamily(id);
      if (!family) return null;
      const { from, to } = limitSpan(visitLimit, today);
      const visits = await pantry.listFamilyVisits(id, from, to);
      const cameOn = alreadyCame(visitLimit, today, visits);
      return { name: 'found', family, visitId: crypto.randomUUID(), cameOn, typedAt };
    },
    [pantry, today, visitLimit],
  );

  // Reloading the page later should open the number pad, not this family again.
  useEffect(() => {
    if (startWith) history.replaceState(null, '', '#');
  }, [startWith]);

  useScannerGuard();

  // The 4th digit is enough. Nobody has to press Enter.
  useEffect(() => {
    if (digits.length < ID_LENGTH) return;
    let current = true;
    void lookUp(digits, firstDigitAt.current).then((found) => {
      if (!current) return;
      setDigits('');
      setView(found ?? { name: 'typing', noFamily: digits });
    });
    return () => {
      current = false;
    };
  }, [digits, lookUp]);

  useEffect(() => {
    if (view.name !== 'done') return;
    const timer = setTimeout(() => setView({ name: 'typing' }), DONE_MESSAGE_MS);
    return () => clearTimeout(timer);
  }, [view]);

  /** What just changed, for someone who can't see it. Warnings announce themselves. */
  const spoken = () => {
    if (view.name === 'done') return words.checkIn.checkedInFamily(view.family.name);
    if (view.name === 'found') {
      const { name, household } = view.family;
      return words.checkIn.foundFamily(name, words.people(countPeople(household)));
    }
    return digits && words.checkIn.typedSoFar(digits);
  };
  const count = visitsToday && <TodayCount visits={visitsToday} today={today} />;
  const countAndHome = (
    <div className="checkin-corner">
      {count}
      <Button lang={words.otherLanguage.lang} onClick={switchLanguage}>
        {words.otherLanguage.name}
      </Button>
      <Button icon="home" onClick={() => go('home')}>
        {words.home.open}
      </Button>
    </div>
  );

  if (view.name === 'found') {
    const { family, visitId, cameOn, typedAt } = view;
    let warning: string | null = null;
    if (family.notComing) warning = words.checkIn.notComing;
    else if (cameOn === today) warning = words.checkIn.cameToday;
    else if (cameOn) {
      warning = words.checkIn.alreadyCame(visitLimit, formatDay(words, cameOn));
    }
    const checkIn = async () => {
      const now = new Date();
      await pantry.checkIn({
        visitId,
        familyId: family.id,
        now,
        anyway: warning !== null,
        seconds: typedAt === null ? undefined : secondsSince(typedAt, now),
      });
      setView({ name: 'done', family, visitId });
    };
    return (
      <Frame corner={count} spoken={spoken()}>
        <FamilyFound
          family={family}
          warning={warning}
          onCheckIn={() => void checkIn()}
          onNotThisFamily={() => setView({ name: 'typing' })}
        />
      </Frame>
    );
  }

  if (view.name === 'finding') {
    return (
      <Frame corner={count} spoken={spoken()}>
        <FindFamily
          onPick={(id) => void lookUp(id, null).then((found) => found && setView(found))}
          onBack={() => setView({ name: 'typing' })}
        />
      </Frame>
    );
  }

  if (view.name === 'scanning') {
    return (
      <Frame corner={count} spoken={spoken()}>
        <CameraScan
          onNumber={(id) => {
            firstDigitAt.current = null;
            setView({ name: 'typing' });
            setDigits(id);
          }}
          onBack={() => setView({ name: 'typing' })}
        />
      </Frame>
    );
  }

  return (
    <Frame corner={countAndHome} spoken={spoken()}>
      <div className="checkin">
        <section className="checkin-typed">
          {view.name === 'done' ? (
            <CheckedIn family={view.family} />
          ) : (
            <>
              <FoodRow foods={ON_THE_CARD} />
              {/* What went wrong takes the place of the prompt, so nothing else moves. */}
              <CardOnTable
                top={
                  <>
                    <h1 className={view.noFamily && 'unseen'}>{words.checkIn.prompt}</h1>
                    {view.noFamily && (
                      <Notice>{words.checkIn.noFamily(view.noFamily)}</Notice>
                    )}
                  </>
                }
              >
                <NumberDisplay digits={digits} />
              </CardOnTable>
            </>
          )}
        </section>
        <RestedNumberPad {...keys} />
        <div className="checkin-other">
          <Button icon="search" onClick={() => setView({ name: 'finding' })}>
            {words.checkIn.find}
          </Button>
          {extraTools.includes('camera') && (
            <Button icon="camera" onClick={() => setView({ name: 'scanning' })}>
              {words.tools.camera.name}
            </Button>
          )}
        </div>
      </div>
      <LastVisit
        visit={latestOf(visitsToday ?? [])}
        onUndo={(visit) => void undo(visit)}
      />
    </Frame>
  );
}
