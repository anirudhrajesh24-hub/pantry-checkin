import type { Report } from '../../rules/report.ts';
import { countPeople } from '../../rules/types.ts';
import { useWords } from '../../words/index.ts';
import { ageRange } from '../../rules/ages.ts';
import { barsFor } from '../../rules/chart.ts';
import { VisitsChart, VisitsTable } from './VisitsChart.tsx';
import { HouseholdPicture } from '../../parts/pictures/HouseholdPicture.tsx';
import './ReportBody.css';

const NOBODY = { adults: 0, children: 0, seniors: 0 };

/** The numbers, each with what it means. The same on screen and on paper. */
export function ReportBody({ report }: { report: Report }) {
  const words = useWords().reports;
  const totals = [
    { number: report.visits, ...words.visits },
    { number: report.familiesServed, ...words.familiesServed },
    { number: countPeople(report.peopleServed), ...words.peopleServed },
    { number: countPeople(report.differentPeople), ...words.differentPeople },
    { number: report.newFamilies, ...words.newFamilies },
  ];
  return (
    <>
      <dl className="totals">
        {totals.map(({ number, label, meaning }) => (
          <div key={label} className="total">
            <dt>{label}</dt>
            <dd className="total-number">{number.toLocaleString()}</dd>
            <dd className="total-meaning">{meaning}</dd>
          </div>
        ))}
      </dl>
      <h2>{barsFor(report.days).each === 'day' ? words.byDay : words.byMonth}</h2>
      <VisitsChart days={report.days} />
      <VisitsTable days={report.days} />
      <h2>{words.ageTable}</h2>
      <table className="table">
        <thead>
          <tr>
            <th scope="col">{words.ageGroup}</th>
            <th scope="col">{words.peopleServed.label}</th>
            <th scope="col">{words.differentPeople.label}</th>
          </tr>
        </thead>
        <tbody>
          {(['adults', 'children', 'seniors'] as const).map((group) => (
            <tr key={group}>
              <th scope="row">
                <span className="age">
                  <HouseholdPicture household={{ ...NOBODY, [group]: 1 }} />
                  {words[group](ageRange(group))}
                </span>
              </th>
              <td>{report.peopleServed[group].toLocaleString()}</td>
              <td>{report.differentPeople[group].toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
