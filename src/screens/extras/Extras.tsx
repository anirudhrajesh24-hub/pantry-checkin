import { useSettings } from '../../pantryContext.ts';
import { CoordinatorFrame } from '../../parts/CoordinatorFrame.tsx';
import { Way } from '../../parts/Way.tsx';
import { LowNotice } from '../stock/LowNotice.tsx';
import { useWords } from '../../words/index.ts';

/** The coordinator's side of whichever extra tools are on. */
export function Extras() {
  const words = useWords();
  const { extraTools } = useSettings();
  return (
    <CoordinatorFrame>
      <div className="page">
        <h1>{words.tools.title}</h1>
        {extraTools.includes('stock') && <LowNotice />}
        {extraTools.includes('hours') && (
          <Way
            to="extras/hours"
            icon="clock"
            title={words.hours.title}
            about={words.hours.summary}
          />
        )}
        {extraTools.includes('flyer') && (
          <Way
            to="extras/flyer"
            icon="print"
            title={words.tools.flyer.name}
            about={words.tools.flyer.about}
          />
        )}
        {extraTools.includes('stock') && (
          <Way
            to="extras/stock"
            icon="box"
            title={words.tools.stock.name}
            about={words.tools.stock.about}
          />
        )}
      </div>
    </CoordinatorFrame>
  );
}
