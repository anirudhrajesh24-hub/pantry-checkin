import { useCallback, useState } from 'react';
import { CoordinatorFrame } from '../../parts/CoordinatorFrame.tsx';
import type { Range } from '../../rules/range.ts';
import { PickDates } from '../../parts/PickDates.tsx';
import { formatRange } from '../../words/format.ts';
import { useWords } from '../../words/index.ts';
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
      {/* Next to the dates, because printing is what most people come here for. */}
      <div className="report-top">
        <h2>{title}</h2>
        <Button look="main" icon="print" onClick={() => setPrinting(true)}>
          {words.reports.print}
        </Button>
      </div>
      <ReportBody report={report.totals} />
      <div className="actions">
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
  return (
    <CoordinatorFrame>
      <div className="page">
        <h1>{words.reports.title}</h1>
        <PickDates>{(range) => <ReportFor range={range} />}</PickDates>
      </div>
    </CoordinatorFrame>
  );
}
