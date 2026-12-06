import React from 'react';
import { transitionBadge, type DrillStep } from '../../data/elettronica-oral';

interface DrillStepHeaderProps {
  index: number;
  total?: number;
  step: DrillStep;
  rightSlot?: React.ReactNode;
}

export default function DrillStepHeader({
  index,
  total,
  step,
  rightSlot,
}: DrillStepHeaderProps) {
  return (
    <div className="dc-oral-card-top">
      <span className="dc-badge">
        Domanda {index + 1}
        {total !== undefined ? ` / ${total}` : ''}
      </span>
      <span className={`dc-oral-angle-pill kind-${step.transitionKind}`}>
        {transitionBadge(step.transitionKind, step.question.angle)}
      </span>
      {rightSlot}
    </div>
  );
}
