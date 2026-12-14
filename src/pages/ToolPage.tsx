import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ResultCard from '../components/ResultCard';
import SourceImageViewer from '../components/SourceImageViewer';
import {
  calculators,
  type CalculatorInput,
} from '../content/calculators';
import { getStandard } from '../content/standards';
import type { CalcValues } from '../lib/calculators/types';

function resolveOptions(input: CalculatorInput, values: CalcValues) {
  if (!input.options) return [];
  return typeof input.options === 'function' ? input.options(values) : input.options;
}

export default function ToolPage() {
  const { id } = useParams();
  const calculator = calculators.find((item) => item.id === id);
  const [values, setValues] = useState<CalcValues>(() => calculator?.defaults ?? {});
  const [imageOpen, setImageOpen] = useState(false);

  useEffect(() => {
    setValues(calculator?.defaults ?? {});
    setImageOpen(false);
  }, [calculator]);

  useEffect(() => {
    if (!calculator) return;

    let next = values;
    let changed = false;

    for (const input of calculator.inputs) {
      if (input.type !== 'select') continue;

      const options = resolveOptions(input, next);
      const current = String(next[input.id] ?? '');
      if (options.length > 0 && !options.some((option) => option.value === current)) {
        next = { ...next, [input.id]: options[0].value };
        changed = true;
      }
    }

    if (changed) setValues(next);
  }, [calculator, values]);

  const result = useMemo(
    () => (calculator ? calculator.compute(values) : null),
    [calculator, values],
  );

  if (!calculator) {
    return (
      <section className="not-found">
        <h1>המחשבון לא נמצא</h1>
        <Link to="/" className="button">
          חזרה לדף הבית
        </Link>
      </section>
    );
  }

  const standard = getStandard(calculator.standardId);
  const visibleInputs = calculator.inputs.filter(
    (input) => !input.showIf || input.showIf(values),
  );

  const setValue = (inputId: string, value: string | number | boolean) => {
    setValues((current) => ({ ...current, [inputId]: value }));
  };

  return (
    <article className="tool-page">
      <nav className="breadcrumbs">
        <Link to="/">דף הבית</Link>
        <span>/</span>
        <span>{calculator.title}</span>
      </nav>

      <header className="page-header">
        <p className="eyebrow">
          {standard?.code} · {calculator.citation}
        </p>
        <h1>{calculator.title}</h1>
        <p>{calculator.description}</p>
      </header>

      <div className="tool-layout">
        <section className="card tool-form" aria-label="קלט המחשבון">
          {visibleInputs.map((input) => (
            <div className="field" key={input.id}>
              {input.type === 'checkbox' ? (
                <label className="checkbox-field">
                  <input
                    type="checkbox"
                    checked={Boolean(values[input.id])}
                    onChange={(event) => setValue(input.id, event.target.checked)}
                  />
                  <span>{input.label}</span>
                </label>
              ) : (
                <>
                  <label htmlFor={`input-${input.id}`}>{input.label}</label>
                  {input.type === 'select' ? (
                    <select
                      id={`input-${input.id}`}
                      value={String(values[input.id] ?? '')}
                      onChange={(event) => setValue(input.id, event.target.value)}
                    >
                      {resolveOptions(input, values).map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <div className="number-field">
                      <input
                        id={`input-${input.id}`}
                        type="number"
                        inputMode="decimal"
                        value={String(values[input.id] ?? '')}
                        onChange={(event) => setValue(input.id, event.target.value)}
                        min={input.min}
                        max={input.max}
                        step={input.step}
                        placeholder={input.placeholder}
                      />
                      {input.unit && <span>{input.unit}</span>}
                    </div>
                  )}
                </>
              )}
              {input.help && <p className="field-help">{input.help}</p>}
            </div>
          ))}

          <button
            type="button"
            className="button button-secondary"
            onClick={() => setValues(calculator.defaults)}
          >
            איפוס
          </button>
        </section>

        <div className="tool-output">
          {result && <ResultCard result={result} />}

          <section className="source-card">
            {standard?.source.kind === 'pdf' ? (
              <a
                className="button button-secondary"
                href={encodeURI(standard.source.src)}
                target="_blank"
                rel="noreferrer"
              >
                פתיחת המסמך המקורי
              </a>
            ) : (
              <button
                type="button"
                className="button button-secondary"
                onClick={() => setImageOpen(true)}
              >
                צפייה במקור
              </button>
            )}
            {standard && (
              <Link to={`/standards/${standard.id}`} className="text-link">
                קרא את הסעיף המלא
              </Link>
            )}
          </section>

          {calculator.notes && calculator.notes.length > 0 && (
            <ul className="notes-list">
              {calculator.notes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          )}

          <p className="disclaimer">
            אינו מהווה תחליף לתקן הרשמי או לחוות דעת מהנדס.
          </p>
        </div>
      </div>

      {imageOpen && standard?.source.kind === 'image' && (
        <SourceImageViewer
          src={standard.source.src}
          caption={standard.source.caption}
          onClose={() => setImageOpen(false)}
        />
      )}
    </article>
  );
}
