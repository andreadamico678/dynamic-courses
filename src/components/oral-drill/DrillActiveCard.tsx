import React from 'react';
import type { DrillStep } from '../../data/elettronica-oral';
import MathText from '../MathText';
import DrillStepHeader from './DrillStepHeader';

interface DrillActiveCardProps {
  step: DrillStep;
  index: number;
  total: number;
  pathTrail: string[];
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
  pathTrail,
  onAnswerChange,
  onToggleHint,
  onSwap,
  onFinishEarly,
  onNext,
}: DrillActiveCardProps) {
  return (
    <div className="dc-step-box dc-oral-card not-content">
      <DrillStepHeader
        index={index}
        total={total}
        step={step}
        rightSlot={
          <span className="dc-oral-trail">
            Percorso: {pathTrail.join(' → ')}
          </span>
        }
      />

      <div className="dc-oral-topic-title">{step.nodeTitle}</div>

      <div className="dc-oral-prompt">
        <MathText text={step.question.prompt} rich />
      </div>

      {step.showHint && (
        <div className="dc-hint-box dc-oral-hint">
          <strong>Indizio:</strong> <MathText text={step.question.hint} rich />
        </div>
      )}

      <textarea
        className="dc-oral-textarea"
        rows={5}
        placeholder="Scrivi qui i punti chiave o la tua risposta mentre la esponi mentalmente (facoltativo — puoi anche rispondere a mente o disegnare su tablet)..."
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
            {step.showHint ? 'Nascondi indizio' : 'Mostra indizio'}
          </button>
          <button
            type="button"
            className="dc-btn"
            onClick={onSwap}
            title="Sostituisce questa domanda con un altro argomento o ramo"
          >
            Cambia domanda
          </button>
        </div>

        <div className="dc-btn-group">
          {index > 0 && index + 1 < total && (
            <button type="button" className="dc-btn" onClick={onFinishEarly}>
              Confronta ora
            </button>
          )}
          <button
            type="button"
            className="dc-btn dc-btn-primary"
            onClick={onNext}
          >
            {index + 1 < total
              ? 'Prossima domanda →'
              : 'Termina e confronta soluzioni →'}
          </button>
        </div>
      </div>
    </div>
  );
}
