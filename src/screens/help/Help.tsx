import { Button } from '../../parts/Button.tsx';
import { Frame } from '../../parts/Frame.tsx';
import { go } from '../../route.ts';
import { useWords } from '../../words/index.ts';
import { PICTURES } from './pictures.ts';
import { useDoor } from '../../doorContext.ts';
import { usePantry } from '../../pantryContext.ts';
import { Food } from '../../parts/pictures/Food.tsx';
import './Help.css';

const FOODS = ['apple', 'milk', 'pasta', 'jar'] as const;

/** Volunteers can open this too, so nothing here shows a real family. */
export function Help({ topic }: { topic: string }) {
  const { help: words, tabs } = useWords();
  const pantry = usePantry();
  const door = useDoor();
  const open = words.topics.find(({ key }) => key === topic);
  return (
    <Frame
      corner={
        <Button icon="back" onClick={() => go('')}>
          {tabs.checkIn}
        </Button>
      }
    >
      <div className="page">
        {open ? (
          <>
            <h1>{open.title}</h1>
            <ol className="steps">
              {open.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <img className="help-picture" src={PICTURES[open.key]} alt={words.picture} />
            <div className="actions">
              <Button onClick={() => go('help')}>{words.allTopics}</Button>
            </div>
          </>
        ) : (
          <>
            <h1>{words.title}</h1>
            <ul className="help-topics">
              {words.topics.map(({ key, title }, index) => (
                <li key={key}>
                  <a href={`#help/${key}`}>
                    <Food name={FOODS[index % FOODS.length]!} />
                    {title}
                  </a>
                </li>
              ))}
            </ul>
            {pantry.which === 'real' && (
              <>
                <p>{words.practiceExplained}</p>
                <div className="actions">
                  <Button onClick={() => void door.startPractice()}>
                    {words.practice}
                  </Button>
                </div>
              </>
            )}
          </>
        )}
      </div>
    </Frame>
  );
}
