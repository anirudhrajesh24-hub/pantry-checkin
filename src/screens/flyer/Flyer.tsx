import { useState } from 'react';
import { usePantry, useSettings } from '../../pantryContext.ts';
import { Button } from '../../parts/Button.tsx';
import { CoordinatorFrame } from '../../parts/CoordinatorFrame.tsx';
import { Notice } from '../../parts/Notice.tsx';
import { PrintNow } from '../../parts/PrintNow.tsx';
import { TextBox } from '../../parts/TextBox.tsx';
import { Tick } from '../../parts/Tick.tsx';
import { go } from '../../route.ts';
import { upcomingDays } from '../../rules/upcoming.ts';
import type { LocalDate } from '../../rules/types.ts';
import { useToday } from '../../useToday.ts';
import { formatDay, formatHours, formatShortDay } from '../../words/format.ts';
import { useWords } from '../../words/index.ts';
import { FlyerPaper } from './FlyerPaper.tsx';
import { ShortVersion } from './ShortVersion.tsx';
import './Flyer.css';

const HOW_MANY_DAYS = 8;

export function Flyer() {
  const words = useWords();
  const pantry = usePantry();
  const settings = useSettings();
  const today = useToday();
  const [closed, setClosed] = useState<LocalDate[]>([]);
  const [place, setPlace] = useState(settings.place);
  const [printing, setPrinting] = useState(false);

  const days = upcomingDays(settings.openDays, today, HOW_MANY_DAYS);
  const chosen = days.filter((day) => !closed.includes(day));
  const hours = formatHours(words, settings);
  // Dates have commas of their own, so semicolons keep them apart.
  const list = chosen.map((day) => formatShortDay(words, day)).join('; ');

  if (days.length === 0) {
    return (
      <CoordinatorFrame>
        <div className="page">
          <h1>{words.flyer.title}</h1>
          <p>{words.flyer.noDays}</p>
          <div className="actions">
            <Button look="main" onClick={() => go('settings')}>
              {words.flyer.openSettings}
            </Button>
          </div>
        </div>
      </CoordinatorFrame>
    );
  }

  return (
    <CoordinatorFrame>
      <div className="page">
        <h1>{words.flyer.title}</h1>
        <TextBox
          label={words.flyer.place}
          hint={words.flyer.placeHint}
          value={place}
          maxLength={120}
          onChange={(event) => {
            setPlace(event.target.value);
            void pantry.saveSettings({ ...settings, place: event.target.value });
          }}
        />
        <h2>{words.flyer.which}</h2>
        <p>{words.flyer.whichExplained}</p>
        <div className="flyer-days">
          {days.map((day) => (
            <Tick
              key={day}
              label={formatDay(words, day)}
              ticked={!closed.includes(day)}
              onChange={(open) =>
                setClosed(open ? closed.filter((each) => each !== day) : [...closed, day])
              }
            />
          ))}
        </div>
        {chosen.length === 0 ? (
          <Notice>{words.flyer.noneLeft}</Notice>
        ) : (
          <>
            <div className="actions">
              <Button look="main" icon="print" onClick={() => setPrinting(true)}>
                {words.flyer.print}
              </Button>
            </div>
            <hr />
            <ShortVersion
              text={words.flyer.text(settings.pantryName, list, hours, place.trim())}
            />
          </>
        )}
        {printing && (
          <PrintNow onDone={() => setPrinting(false)}>
            <FlyerPaper days={chosen} hours={hours} />
          </PrintNow>
        )}
      </div>
    </CoordinatorFrame>
  );
}
