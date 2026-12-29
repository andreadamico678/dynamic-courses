import React, { useEffect, useMemo, useState } from 'react';
import { getWeightedTopicGroups, type ChapterGroup } from '../data/elettronica-topics';

type Readiness = 0 | 1 | 2; // 0 = Rosso, 1 = Giallo, 2 = Verde
type WeightFilter = 'all' | '4plus' | '5only';

const STORAGE_KEY = 'dc-elettronica-readiness-v1';

const READINESS_META: Record<Readiness, { label: string; key: string }> = {
  0: { label: 'Rosso', key: 'red' },
  1: { label: 'Giallo', key: 'yellow' },
  2: { label: 'Verde', key: 'green' },
};

export default function TopicChecklist() {
  const groups = useMemo(() => getWeightedTopicGroups(), []);
  const allTopics = useMemo(() => groups.flatMap((g) => g.topics), [groups]);

  const [levels, setLevels] = useState<Record<string, Readiness>>({});
  const [filter, setFilter] = useState<WeightFilter>('all');
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) setLevels(JSON.parse(saved));
    } catch {
      // Ignore storage errors (private mode, etc.)
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(levels));
    } catch {
      // Ignore storage errors
    }
  }, [levels, hydrated]);

  const setLevel = (id: string, value: Readiness) => {
    setLevels((prev) => ({ ...prev, [id]: value }));
  };

  const resetAll = () => {
    setLevels({});
  };

  const visibleGroups = useMemo(() => {
    const match = (w: number) =>
      filter === 'all' ? true : filter === '4plus' ? w >= 4 : w === 5;

    return groups
      .map((g) => ({ ...g, topics: g.topics.filter((t) => match(t.weight)) }))
      .filter((g) => g.topics.length > 0);
  }, [groups, filter]);

  const counts = useMemo(() => {
    let red = 0;
    let yellow = 0;
    let green = 0;
    for (const t of allTopics) {
      const val: Readiness = levels[t.id] ?? 0;
      if (val === 2) green++;
      else if (val === 1) yellow++;
      else red++;
    }
    return { red, yellow, green, total: allTopics.length };
  }, [allTopics, levels]);

  // Group chapters under their Part heading preserving order
  const parts = useMemo(() => {
    const out: Array<{ partLabel: string; chapters: ChapterGroup[] }> = [];
    for (const ch of visibleGroups) {
      const last = out[out.length - 1];
      if (last && last.partLabel === ch.partLabel) {
        last.chapters.push(ch);
      } else {
        out.push({ partLabel: ch.partLabel, chapters: [ch] });
      }
    }
    return out;
  }, [visibleGroups]);

  return (
    <div className="dc-topics not-content">
      <div className="dc-topics-bar">
        <div className="dc-topics-stats">
          <span className="dc-topics-stat is-green">Verde <strong>{counts.green}</strong></span>
          <span className="dc-topics-stat is-yellow">Giallo <strong>{counts.yellow}</strong></span>
          <span className="dc-topics-stat is-red">Rosso <strong>{counts.red}</strong></span>
          <span className="dc-topics-total">/ {counts.total}</span>
        </div>

        <div className="dc-topics-controls">
          <div className="dc-topics-filters" role="group" aria-label="Filtro importanza">
            <button
              type="button"
              className={`dc-btn dc-topics-filter-btn ${filter === 'all' ? 'dc-btn-primary' : ''}`}
              onClick={() => setFilter('all')}
            >
              Tutti
            </button>
            <button
              type="button"
              className={`dc-btn dc-topics-filter-btn ${filter === '4plus' ? 'dc-btn-primary' : ''}`}
              onClick={() => setFilter('4plus')}
            >
              4–5/5
            </button>
            <button
              type="button"
              className={`dc-btn dc-topics-filter-btn ${filter === '5only' ? 'dc-btn-primary' : ''}`}
              onClick={() => setFilter('5only')}
            >
              5/5
            </button>
          </div>
          <button type="button" className="dc-btn dc-topics-reset" onClick={resetAll}>
            Reset
          </button>
        </div>
      </div>

      {parts.map((part) => (
        <section key={part.partLabel} className="dc-topics-part">
          <h2 className="dc-topics-part-title">{part.partLabel}</h2>

          {part.chapters.map((ch) => (
            <div key={ch.id} className="dc-topics-chapter">
              <div className="dc-topics-chapter-head">
                <a href={ch.href}>{ch.label}</a>
              </div>

              <ul className="dc-topics-list">
                {ch.topics.map((topic) => {
                  const val: Readiness = levels[topic.id] ?? 0;
                  const meta = READINESS_META[val];
                  return (
                    <li key={topic.id} className="dc-topics-row">
                      <span className="dc-topics-name">{topic.name}</span>

                      <span className={`dc-topics-weight w-${topic.weight}`} title="Importanza all'esame (fissa)">
                        {topic.weight}/5
                      </span>

                      <div className={`dc-topics-meter is-${meta.key}`}>
                        <input
                          type="range"
                          min={0}
                          max={2}
                          step={1}
                          value={val}
                          aria-label={`Preparazione per ${topic.name}: ${meta.label}`}
                          onChange={(e) => setLevel(topic.id, Number(e.target.value) as Readiness)}
                        />
                        <span className="dc-topics-meter-label">{meta.label}</span>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </section>
      ))}
    </div>
  );
}
