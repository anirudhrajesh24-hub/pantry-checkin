import { type ReactNode, useState } from 'react';
import { usePantry, useSettings } from '../../pantryContext.ts';
import { CoordinatorFrame } from '../../parts/CoordinatorFrame.tsx';
import { type Settings as PantrySettings } from '../../rules/settings.ts';
import { useWords } from '../../words/index.ts';
import { PantryName } from './PantryName.tsx';
import { VisitLimitChoice } from './VisitLimitChoice.tsx';
import { OpenTimes } from './OpenTimes.tsx';
import { formatOpenTimes } from '../../words/format.ts';
import { Tick } from '../../parts/Tick.tsx';
import { Languages } from './Languages.tsx';
import { Button } from '../../parts/Button.tsx';
import { go } from '../../route.ts';
import { NewVersion } from './NewVersion.tsx';
import './Settings.css';

/** Each part saves by itself, so there is no big Save button to forget. */
export interface PartProps {
  settings: PantrySettings;
  change: (changes: Partial<PantrySettings>) => Promise<void>;
}

/** One closed line until it is pressed, so the page stays short. */
function Part({
  title,
  now,
  children,
}: {
  title: string;
  now?: string;
  children: ReactNode;
}) {
  const words = useWords().settings;
  return (
    <details className="setting">
      <summary>
        <span className="setting-title">{title}</span>
        {now && <span>{now}</span>}
        <span className="setting-press">{words.change}</span>
        <span className="setting-press">{words.close}</span>
      </summary>
      <div className="setting-inside">{children}</div>
    </details>
  );
}

export function Settings() {
  const words = useWords();
  const pantry = usePantry();
  // Changes show at once and are saved right behind, so a tap never seems ignored.
  const [settings, setSettings] = useState(useSettings());
  const part: PartProps = {
    settings,
    change: (changes) => {
      const changed = { ...settings, ...changes };
      setSettings(changed);
      return pantry.saveSettings(changed);
    },
  };
  return (
    <CoordinatorFrame>
      <div className="page">
        <h1>{words.settings.title}</h1>
        <NewVersion />
        <div className="settings">
          <Part title={words.setup.nameLabel} now={settings.pantryName}>
            <PantryName {...part} />
          </Part>
          <Part title={words.settings.limit} now={words.limits[settings.visitLimit]}>
            <VisitLimitChoice {...part} />
          </Part>
          <Part
            title={words.settings.openTitle}
            now={formatOpenTimes(words, settings) || words.settings.notSet}
          >
            <OpenTimes {...part} />
          </Part>
          <Part
            title={words.settings.languagesTitle}
            now={String(settings.languages.length)}
          >
            <Languages {...part} />
          </Part>
          <Part
            title={words.settings.volunteersTitle}
            now={settings.volunteersAdd ? words.settings.yes : words.settings.no}
          >
            <p>{words.settings.volunteersExplained}</p>
            <Tick
              label={words.settings.volunteersAdd}
              ticked={settings.volunteersAdd}
              onChange={(volunteersAdd) => void part.change({ volunteersAdd })}
            />
          </Part>
          <Part title={words.settings.copiesTitle}>
            <Button onClick={() => go('copies')}>{words.settings.copiesOpen}</Button>
          </Part>
          <Part title={words.settings.pinTitle}>
            <p>{words.settings.pinExplained}</p>
            {pantry.which === 'practice' ? (
              <p>{words.settings.pinPractice}</p>
            ) : (
              <Button icon="lock" onClick={() => go('settings', 'pin')}>
                {words.settings.pinChange}
              </Button>
            )}
          </Part>
        </div>
      </div>
    </CoordinatorFrame>
  );
}
