import type { Report } from '../../rules/report.ts';
import { countPeople } from '../../rules/types.ts';
import { useWords } from '../../words/index.ts';
import './ReportBody.css';

/** The numbers, each with what it means. The same on screen and on paper. */
export function ReportBody({ report }: { report: Report }) {
  const words = useWords().reports;
  const totals = [
    { number: report.visits, ...words.visits },
    { number: report.familiesServed, ...words.familiesServed },
    { number: countPeople(report.peopleServed), ...words.peopleServed },
    { number: countPeople(report.differentPeople), ...words.differentPeople },
  ];
  return (
    <dl className="totals">
      {totals.map(({ number, label, meaning }) => (
        <div key={label} className="total">
          <dt>{label}</dt>
          <dd className="total-number">{number.toLocaleString()}</dd>
          <dd className="total-meaning">{meaning}</dd>
        </div>
      ))}
    </dl>
  );
}
