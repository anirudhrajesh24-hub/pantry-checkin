import { useDoor } from '../../doorContext.ts';
import { usePantry, useSettings } from '../../pantryContext.ts';
import { Button } from '../../parts/Button.tsx';
import { Frame } from '../../parts/Frame.tsx';
import type { IconName } from '../../parts/Icon.tsx';
import { Way } from '../../parts/Way.tsx';
import { GroceryBag } from '../../parts/pictures/GroceryBag.tsx';
import { useWords } from '../../words/index.ts';
import './Home.css';

/** Everything a person can do, in one place. The site itself still opens on check-in. */
export function Home() {
  const { home: words, hours, day, tools } = useWords();
  const { volunteersAdd, extraTools } = useSettings();
  const pantry = usePantry();
  const door = useDoor();

  const way = (to: string, icon: IconName, title: string, about: string) => (
    <li>
      <Way to={to} icon={icon} title={title} about={about} />
    </li>
  );

  return (
    <Frame>
      <div className="home">
        <GroceryBag />
        <div className="home-ways">
          <h1>{words.title}</h1>
          <ul>
            {way('', 'check', words.checkIn, words.checkInAbout)}
            {volunteersAdd && way('add', 'add', words.add, words.addAbout)}
            {extraTools.includes('hours') &&
              way('signin', 'clock', hours.title, hours.homeAbout)}
            {extraTools.includes('day') &&
              way('day', 'day', tools.day.name, day.homeAbout)}
            {way('help', 'info', words.help, words.helpAbout)}
            {way('families', 'lock', words.coordinator, words.coordinatorAbout)}
          </ul>
          {pantry.which === 'practice' && (
            <Button onClick={door.leavePractice}>{words.leavePractice}</Button>
          )}
        </div>
      </div>
    </Frame>
  );
}
