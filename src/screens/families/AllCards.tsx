import { useCallback, useState } from 'react';
import { useLive } from '../../data/useLive.ts';
import { usePantry } from '../../pantryContext.ts';
import { Button } from '../../parts/Button.tsx';
import { Frame } from '../../parts/Frame.tsx';
import { CARDS_PER_PAGE, PrintCards } from '../../parts/PrintCards.tsx';
import { Tabs } from '../../parts/Tabs.tsx';
import { useWords } from '../../words/index.ts';

interface Props {
  /** Only the families from this list that was brought in. */
  importId?: string;
}

/** Prints a card for everyone who still comes. */
export function AllCards({ importId }: Props) {
  const words = useWords().cards;
  const pantry = usePantry();
  const [printing, setPrinting] = useState(false);
  const askFamilies = useCallback(() => pantry.listFamilies(), [pantry]);
  const families = useLive(askFamilies)?.filter(
    (family) => !family.notComing && (!importId || family.importId === importId),
  );

  return (
    <Frame corner={<Tabs />}>
      <div className="page">
        <h1>{words.allTitle}</h1>
        {families && (
          <>
            <p>
              {words.allExplained(
                families.length,
                Math.ceil(families.length / CARDS_PER_PAGE),
              )}
            </p>
            <p>{words.paper}</p>
            <div className="actions">
              <Button
                look="main"
                icon="print"
                disabled={families.length === 0 || printing}
                onClick={() => setPrinting(true)}
              >
                {words.printAll(families.length)}
              </Button>
            </div>
            {printing && (
              <PrintCards families={families} onDone={() => setPrinting(false)} />
            )}
          </>
        )}
      </div>
    </Frame>
  );
}
