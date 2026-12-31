import { buildReport } from '../../rules/report.ts';
import { countPeople, type LocalDate, type Visit } from '../../rules/types.ts';
import { useWords } from '../../words/index.ts';
import './TodayCount.css';

export function TodayCount({ visits, today }: { visits: Visit[]; today: LocalDate }) {
  const words = useWords();
  const report = buildReport({ families: [], visits, from: today, to: today });
  return (
    <p className="today">
      {words.checkIn.today}: <strong>{words.families(report.familiesServed)}</strong>
      <br />
      <strong>{words.people(countPeople(report.peopleServed))}</strong>
    </p>
  );
}
