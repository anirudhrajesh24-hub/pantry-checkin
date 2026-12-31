import { Button } from '../../parts/Button.tsx';
import { Frame } from '../../parts/Frame.tsx';
import { useWords } from '../../words/index.ts';
import './Welcome.css';

/** The first thing anybody sees on a new device. */
export function Welcome({ onPractice }: { onPractice: () => void }) {
  const words = useWords().welcome;
  return (
    <Frame>
      <div className="welcome">
        <h1>{words.title}</h1>
        <p>{words.about}</p>
        <div className="welcome-choice">
          <Button look="main" huge onClick={onPractice}>
            {words.practice}
          </Button>
          <p>{words.practiceExplained}</p>
        </div>
      </div>
    </Frame>
  );
}
