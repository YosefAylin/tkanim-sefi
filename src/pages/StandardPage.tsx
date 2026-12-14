import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import SourceImageViewer from '../components/SourceImageViewer';
import { calculators } from '../content/calculators';
import { getStandard } from '../content/standards';
import { categoryLabels } from '../content/types';

export default function StandardPage() {
  const { id } = useParams();
  const standard = getStandard(id ?? '');
  const [imageOpen, setImageOpen] = useState(false);

  if (!standard) {
    return (
      <section className="not-found">
        <h1>התקן לא נמצא</h1>
        <Link to="/" className="button">
          חזרה לדף הבית
        </Link>
      </section>
    );
  }

  const linkedCalculators = calculators.filter(
    (calculator) => calculator.standardId === standard.id,
  );

  return (
    <article className="standard-page">
      <nav className="breadcrumbs">
        <Link to="/">דף הבית</Link>
        <span>/</span>
        <span>
          {standard.docType === 'manufacturer' ? 'הוראות יצרן' : 'תקנים'}
        </span>
        <span>/</span>
        <span>{standard.code}</span>
      </nav>

      <header className="page-header">
        <p className="eyebrow">
          {standard.code} · {categoryLabels[standard.category]}
        </p>
        <h1>{standard.title}</h1>
        <p>{standard.summary}</p>
      </header>

      {standard.sections.map((section, index) => (
        <section
          className="card content-section"
          key={`${section.title ?? 'section'}-${index}`}
        >
          {section.title && <h2>{section.title}</h2>}
          <ul className="rule-list">
            {section.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      ))}

      {standard.tables?.map((table) => (
        <section className="card content-section" key={table.id}>
          <h2>{table.title}</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  {table.columns.map((column) => (
                    <th key={column}>{column}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {table.rows.map((row, rowIndex) => (
                  <tr key={`${table.id}-${rowIndex}`}>
                    {row.map((cell, cellIndex) => (
                      <td key={`${table.id}-${rowIndex}-${cellIndex}`}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {table.notes && (
            <ul className="notes-list">
              {table.notes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          )}
        </section>
      ))}

      {linkedCalculators.length > 0 && (
        <section className="card content-section">
          <h2>מחשבונים קשורים</h2>
          <div className="link-list">
            {linkedCalculators.map((calculator) => (
              <Link
                key={calculator.id}
                to={`/tools/${calculator.id}`}
                className="text-link"
              >
                {calculator.title}
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="card content-section source-section">
        <h2>מקור</h2>
        {standard.source.kind === 'pdf' ? (
          <a
            className="source-file"
            href={encodeURI(standard.source.src)}
            target="_blank"
            rel="noreferrer"
          >
            <span className="source-file-badge">PDF</span>
            <span className="source-file-text">
              <strong>{standard.source.caption}</strong>
              <span>פתח את המסמך המקורי</span>
            </span>
          </a>
        ) : (
          <button
            type="button"
            className="source-thumb"
            onClick={() => setImageOpen(true)}
          >
            <img
              src={standard.source.src}
              alt={standard.source.caption}
              loading="lazy"
            />
            <span>הצג את המקור</span>
          </button>
        )}
      </section>

      {imageOpen && standard.source.kind === 'image' && (
        <SourceImageViewer
          src={standard.source.src}
          caption={standard.source.caption}
          onClose={() => setImageOpen(false)}
        />
      )}
    </article>
  );
}
