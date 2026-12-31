import { TRY_ALREADY_CAME, TRY_CHECK_IN } from '../../demo/practiceVisits.ts';
import { Button } from '../../parts/Button.tsx';
import { Frame } from '../../parts/Frame.tsx';
import { go } from '../../route.ts';
import { useWords } from '../../words/index.ts';
import './ThingsToTry.css';

export function ThingsToTry() {
  const words = useWords().practice;
  return (
    <Frame>
      <div className="page">
        <h1>{words.title}</h1>
        <ol className="try">
          <li>{words.tryCheckIn(TRY_CHECK_IN)}</li>
          <li>{words.tryAlreadyCame(TRY_ALREADY_CAME)}</li>
          <li>{words.tryReport}</li>
        </ol>
        <div className="actions">
          <Button look="main" onClick={() => go('')}>
            {words.begin}
          </Button>
        </div>
      </div>
    </Frame>
  );
}
