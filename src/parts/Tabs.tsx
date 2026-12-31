import { go, useRoute } from '../route.ts';
import { useWords } from '../words/index.ts';
import { Button } from './Button.tsx';
import './Tabs.css';

const SCREENS = ['families'] as const;

/** The way around for a coordinator. Volunteers never see it. */
export function Tabs() {
  const words = useWords().tabs;
  const { screen } = useRoute();
  return (
    <nav className="tabs" aria-label={words.label}>
      {SCREENS.map((name) => (
        <a
          key={name}
          className="tab"
          href={`#${name}`}
          aria-current={screen === name ? 'page' : undefined}
        >
          {words[name]}
        </a>
      ))}
      <Button icon="back" onClick={() => go('')}>
        {words.checkIn}
      </Button>
    </nav>
  );
}
