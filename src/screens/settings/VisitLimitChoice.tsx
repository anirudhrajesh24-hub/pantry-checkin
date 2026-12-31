import { Pick } from '../../parts/Pick.tsx';
import { VISIT_LIMITS } from '../../rules/visitLimit.ts';
import { useWords } from '../../words/index.ts';
import type { PartProps } from './Settings.tsx';

export function VisitLimitChoice({ settings, change }: PartProps) {
  const { limits } = useWords();
  return (
    <Pick
      question={limits.explained}
      options={VISIT_LIMITS.map((value) => ({ value, label: limits[value] }))}
      value={settings.visitLimit}
      onChange={(visitLimit) => void change({ visitLimit })}
    />
  );
}
