import React from 'react';
import type { DrillStep } from '../../data/elettronica-oral';
import MathText from '../MathText';
import DrillStepHeader from './DrillStepHeader';

interface DrillActiveCardProps {
  step: DrillStep;
  index: number;
  total: number;
  onAnswerChange: (value: string) => void;
  onToggleHint: () => void;
  onSwap: () => void;
  onFinishEarly: () => void;
  onNext: () => void;
}

export default function DrillActiveCard({
  step,
  index,
  total,
  onAnswerChange,
  onToggleHint,
  onSwap,
  onFinishEarly,
  onNext,
}: DrillActiveCardProps) {
  return (
    <div className="dc-step-box dc-oral-card not-content">
      <DrillStepHeader index={index} total={total} step={step} />

      <div className="dc-oral-prompt">
        <MathText text={step.question.prompt} rich />
      </div>

      {step.showHint && (
        <div className="dc-hint-box dc-oral-hint">
          <MathText text={step.question.hint} rich />
        </div>
      )}

      <textarea
        className="dc-oral-textarea"
        rows={4}
        placeholder="Appunti (opzionale)..."
        value={step.userAnswer}
        onChange={(e) => onAnswerChange(e.target.value)}
        onKeyDown={(e) => {
          if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
            e.preventDefault();
            onNext();
          }
        }}
      />

      <div className="dc-oral-actions">
        <div className="dc-btn-group">
          <button type="button" className="dc-btn" onClick={onToggleHint}>
            {step.showHint ? 'Nascondi indizio' : 'Indizio'}
          </button>
          <button type="button" className="dc-btn" onClick={onSwap}>
            Cambia
          </button>
        </div>

        <div className="dc-btn-group">
          {index > 0 && index + 1 < total && (
            <button type="button" className="dc-btn" onClick={onFinishEarly}>
              Soluzioni
            </button>
          )}
          <button
            type="button"
            className="dc-btn dc-btn-primary"
            onClick={onNext}
          >
            {index + 1 < total ? 'Avanti →' : 'Soluzioni →'}
          </button>
        </div>
      </div>
    </div>
  );
}
