import { Button } from '../../parts/Button.tsx';
import type { Visit } from '../../rules/types.ts';
import { formatTime } from '../../words/format.ts';
import { useWords } from '../../words/index.ts';
import './LastVisit.css';

interface Props {
  visit: Visit | null;
  onUndo: (visit: Visit) => void;
}

/**
 * The line at the bottom. After an undo it says so and offers nothing more. Moving on to
 * the visit before that would let a double tap undo two families.
 */
export function LastVisit({ visit, onUndo }: Props) {
  const words = useWords();
  if (!visit) return <div className="last" />;
  return (
    <div className="last">
      <p>
        {visit.undoneAt
          ? words.checkIn.undone(visit.familyId)
          : words.checkIn.last(visit.familyId, formatTime(words, visit.at))}
      </p>
      {!visit.undoneAt && (
        <Button icon="undo" onClick={() => onUndo(visit)}>
          {words.checkIn.undo}
        </Button>
      )}
    </div>
  );
}
