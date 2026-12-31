import { useState } from 'react';
import { Frame } from '../../parts/Frame.tsx';
import { DEFAULT_SETTINGS, type Settings } from '../../rules/settings.ts';
import { NameStep } from './NameStep.tsx';
import { LimitStep } from './LimitStep.tsx';
import { NewPin } from '../pin/NewPin.tsx';
import { RecoveryCode } from '../pin/RecoveryCode.tsx';

interface Props {
  /** Saves the pantry and gives back its recovery code. */
  onSave: (settings: Settings, pin: string) => Promise<string>;
  onDone: () => void;
  onBack: () => void;
}

/** Asks one thing at a time. Nothing is saved until the end. */
export function Setup({ onSave, onDone, onBack }: Props) {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [step, setStep] = useState<'name' | 'limit' | 'pin'>('name');
  const [code, setCode] = useState<string | null>(null);

  if (code) {
    return (
      <Frame>
        <RecoveryCode code={code} pantryName={settings.pantryName} onDone={onDone} />
      </Frame>
    );
  }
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
        <NewPin
          onDone={(pin) => void onSave(settings, pin).then(setCode)}
          onBack={() => setStep('limit')}
        />
      )}
    </Frame>
  );
}
