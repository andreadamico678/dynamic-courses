import React, { useEffect, useState } from 'react';
import {
  getTimeLimitSec,
  type DrillStep,
  type SelfGrade,
} from '../../data/elettronica-oral';
import MathText from '../MathText';
import DrillStepHeader from './DrillStepHeader';
import GradeButtons from './GradeButtons';
import KeyPointsBox from './KeyPointsBox';

interface DrillActiveCardProps {
  step: DrillStep;
  index: number;
  total: number;
  checkPerStep: boolean;
  onAnswerChange: (value: string) => void;
  onToggleHint: () => void;
  onToggleReveal: () => void;
  onGrade: (grade: SelfGrade) => void;
  onSwap: () => void;
  onFinishEarly: () => void;
  onNext: () => void;
}

function formatTime(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export default function DrillActiveCard({
  step,
  index,
  total,
  checkPerStep,
  onAnswerChange,
  onToggleHint,
  onToggleReveal,
  onGrade,
  onSwap,
  onFinishEarly,
  onNext,
}: DrillActiveCardProps) {
  const showSolution = checkPerStep && Boolean(step.revealed);
  const [secondsLeft, setSecondsLeft] = useState<number>(() =>
    getTimeLimitSec(step),
  );

  useEffect(() => {
    setSecondsLeft(getTimeLimitSec(step));
  }, [step.uid]);

  useEffect(() => {
    if (showSolution || secondsLeft <= 0) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [step.uid, showSolution, secondsLeft <= 0]);

  return (
    <div className="dc-step-box dc-oral-card not-content">
      <DrillStepHeader
        index={index}
        total={total}
        step={step}
        rightSlot={
          <span
            className={`dc-oral-timer ${secondsLeft === 0 ? 'is-expired' : ''}`}
            aria-label="Tempo consigliato"
          >
            {formatTime(secondsLeft)}
          </span>
        }
      />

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

      {showSolution && (
        <div className="dc-oral-inline-sol">
          <KeyPointsBox
            keyPoints={step.question.keyPoints}
            chapterLink={step.chapterLink}
            chapterLabel={step.chapterLabel}
            diagrams={step.diagrams}
          />
          <GradeButtons grade={step.grade} onGrade={onGrade} />
        </div>
      )}

      <div className="dc-oral-actions">
        <div className="dc-btn-group">
          <button type="button" className="dc-btn" onClick={onToggleHint}>
            {step.showHint ? 'Nascondi indizio' : 'Indizio'}
          </button>
          <button type="button" className="dc-btn" onClick={onSwap}>
            Cambia
          </button>
          {checkPerStep && (
            <button
              type="button"
              className={`dc-btn ${step.revealed ? 'dc-btn-primary' : ''}`}
              onClick={onToggleReveal}
            >
              {step.revealed ? 'Nascondi' : 'Verifica'}
            </button>
          )}
        </div>

        <div className="dc-btn-group">
          {index > 0 && index + 1 < total && (
            <button type="button" className="dc-btn" onClick={onFinishEarly}>
              Riepilogo
            </button>
          )}
          <button
            type="button"
            className="dc-btn dc-btn-primary"
            onClick={onNext}
          >
            {index + 1 < total ? 'Avanti →' : 'Riepilogo →'}
          </button>
        </div>
      </div>
    </div>
  );
}
