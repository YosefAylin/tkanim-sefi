import type { CalcResult } from '../lib/calculators/types';

export default function ResultCard({ result }: { result: CalcResult }) {
  return (
    <section className={`result result-${result.status}`} aria-live="polite">
      <div className="result-headline">{result.headline}</div>

      {result.details && result.details.length > 0 && (
        <dl className="result-details">
          {result.details.map((detail) => (
            <div key={detail.label}>
              <dt>{detail.label}</dt>
              <dd>{detail.value}</dd>
            </div>
          ))}
        </dl>
      )}

      {result.warnings && result.warnings.length > 0 && (
        <ul className="result-warnings">
          {result.warnings.map((warning) => (
            <li key={warning}>{warning}</li>
          ))}
        </ul>
      )}

      {result.notes && result.notes.length > 0 && (
        <ul className="result-notes">
          {result.notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      )}
    </section>
  );
}
