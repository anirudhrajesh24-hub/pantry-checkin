import { useDoor } from '../../doorContext.ts';
import { usePantry, useSettings } from '../../pantryContext.ts';
import { Button } from '../../parts/Button.tsx';
import { Frame } from '../../parts/Frame.tsx';
import { Icon, type IconName } from '../../parts/Icon.tsx';
import { GroceryBag } from '../../parts/pictures/GroceryBag.tsx';
import { useWords } from '../../words/index.ts';
import './Home.css';

/** Everything a person can do, in one place. The site itself still opens on check-in. */
export function Home() {
  const { home: words, hours } = useWords();
  const { volunteersAdd, extraTools } = useSettings();
  const pantry = usePantry();
  const door = useDoor();

  const way = (address: string, icon: IconName, title: string, about: string) => (
    <li>
      <a className="home-way" href={`#${address}`}>
        <Icon name={icon} />
        <span>
          <strong>{title}</strong>
          <br />
          {about}
        </span>
      </a>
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
