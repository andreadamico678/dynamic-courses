import React from 'react';
import type { SelfGrade } from '../../data/elettronica-oral';

interface GradeButtonsProps {
  grade?: SelfGrade;
  onGrade: (grade: SelfGrade) => void;
}

const GRADE_OPTIONS: Array<{ value: SelfGrade; label: string }> = [
  { value: 'solid', label: 'Solida' },
  { value: 'partial', label: 'Parziale' },
  { value: 'review', label: 'Da ripassare' },
];

export default function GradeButtons({ grade, onGrade }: GradeButtonsProps) {
  return (
    <div className="dc-oral-grade-row">
      {GRADE_OPTIONS.map((opt) => (
        <button
          key={opt.value}
          type="button"
          className={`dc-btn dc-oral-grade-btn grade-${opt.value} ${
            grade === opt.value ? 'is-selected' : ''
          }`}
          onClick={() => onGrade(opt.value)}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
