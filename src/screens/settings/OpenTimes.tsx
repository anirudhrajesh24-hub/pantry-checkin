import { TextBox } from '../../parts/TextBox.tsx';
import { Tick } from '../../parts/Tick.tsx';
import { formatWeekday } from '../../words/format.ts';
import { useWords } from '../../words/index.ts';
import type { PartProps } from './Settings.tsx';

const WEEK = [0, 1, 2, 3, 4, 5, 6];

export function OpenTimes({ settings, change }: PartProps) {
  const words = useWords();
  const { openDays, opensAt, closesAt } = settings;
  return (
    <>
      <p>{words.settings.openExplained}</p>
      {WEEK.map((day) => (
        <Tick
          key={day}
          label={formatWeekday(words, day)}
          ticked={openDays.includes(day)}
          onChange={(ticked) =>
            void change({
              openDays: WEEK.filter((each) =>
                each === day ? ticked : openDays.includes(each),
              ),
            })
          }
        />
      ))}
      <TextBox
        type="time"
        label={words.settings.opensAt}
        value={opensAt}
        // A half-typed time is empty, and would print as nonsense.
        onChange={(event) =>
          event.target.value && void change({ opensAt: event.target.value })
        }
      />
      <TextBox
        type="time"
        label={words.settings.closesAt}
        value={closesAt}
        onChange={(event) =>
          event.target.value && void change({ closesAt: event.target.value })
        }
      />
    </>
  );
}
