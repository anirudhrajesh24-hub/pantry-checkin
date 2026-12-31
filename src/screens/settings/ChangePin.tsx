import { useState } from 'react';
import { usePantry } from '../../pantryContext.ts';
import { Frame } from '../../parts/Frame.tsx';
import { go } from '../../route.ts';
import { NewPin } from '../pin/NewPin.tsx';
import { RecoveryCode } from '../pin/RecoveryCode.tsx';

/** A new PIN always comes with a new recovery code, and the old code stops working. */
export function ChangePin() {
  const pantry = usePantry();
  const [code, setCode] = useState<string | null>(null);
  const backToSettings = () => go('settings');
  return (
    <Frame>
      {code ? (
        <RecoveryCode code={code} onDone={backToSettings} />
      ) : (
        <NewPin
          onDone={(pin) => void pantry.setLock(pin).then(setCode)}
          onBack={backToSettings}
        />
      )}
    </Frame>
  );
}
