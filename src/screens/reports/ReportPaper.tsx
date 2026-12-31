import type { Range } from '../../rules/range.ts';
import type { Report } from '../../rules/report.ts';
import { formatRange } from '../../words/format.ts';
import { useWords } from '../../words/index.ts';
import { ReportBody } from './ReportBody.tsx';
import { PracticeBand } from '../../parts/PracticeBand.tsx';
import { useSettings } from '../../pantryContext.ts';
import './ReportPaper.css';

/** One page to hand to a food bank. Totals only, so it never names a family. */
export function ReportPaper({ range, report }: { range: Range; report: Report }) {
  const words = useWords();
  const { pantryName } = useSettings();
  return (
    <article className="report-paper">
      <PracticeBand />
      <header>
        <p>{pantryName}</p>
        <h1>{formatRange(words, range)}</h1>
      </header>
      <ReportBody report={report} />
      <footer>{words.reports.noNames}</footer>
    </article>
  );
}
