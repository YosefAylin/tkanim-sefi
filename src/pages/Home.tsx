import { useEffect, useMemo, useState } from 'react';
import CalculatorCard from '../components/CalculatorCard';
import CollapsibleSection from '../components/CollapsibleSection';
import SearchBar from '../components/SearchBar';
import StandardCard from '../components/StandardCard';
import { calculators, type CalculatorDef } from '../content/calculators';
import { getStandard, standards } from '../content/standards';
import {
  categoryLabels,
  type Category,
  type Standard,
} from '../content/types';
import { matchesQuery } from '../lib/normalize';

const categoryOrder: Category[] = [
  'concrete_blocks',
  'plumbing',
  'plaster',
  'tiles_and_adhesives',
  'sealing',
  'primers',
];

function standardHaystack(standard: Standard): string {
  return [
    standard.code,
    standard.title,
    standard.summary,
    categoryLabels[standard.category],
    ...standard.sections.flatMap((section) => [
      section.title ?? '',
      ...section.items,
    ]),
    ...(standard.tables?.flatMap((table) => [
      table.title,
      ...table.columns,
      ...table.rows.flat(),
    ]) ?? []),
  ].join(' ');
}

function calculatorHaystack(calculator: CalculatorDef): string {
  const standard = getStandard(calculator.standardId);

  return [
    calculator.title,
    calculator.description,
    calculator.citation,
    standard?.code ?? '',
    standard?.title ?? '',
    standard ? categoryLabels[standard.category] : '',
  ].join(' ');
}

export default function Home() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<Category | 'all'>('all');
  const [calculatorsOpen, setCalculatorsOpen] = useState(false);
  const [standardsOpen, setStandardsOpen] = useState(false);
  const [manufacturersOpen, setManufacturersOpen] = useState(false);

  useEffect(() => {
    if (query.trim() || category !== 'all') {
      setCalculatorsOpen(true);
      setStandardsOpen(true);
      setManufacturersOpen(true);
    }
  }, [query, category]);

  const categoryCounts = useMemo(() => {
    const counts = Object.fromEntries(
      categoryOrder.map((item) => [item, 0]),
    ) as Record<Category, number>;

    for (const standard of standards) counts[standard.category] += 1;

    return counts;
  }, []);

  const filteredCalculators = useMemo(
    () =>
      calculators.filter((calculator) => {
        const standard = getStandard(calculator.standardId);

        if (category !== 'all' && standard?.category !== category) return false;
        return matchesQuery(calculatorHaystack(calculator), query);
      }),
    [category, query],
  );

  const filteredStandards = useMemo(
    () =>
      standards.filter((standard) => {
        if (standard.docType === 'manufacturer') return false;
        if (category !== 'all' && standard.category !== category) return false;
        return matchesQuery(standardHaystack(standard), query);
      }),
    [category, query],
  );

  const filteredManufacturers = useMemo(
    () =>
      standards.filter((standard) => {
        if (standard.docType !== 'manufacturer') return false;
        if (category !== 'all' && standard.category !== category) return false;
        return matchesQuery(standardHaystack(standard), query);
      }),
    [category, query],
  );

  const hasResults =
    filteredCalculators.length > 0 ||
    filteredStandards.length > 0 ||
    filteredManufacturers.length > 0;

  return (
    <>
      <section className="hero">
        <p className="eyebrow">תקנים בשטח</p>
        <h1>התקן הנכון, בכיס, בלי לדפדף.</h1>
        <p className="hero-text">
          חפש תקן, קרא את הסעיף, וחשב את המידה הנדרשת — מהר ובשטח.
        </p>
        <SearchBar value={query} onChange={setQuery} />

        <div className="category-menu-wrap">
          <span className="category-menu-label">תיקיות</span>
          <nav className="category-menu" aria-label="סינון לפי תיקייה">
            <button
              type="button"
              className={`category-chip${category === 'all' ? ' is-active' : ''}`}
              onClick={() => setCategory('all')}
              aria-pressed={category === 'all'}
            >
              הכל <span>{standards.length}</span>
            </button>
            {categoryOrder.map((item) => (
              <button
                key={item}
                type="button"
                className={`category-chip${category === item ? ' is-active' : ''}`}
                onClick={() => setCategory(item)}
                aria-pressed={category === item}
              >
                {categoryLabels[item]} <span>{categoryCounts[item]}</span>
              </button>
            ))}
          </nav>
        </div>
      </section>

      {!hasResults && (
        <p className="empty-state">
          לא נמצאו תוצאות. נסה מונח אחר, מספר תקן או תיקייה אחרת.
        </p>
      )}

      {filteredCalculators.length > 0 && (
        <CollapsibleSection
          id="calculators-section"
          title="מחשבונים"
          count={filteredCalculators.length}
          open={calculatorsOpen}
          onToggle={() => setCalculatorsOpen((open) => !open)}
        >
          {filteredCalculators.map((calculator) => (
            <CalculatorCard key={calculator.id} calculator={calculator} />
          ))}
        </CollapsibleSection>
      )}

      {filteredStandards.length > 0 && (
        <CollapsibleSection
          id="standards-section"
          title="תקנים"
          count={filteredStandards.length}
          open={standardsOpen}
          onToggle={() => setStandardsOpen((open) => !open)}
        >
          {filteredStandards.map((standard) => (
            <StandardCard key={standard.id} standard={standard} />
          ))}
        </CollapsibleSection>
      )}

      {filteredManufacturers.length > 0 && (
        <CollapsibleSection
          id="manufacturers-section"
          title="הוראות יצרן"
          count={filteredManufacturers.length}
          open={manufacturersOpen}
          onToggle={() => setManufacturersOpen((open) => !open)}
        >
          {filteredManufacturers.map((standard) => (
            <StandardCard key={standard.id} standard={standard} />
          ))}
        </CollapsibleSection>
      )}
    </>
  );
}
