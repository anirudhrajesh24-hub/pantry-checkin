import { useCallback, useState } from 'react';
import { Frame } from '../../parts/Frame.tsx';
import { Tabs } from '../../parts/Tabs.tsx';
import { type Range, RANGE_NAMES, type RangeName, rangeFor } from '../../rules/range.ts';
import { useToday } from '../../useToday.ts';
import { formatRange } from '../../words/format.ts';
import { useWords } from '../../words/index.ts';
import { Notice } from '../../parts/Notice.tsx';
import { TextBox } from '../../parts/TextBox.tsx';
import { isLocalDate } from '../../rules/dates.ts';
import { useLive } from '../../data/useLive.ts';
import { usePantry } from '../../pantryContext.ts';
import { buildReport } from '../../rules/report.ts';
import { ReportBody } from './ReportBody.tsx';
import { Button } from '../../parts/Button.tsx';
import { writeCsv } from '../../rules/csv.ts';
import { saveFile } from '../../saveFile.ts';
import { visitRows } from './visitRows.ts';
import { excelFile } from './excelFile.ts';
import { PrintNow } from '../../parts/PrintNow.tsx';
import { ReportPaper } from './ReportPaper.tsx';
import './Reports.css';

function ReportFor({ range: { from, to } }: { range: Range }) {
  const words = useWords();
  const pantry = usePantry();
  const [printing, setPrinting] = useState(false);
  const askReport = useCallback(async () => {
    const [families, visits] = await Promise.all([
      pantry.listFamilies(),
      pantry.listVisits(from, to),
    ]);
    return { families, visits, totals: buildReport({ families, visits, from, to }) };
  }, [pantry, from, to]);
  const report = useLive(askReport);
  if (!report) return <p>{words.oneMoment}</p>;

  const fileName = words.reports.fileName(from, to);
  const saveCsv = () => {
    const rows = visitRows(words, report.families, report.visits);
    // The mark at the front tells Excel that names may have accents.
    const file = new Blob(['\uFEFF', writeCsv(rows)], { type: 'text/csv' });
    saveFile(`${fileName}.csv`, file);
  };

  const title = formatRange(words, { from, to });
  const saveExcel = async () =>
    saveFile(
      `${fileName}.xlsx`,
      await excelFile(words, { ...report, report: report.totals, title }),
    );

  return (
    <>
      <h2>{title}</h2>
      <ReportBody report={report.totals} />
      <div className="actions">
        <Button look="main" icon="print" onClick={() => setPrinting(true)}>
          {words.reports.print}
        </Button>
        <Button onClick={() => void saveExcel()}>{words.reports.saveExcel}</Button>
        <Button onClick={saveCsv}>{words.reports.saveCsv}</Button>
      </div>
      <p>{words.reports.filesHaveNames}</p>
      {printing && (
        <PrintNow onDone={() => setPrinting(false)}>
          <ReportPaper range={{ from, to }} report={report.totals} />
        </PrintNow>
      )}
    </>
  );
}

export function Reports() {
  const words = useWords();
  const today = useToday();
  const [choice, setChoice] = useState<RangeName | 'choose'>('month');
  const [chosen, setChosen] = useState(() => rangeFor('month', today));
  const range = choice === 'choose' ? chosen : rangeFor(choice, today);
  const rangeIsRight =
    isLocalDate(range.from) && isLocalDate(range.to) && range.from <= range.to;

  return (
    <Frame corner={<Tabs />}>
      <div className="page">
        <h1>{words.reports.title}</h1>
        <div className="actions" role="group" aria-label={words.reports.dates}>
          {[...RANGE_NAMES, 'choose' as const].map((name) => (
            <button
              key={name}
              type="button"
              className="range"
              aria-pressed={choice === name}
              onClick={() => setChoice(name)}
            >
              {words.reports[name]}
            </button>
          ))}
        </div>
        {choice === 'choose' && (
          <div className="range-dates">
            <TextBox
              label={words.reports.from}
              type="date"
              value={chosen.from}
              onChange={(event) => setChosen({ ...chosen, from: event.target.value })}
            />
            <TextBox
              label={words.reports.to}
              type="date"
              value={chosen.to}
              onChange={(event) => setChosen({ ...chosen, to: event.target.value })}
            />
          </div>
        )}
        {rangeIsRight ? (
          <ReportFor range={range} />
        ) : (
          <Notice>{words.reports.wrongDates}</Notice>
        )}
      </div>
    </Frame>
  );
}
