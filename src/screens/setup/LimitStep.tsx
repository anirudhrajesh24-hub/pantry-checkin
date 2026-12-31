import { useState } from 'react';
import { Button } from '../../parts/Button.tsx';
import { Pick } from '../../parts/Pick.tsx';
import { VISIT_LIMITS, type VisitLimit } from '../../rules/visitLimit.ts';
import { useWords } from '../../words/index.ts';

interface Props {
  limit: VisitLimit;
  onNext: (limit: VisitLimit) => void;
  onBack: () => void;
}

export function LimitStep({ limit, onNext, onBack }: Props) {
  const words = useWords();
  const [chosen, setChosen] = useState(limit);
  return (
    <div className="step">
      <h1>{words.setup.limitTitle}</h1>
      <Pick
        question={words.limits.explained}
        options={VISIT_LIMITS.map((value) => ({ value, label: words.limits[value] }))}
        value={chosen}
        onChange={setChosen}
      />
      <div className="actions">
        <Button look="main" onClick={() => onNext(chosen)}>
          {words.setup.next}
        </Button>
        <Button icon="back" onClick={onBack}>
          {words.setup.back}
        </Button>
      </div>
    </div>
  );
}
