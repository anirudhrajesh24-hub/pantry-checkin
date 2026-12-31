import { useState } from 'react';
import { Frame } from '../../parts/Frame.tsx';
import { DEFAULT_SETTINGS, type Settings } from '../../rules/settings.ts';
import { NameStep } from './NameStep.tsx';
import { LimitStep } from './LimitStep.tsx';
import { NewPin } from '../pin/NewPin.tsx';

interface Props {
  onDone: (settings: Settings, pin: string) => void;
  onBack: () => void;
}

/** Asks one thing at a time. Nothing is saved until the end. */
export function Setup({ onDone, onBack }: Props) {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [step, setStep] = useState<'name' | 'limit' | 'pin'>('name');
  return (
    <Frame>
      {step !== 'pin' && (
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
              onNext={(visitLimit) => {
                setSettings({ ...settings, visitLimit });
                setStep('pin');
              }}
            />
          )}
        </div>
      )}
      {step === 'pin' && (
        <NewPin onDone={(pin) => onDone(settings, pin)} onBack={() => setStep('limit')} />
      )}
    </Frame>
  );
}
