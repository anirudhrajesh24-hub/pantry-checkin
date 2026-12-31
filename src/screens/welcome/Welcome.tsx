import { Button } from '../../parts/Button.tsx';
import { Frame } from '../../parts/Frame.tsx';
import { useSwitchLanguage, useWords } from '../../words/index.ts';
import { Facts } from './Facts.tsx';
import { TabletDemo } from './TabletDemo.tsx';
import './Welcome.css';

interface Props {
  onPractice: () => void;
  onSetUp: () => void;
}

/** The first thing anybody sees on a new device. */
export function Welcome({ onPractice, onSetUp }: Props) {
  const { welcome: words, otherLanguage } = useWords();
  const switchLanguage = useSwitchLanguage();
  return (
    <Frame
      corner={
        <Button lang={otherLanguage.lang} onClick={switchLanguage}>
          {otherLanguage.name}
        </Button>
      }
    >
      <div className="welcome">
        <div className="welcome-hello">
          <h1>{words.title}</h1>
          <p>{words.about}</p>
        </div>
        <div className="welcome-picture">
          <TabletDemo />
        </div>
        <div className="welcome-choices">
          <div className="welcome-choice">
            <Button look="main" huge onClick={onPractice}>
              {words.practice}
            </Button>
            <p>{words.practiceExplained}</p>
          </div>
          <div className="welcome-choice">
            <Button huge onClick={onSetUp}>
              {words.setUp}
            </Button>
            <p>{words.setUpExplained}</p>
          </div>
        </div>
      </div>
      <Facts />
    </Frame>
  );
}
