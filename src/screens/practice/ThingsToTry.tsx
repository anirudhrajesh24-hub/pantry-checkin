import { TRY_ALREADY_CAME, TRY_CHECK_IN } from '../../demo/practiceVisits.ts';
import { Button } from '../../parts/Button.tsx';
import { Frame } from '../../parts/Frame.tsx';
import { go } from '../../route.ts';
import { useWords } from '../../words/index.ts';
import { useState } from 'react';
import { useDoor } from '../../doorContext.ts';
import { PRACTICE_PIN } from '../../demo/practice.ts';
import './ThingsToTry.css';

export function ThingsToTry() {
  const words = useWords().practice;
  const door = useDoor();
  const [asking, setAsking] = useState(false);

  if (asking) {
    return (
      <Frame>
        <div className="page">
          <h1>{words.startOverQuestion}</h1>
          <p>{words.startOverExplained}</p>
          <div className="actions">
            <Button look="main" icon="back" autoFocus onClick={() => setAsking(false)}>
              {words.goBack}
            </Button>
            <Button look="remove" onClick={() => void door.startPracticeOver()}>
              {words.yesStartOver}
            </Button>
          </div>
        </div>
      </Frame>
    );
  }

  return (
    <Frame>
      <div className="page">
        <h1>{words.title}</h1>
        <ol className="steps">
          <li>{words.tryCheckIn(TRY_CHECK_IN)}</li>
          <li>{words.tryAlreadyCame(TRY_ALREADY_CAME)}</li>
          <li>{words.tryReport(PRACTICE_PIN)}</li>
        </ol>
        <div className="actions">
          <Button look="main" onClick={() => go('')}>
            {words.begin}
          </Button>
        </div>
        <div className="actions practice-ways-out">
          <Button onClick={door.leavePractice}>{words.leave}</Button>
          <Button onClick={() => setAsking(true)}>{words.startOver}</Button>
        </div>
      </div>
    </Frame>
  );
}
