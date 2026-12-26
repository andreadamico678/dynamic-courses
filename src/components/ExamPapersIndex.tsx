import React, { useMemo, useState } from 'react';

export interface ExamPaperSummary {
  year: string;
  paperSlug: string;
  title: string;
  date: string;
  type: string;
  typeCategory: string;
  verified: boolean;
  hasTwin: boolean;
  href: string;
}

interface ExamPapersIndexProps {
  papers: ExamPaperSummary[];
  courseLabel: string;
}

const BADGE_CLASS: Record<string, string> = {
  Appello: 'dc-exam-badge--appello',
  Itinere: 'dc-exam-badge--itinere',
  Test: 'dc-exam-badge--test',
  Frammento: 'dc-exam-badge--frammento',
  Raccolta: 'dc-exam-badge--raccolta',
  Legacy: 'dc-exam-badge--legacy',
};

export default function ExamPapersIndex({ papers }: ExamPapersIndexProps) {
  const [selectedYear, setSelectedYear] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [query, setQuery] = useState<string>('');

  const years = useMemo(() => {
    const s = new Set(papers.map((p) => p.year));
    return [...s].sort((a, b) => {
      if (a === 'unknown_year') return 1;
      if (b === 'unknown_year') return -1;
      return b.localeCompare(a);
    });
  }, [papers]);

  const types = useMemo(() => {
    const order = ['Appello', 'Itinere', 'Legacy', 'Test', 'Frammento', 'Raccolta', 'Other'];
    const present = new Set(papers.map((p) => p.typeCategory));
    return order.filter((t) => present.has(t));
  }, [papers]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return papers.filter((p) => {
      if (selectedYear !== 'all' && p.year !== selectedYear) return false;
      if (selectedType !== 'all' && p.typeCategory !== selectedType) return false;
      if (q) {
        const hay = `${p.title} ${p.date} ${p.type} ${p.paperSlug} ${p.year}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [papers, selectedYear, selectedType, query]);

  const grouped = useMemo(() => {
    const map = new Map<string, ExamPaperSummary[]>();
    for (const p of filtered) {
      if (!map.has(p.year)) map.set(p.year, []);
      map.get(p.year)!.push(p);
    }
    return [...map.entries()];
  }, [filtered]);

  return (
    <div className="dc-exam-index not-content">
      <div className="dc-exam-toolbar">
        <div className="dc-exam-search-row">
          <input
            type="search"
            className="dc-exam-search"
            placeholder="Filter by title, date, or keyword…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Filter exam papers"
          />
          <span className="dc-exam-count">
            {filtered.length} / {papers.length} papers
          </span>
        </div>

        <div className="dc-exam-filter-row" role="group" aria-label="Filter by type">
          <button
            type="button"
            className={`dc-exam-pill ${selectedType === 'all' ? 'is-active' : ''}`}
            onClick={() => setSelectedType('all')}
          >
            All types
          </button>
          {types.map((t) => (
            <button
              key={t}
              type="button"
              className={`dc-exam-pill ${selectedType === t ? 'is-active' : ''}`}
              onClick={() => setSelectedType(t)}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="dc-exam-filter-row" role="group" aria-label="Filter by year">
          <button
            type="button"
            className={`dc-exam-pill ${selectedYear === 'all' ? 'is-active' : ''}`}
            onClick={() => setSelectedYear('all')}
          >
            All years
          </button>
          {years.map((y) => (
            <button
              key={y}
              type="button"
              className={`dc-exam-pill ${selectedYear === y ? 'is-active' : ''}`}
              onClick={() => setSelectedYear(y)}
            >
              {y === 'unknown_year' ? 'Unknown' : y}
            </button>
          ))}
        </div>
      </div>

      {grouped.length === 0 ? (
        <div className="dc-exam-empty">No exam papers match the current filters.</div>
      ) : (
        <div className="dc-exam-years">
          {grouped.map(([year, items]) => (
            <section key={year} className="dc-exam-year-group">
              <div className="dc-exam-year-header">
                <h2>{year === 'unknown_year' ? 'Unknown Year' : year}</h2>
                <span className="dc-exam-year-count">
                  {items.length} {items.length === 1 ? 'paper' : 'papers'}
                </span>
              </div>
              <div className="dc-exam-grid">
                {items.map((p) => (
                  <a key={p.href} href={p.href} className="dc-exam-card">
                    <div className="dc-exam-card-top">
                      <span className="dc-exam-date">{p.date || p.year}</span>
                      <span className={`dc-exam-badge ${BADGE_CLASS[p.typeCategory] || ''}`}>
                        {p.typeCategory}
                      </span>
                    </div>
                    <div className="dc-exam-card-title">{p.title}</div>
                    <div className="dc-exam-card-meta">
                      {p.verified && <span className="dc-exam-verified">✓ Verified</span>}
                      {p.hasTwin && <span className="dc-exam-twin">CA twin</span>}
                    </div>
                  </a>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
