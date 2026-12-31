import { type SubmitEvent, useCallback, useState } from 'react';
import { useLive } from '../../data/useLive.ts';
import { usePantry } from '../../pantryContext.ts';
import { Button } from '../../parts/Button.tsx';
import { Frame } from '../../parts/Frame.tsx';
import { GoodNews } from '../../parts/GoodNews.tsx';
import { Notice } from '../../parts/Notice.tsx';
import { TextBox } from '../../parts/TextBox.tsx';
import { go } from '../../route.ts';
import { minutesOf, type Shift } from '../../rules/hours.ts';
import { useToday } from '../../useToday.ts';
import { formatTime } from '../../words/format.ts';
import { useWords } from '../../words/index.ts';
import './SignIn.css';

type News =
  | { kind: 'in' | 'alreadyIn'; name: string }
  | { kind: 'nameMissing' }
  | { kind: 'out'; shift: Shift };

/** Where volunteers write down when they came and left. No PIN, like a paper sheet. */
export function SignIn() {
  const words = useWords();
  const pantry = usePantry();
  const today = useToday();
  const [name, setName] = useState('');
  const [news, setNews] = useState<News | null>(null);
  const askShifts = useCallback(() => pantry.listShifts(today, today), [pantry, today]);
  const shifts = useLive(askShifts);

  const signIn = async (event: SubmitEvent) => {
    event.preventDefault();
    const typed = name.trim();
    if (!typed) return setNews({ kind: 'nameMissing' });
    const isNew = await pantry.signIn(typed, new Date());
    setNews({ kind: isNew ? 'in' : 'alreadyIn', name: typed });
    setName('');
  };

  const signOut = async (shift: Shift) => {
    const now = new Date();
    await pantry.signOut(shift.id, now);
    setNews({ kind: 'out', shift: { ...shift, end: now.toISOString() } });
  };

  const undo = async ({ id }: Shift) => {
    await pantry.undoSignOut(id);
    setNews(null);
  };

  const here = shifts?.filter((shift) => !shift.end);
  return (
    <Frame
      corner={
        <Button icon="home" onClick={() => go('home')}>
          {words.home.open}
        </Button>
      }
    >
      <div className="page">
        <h1>{words.hours.title}</h1>
        {news?.kind === 'nameMissing' && <Notice>{words.hours.nameMissing}</Notice>}
        {news?.kind === 'alreadyIn' && (
          <Notice>{words.hours.alreadyIn(news.name)}</Notice>
        )}
        {news?.kind === 'in' && <GoodNews>{words.hours.signedIn(news.name)}</GoodNews>}
        {news?.kind === 'out' && (
          <div className="actions">
            <GoodNews>
              {words.hours.signedOut(
                news.shift.name,
                words.hours.length(minutesOf(news.shift)),
              )}
            </GoodNews>
            <Button icon="undo" onClick={() => void undo(news.shift)}>
              {words.checkIn.undo}
            </Button>
          </div>
        )}
        <form className="signin" onSubmit={(event) => void signIn(event)}>
          <TextBox
            label={words.hours.yourName}
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
          <Button type="submit" look="main">
            {words.hours.signIn}
          </Button>
        </form>
        <h2>{words.hours.hereNow}</h2>
        {here?.length === 0 && <p>{words.hours.nobody}</p>}
        <ul className="here">
          {here?.map((shift) => (
            <li key={shift.id}>
              <span>
                <strong>{shift.name}</strong>
                <br />
                {words.hours.since(formatTime(words, shift.start))}
              </span>
              <Button
                aria-label={words.hours.signOutName(shift.name)}
                onClick={() => void signOut(shift)}
              >
                {words.hours.signOut}
              </Button>
            </li>
          ))}
        </ul>
      </div>
    </Frame>
  );
}
