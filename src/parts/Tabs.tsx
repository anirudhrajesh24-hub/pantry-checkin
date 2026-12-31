import { go, useRoute } from '../route.ts';
import { useWords } from '../words/index.ts';
import { Button } from './Button.tsx';
import './Tabs.css';

const SCREENS = ['families', 'reports', 'settings'] as const;

/** Screens that belong under another tab. */
const HOME_TAB: Record<string, string> = {
  cards: 'families',
  bringin: 'families',
  copies: 'settings',
};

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
          aria-current={(HOME_TAB[screen] ?? screen) === name ? 'page' : undefined}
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
