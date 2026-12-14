import type { ReactNode } from 'react';

interface CollapsibleSectionProps {
  id: string;
  title: string;
  count: number;
  open: boolean;
  onToggle: () => void;
  children: ReactNode;
}

export default function CollapsibleSection({
  id,
  title,
  count,
  open,
  onToggle,
  children,
}: CollapsibleSectionProps) {
  return (
    <section className="section">
      <h2 className="section-heading">
        <button
          type="button"
          className="section-toggle"
          aria-expanded={open}
          aria-controls={id}
          onClick={onToggle}
        >
          <span className="section-toggle-label">
            <svg
              className={`chevron${open ? ' is-open' : ''}`}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
            <span>{title}</span>
          </span>
          <span className="section-count">{count}</span>
        </button>
      </h2>

      {open && (
        <div id={id} className="grid">
          {children}
        </div>
      )}
    </section>
  );
}
