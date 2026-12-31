import { useState } from 'react';
import { Frame } from '../../parts/Frame.tsx';
import { DEFAULT_SETTINGS, type Settings } from '../../rules/settings.ts';
import { NameStep } from './NameStep.tsx';

interface Props {
  onDone: (settings: Settings) => void;
  onBack: () => void;
}

/** Asks one thing at a time. Nothing is saved until the end. */
export function Setup({ onDone, onBack }: Props) {
  const [settings] = useState(DEFAULT_SETTINGS);
  return (
    <Frame>
      <div className="page">
        <NameStep
          name={settings.pantryName}
          onBack={onBack}
          onNext={(pantryName) => onDone({ ...settings, pantryName })}
        />
      </div>
    </Frame>
  );
}
