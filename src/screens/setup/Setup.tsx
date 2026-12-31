import { useState } from 'react';
import { Frame } from '../../parts/Frame.tsx';
import { DEFAULT_SETTINGS, type Settings } from '../../rules/settings.ts';
import { NameStep } from './NameStep.tsx';
import { LimitStep } from './LimitStep.tsx';

interface Props {
  onDone: (settings: Settings) => void;
  onBack: () => void;
}

/** Asks one thing at a time. Nothing is saved until the end. */
export function Setup({ onDone, onBack }: Props) {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [step, setStep] = useState<'name' | 'limit'>('name');
  return (
    <Frame>
      <div className="page">
        {step === 'name' && (
          <NameStep
            name={settings.pantryName}
            onBack={onBack}
            onNext={(pantryName) => {
              setSettings({ ...settings, pantryName });
              setStep('limit');
            }}
          />
        )}
        {step === 'limit' && (
          <LimitStep
            limit={settings.visitLimit}
            onBack={() => setStep('name')}
            onNext={(visitLimit) => onDone({ ...settings, visitLimit })}
          />
        )}
      </div>
    </Frame>
  );
}
