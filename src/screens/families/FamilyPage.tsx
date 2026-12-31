import { useCallback, useState } from 'react';
import { useLive } from '../../data/useLive.ts';
import { usePantry } from '../../pantryContext.ts';
import { Frame } from '../../parts/Frame.tsx';
import { Tabs } from '../../parts/Tabs.tsx';
import type { FamilyDetails } from '../../rules/types.ts';
import { useWords } from '../../words/index.ts';
import { FamilyForm } from './FamilyForm.tsx';
import { GoodNews } from '../../parts/GoodNews.tsx';
import { Notice } from '../../parts/Notice.tsx';
import { NotComing } from './NotComing.tsx';
import { Button } from '../../parts/Button.tsx';
import { FamilyCard } from '../../parts/FamilyCard.tsx';
import { PrintCards } from '../../parts/PrintCards.tsx';
import './FamilyPage.css';

export function FamilyPage({ id }: { id: string }) {
  const words = useWords();
  const pantry = usePantry();
  const askFamily = useCallback(() => pantry.getFamily(id), [pantry, id]);
  const family = useLive(askFamily);
  const [changesSaved, setChangesSaved] = useState(false);

  const [printing, setPrinting] = useState(false);

  const save = async (details: FamilyDetails) => {
    await pantry.changeFamily(id, details);
    setChangesSaved(true);
    window.scrollTo(0, 0);
  };

  return (
    <Frame corner={<Tabs />}>
      {family && (
        <div className="page">
          <h1>{family.name}</h1>
          <p>{words.familyPage.number(family.id)}</p>
          {family.notComing && (
            <>
              <Notice>{words.familyPage.isNotComing}</Notice>
              <div className="actions">
                <Button onClick={() => void pantry.setNotComing(id, false)}>
                  {words.familyPage.bringBack}
                </Button>
              </div>
            </>
          )}
          {changesSaved && <GoodNews>{words.familyPage.changesSaved}</GoodNews>}
          <FamilyForm family={family} onSave={(details) => void save(details)} />
          <section className="family-card">
            <h2>{words.familyPage.card}</h2>
            <FamilyCard family={family} />
            <Button icon="print" onClick={() => setPrinting(true)}>
              {words.cards.printOne}
            </Button>
            {printing && (
              <PrintCards families={[family]} onDone={() => setPrinting(false)} />
            )}
          </section>
          {!family.notComing && <NotComing family={family} />}
        </div>
      )}
    </Frame>
  );
}
