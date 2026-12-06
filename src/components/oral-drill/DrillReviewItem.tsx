import React from 'react';
import type { DrillStep, SelfGrade } from '../../data/elettronica-oral';
import MathText from '../MathText';
import DrillStepHeader from './DrillStepHeader';

interface DrillReviewItemProps {
  step: DrillStep;
  index: number;
  onGrade: (grade: SelfGrade) => void;
}

const GRADE_OPTIONS: Array<{ value: SelfGrade; label: string }> = [
  { value: 'solid', label: 'Solida' },
  { value: 'partial', label: 'Parziale' },
  { value: 'review', label: 'Da ripassare' },
];

export default function DrillReviewItem({
  step,
  index,
  onGrade,
}: DrillReviewItemProps) {
  return (
    <div className="dc-step-box dc-oral-review-item not-content">
      <DrillStepHeader
        index={index}
        step={step}
        rightSlot={
          <a className="dc-oral-chapter-link" href={step.chapterLink}>
            {step.chapterLabel} ↗
          </a>
        }
      />

      <div className="dc-oral-review-prompt">
        <MathText text={step.question.prompt} rich />
      </div>

      <div className="dc-oral-compare-grid">
        <div className="dc-oral-compare-col">
          <div className="dc-oral-col-title">La tua risposta</div>
          {step.userAnswer.trim() ? (
            <div className="dc-oral-user-text">{step.userAnswer}</div>
          ) : (
            <div className="dc-oral-muted">
              Nessun testo inserito (risposta mentale / su tablet).
            </div>
          )}
        </div>

        <div className="dc-oral-compare-col">
          <div className="dc-oral-col-title">Punti chiave della soluzione</div>
          <ul className="dc-oral-keypoints">
            {step.question.keyPoints.map((kp, kIdx) => (
              <li key={kIdx}>
                <MathText text={kp} rich />
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="dc-oral-grade-row">
        <span className="dc-oral-option-label">Autovalutazione:</span>
        {GRADE_OPTIONS.map((opt) => (
          <button
            key={opt.value}
            type="button"
            className={`dc-btn dc-oral-grade-btn grade-${opt.value} ${
              step.grade === opt.value ? 'is-selected' : ''
            }`}
            onClick={() => onGrade(opt.value)}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}
