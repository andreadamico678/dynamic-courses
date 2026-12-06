import React, { useMemo } from 'react';
import type { DrillStep, SelfGrade } from '../../data/elettronica-oral';
import DrillReviewItem from './DrillReviewItem';

interface DrillReviewPanelProps {
  steps: DrillStep[];
  onGrade: (index: number, grade: SelfGrade) => void;
  onRetryWeak: () => void;
  onStartNew: () => void;
}

export default function DrillReviewPanel({
  steps,
  onGrade,
  onRetryWeak,
  onStartNew,
}: DrillReviewPanelProps) {
  const summary = useMemo(() => {
    let solid = 0;
    let partial = 0;
    let review = 0;
    for (const s of steps) {
      if (s.grade === 'solid') solid++;
      else if (s.grade === 'partial') partial++;
      else if (s.grade === 'review') review++;
    }
    return { solid, partial, review };
  }, [steps]);

  const weakCount = summary.partial + summary.review;

  return (
    <div className="dc-oral-review not-content">
      <div className="dc-step-box dc-oral-review-header">
        <div>
          <h3 className="dc-oral-review-title">Confronto Finale del Drill</h3>
          <p className="dc-oral-muted">
            Valuta ogni risposta confrontandola con i punti chiave: Solide{' '}
            <strong>{summary.solid}</strong> · Parziali{' '}
            <strong>{summary.partial}</strong> · Da ripassare{' '}
            <strong>{summary.review}</strong>
          </p>
        </div>

        <div className="dc-btn-group">
          {weakCount > 0 && (
            <button type="button" className="dc-btn" onClick={onRetryWeak}>
              Ripeti solo quelle da ripassare ({weakCount})
            </button>
          )}
          <button
            type="button"
            className="dc-btn dc-btn-primary"
            onClick={onStartNew}
          >
            Nuovo Drill →
          </button>
        </div>
      </div>

      <div className="dc-oral-review-list">
        {steps.map((step, idx) => (
          <DrillReviewItem
            key={step.uid}
            step={step}
            index={idx}
            onGrade={(grade) => onGrade(idx, grade)}
          />
        ))}
      </div>
    </div>
  );
}
