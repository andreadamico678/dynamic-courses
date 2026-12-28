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
    let pass = 0;
    let fail = 0;
    for (const s of steps) {
      if (s.grade === 'pass') pass++;
      else if (s.grade === 'fail') fail++;
    }
    return { pass, fail };
  }, [steps]);

  const failCount = summary.fail;

  return (
    <div className="dc-oral-review not-content">
      <div className="dc-step-box dc-oral-review-header">
        <span className="dc-oral-muted">
          Superate <strong>{summary.pass}</strong> · Non superate{' '}
          <strong>{summary.fail}</strong>
        </span>

        <div className="dc-btn-group">
          {failCount > 0 && (
            <button type="button" className="dc-btn" onClick={onRetryWeak}>
              Ripeti ({failCount})
            </button>
          )}
          <button
            type="button"
            className="dc-btn dc-btn-primary"
            onClick={onStartNew}
          >
            Nuovo →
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
