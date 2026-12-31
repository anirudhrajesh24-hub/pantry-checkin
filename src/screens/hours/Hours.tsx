import { useCallback } from 'react';
import { useLive } from '../../data/useLive.ts';
import { writeExcel } from '../../excelSheets.ts';
import { usePantry } from '../../pantryContext.ts';
import { Button } from '../../parts/Button.tsx';
import { CoordinatorFrame } from '../../parts/CoordinatorFrame.tsx';
import { PickDates } from '../../parts/PickDates.tsx';
import type { Range } from '../../rules/range.ts';
import { hoursByPerson } from '../../rules/hours.ts';
import { saveFile } from '../../saveFile.ts';
import { formatRange } from '../../words/format.ts';
import { useWords } from '../../words/index.ts';
import { Forgotten } from './Forgotten.tsx';
import { hoursRows } from './hoursRows.ts';

function HoursFor({ range: { from, to } }: { range: Range }) {
  const words = useWords();
  const pantry = usePantry();
  const ask = useCallback(() => pantry.listShifts(from, to), [pantry, from, to]);
  const shifts = useLive(ask);
  if (!shifts) return <p>{words.oneMoment}</p>;
  const people = hoursByPerson(shifts);
  const total = people.reduce((sum, { minutes }) => sum + minutes, 0);

  const saveExcel = async () => {
    const { totals, everyTime } = hoursRows(words, shifts);
    const file = await writeExcel([
      { name: words.reports.sheets.totals, rows: totals, widths: [28, 9, 9] },
      { name: words.hours.times, rows: everyTime, widths: [12, 28, 11, 11, 9] },
    ]);
    saveFile(`${words.hours.fileName(from, to)}.xlsx`, file);
  };

  return (
    <>
      <h2>{formatRange(words, { from, to })}</h2>
      {people.length === 0 ? (
        <p>{words.hours.none}</p>
      ) : (
        <>
          <table className="table">
            <thead>
              <tr>
                <th scope="col">{words.hours.person}</th>
                <th scope="col">{words.hours.times}</th>
                <th scope="col">{words.hours.total}</th>
              </tr>
            </thead>
            <tbody>
              {people.map(({ name, times, minutes }) => (
                <tr key={name}>
                  <th scope="row">{name}</th>
                  <td>{times}</td>
                  <td>{words.hours.length(minutes)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <th scope="row">{words.hours.total}</th>
                <td>{people.reduce((sum, { times }) => sum + times, 0)}</td>
                <td>{words.hours.length(total)}</td>
              </tr>
            </tfoot>
          </table>
          <div className="actions">
            <Button look="main" onClick={() => void saveExcel()}>
              {words.reports.saveExcel}
            </Button>
          </div>
        </>
      )}
    </>
  );
}

export function Hours() {
  const words = useWords().hours;
  return (
    <CoordinatorFrame>
      <div className="page">
        <h1>{words.title}</h1>
        <Forgotten />
        <PickDates>{(range) => <HoursFor range={range} />}</PickDates>
      </div>
    </CoordinatorFrame>
  );
}
