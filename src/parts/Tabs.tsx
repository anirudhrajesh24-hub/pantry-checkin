import { go, useRoute } from '../route.ts';
import { useSettings } from '../pantryContext.ts';
import type { ExtraTool } from '../rules/settings.ts';
import { useWords } from '../words/index.ts';
import { Button } from './Button.tsx';
import './Tabs.css';

const SCREENS = ['families', 'reports', 'settings'] as const;

/** The tools with something for a coordinator to see. */
const HAS_A_SIDE: ExtraTool[] = ['hours', 'flyer', 'stock'];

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
  const hasExtras = useSettings().extraTools.some((tool) => HAS_A_SIDE.includes(tool));
  const tabs = hasExtras ? [...SCREENS, 'extras' as const] : SCREENS;
  return (
    <nav className="tabs" aria-label={words.label}>
      {tabs.map((name) => (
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
