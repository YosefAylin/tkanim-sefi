import { renderToString } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import App from './App';

function render(path: string): string {
  return renderToString(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
}

describe('App smoke tests', () => {
  it('renders the home page with collapsed calculator and standard sections', () => {
    const html = render('/');

    expect(html).toContain('מחשבונים');
    expect(html).toContain('תקנים');
    expect(html).toContain('הוראות יצרן');
    expect(html).not.toContain('מפתח מחיצה');
  });

  it('renders the partition calculator with a result', () => {
    const html = render('/tools/partition-span');

    expect(html).toContain('מפתח מחיצה');
    expect(html).toContain('מפתח מקסימלי');
  });

  it('renders a standard page with its tables', () => {
    const html = render('/standards/plumbing-1205-2-3');

    expect(html).toContain('שיפועים ותמיכות');
    expect(html).toContain('2.0%');
  });

  it('renders a PDF-sourced standard with a source file link', () => {
    const html = render('/standards/sealing-se980');

    expect(html).toContain('תרמוקיר SE 980');
    expect(html).toContain('PDF');
    expect(html).toContain('פתח את המסמך המקורי');
  });

  it('renders the substrate and adhesive compatibility table', () => {
    const html = render('/standards/tiles-substrate-adhesive');

    expect(html).toContain('התאמת מצע ודבק לאריחים');
    expect(html).toContain('בלוק בטון אוטוקלאב (AAC)');
  });
});
