import React from 'react';
import type { DrillStep, SelfGrade } from '../../data/elettronica-oral';
import MathText from '../MathText';
import DrillStepHeader from './DrillStepHeader';
import GradeButtons from './GradeButtons';
import KeyPointsBox from './KeyPointsBox';

interface DrillReviewItemProps {
  step: DrillStep;
  index: number;
  onGrade: (grade: SelfGrade) => void;
}

export default function DrillReviewItem({
  step,
  index,
  onGrade,
}: DrillReviewItemProps) {
  const hasAnswer = step.userAnswer.trim().length > 0;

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

      <div className={hasAnswer ? 'dc-oral-compare-grid' : 'dc-oral-single-col'}>
        {hasAnswer && (
          <div className="dc-oral-compare-col">
            <div className="dc-oral-col-title">La tua risposta</div>
            <div className="dc-oral-user-text">{step.userAnswer}</div>
          </div>
        )}

        <KeyPointsBox
          keyPoints={step.question.keyPoints}
          diagrams={step.diagrams}
        />
      </div>

      <GradeButtons grade={step.grade} onGrade={onGrade} />
    </div>
  );
}
