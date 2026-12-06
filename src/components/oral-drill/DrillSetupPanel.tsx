import React from 'react';
import {
  ORAL_PARTS,
  type DrillPhase,
  type ScopeSelection,
} from '../../data/elettronica-oral';

interface DrillSetupPanelProps {
  scope: ScopeSelection;
  onScopeChange: (scope: ScopeSelection) => void;
  length: number;
  onLengthChange: (length: number) => void;
  allowBranching: boolean;
  onAllowBranchingChange: (allow: boolean) => void;
  checkPerStep: boolean;
  onCheckPerStepChange: (check: boolean) => void;
  phase: DrillPhase;
  onStart: () => void;
}

export default function DrillSetupPanel({
  scope,
  onScopeChange,
  length,
  onLengthChange,
  allowBranching,
  onAllowBranchingChange,
  checkPerStep,
  onCheckPerStepChange,
  phase,
  onStart,
}: DrillSetupPanelProps) {
  return (
    <div className="dc-step-box dc-oral-controls not-content">
      <div className="dc-oral-part-grid">
        <button
          type="button"
          className={`dc-btn ${scope === 'all' ? 'dc-btn-primary' : ''}`}
          onClick={() => onScopeChange('all')}
        >
          Tutte
        </button>
        {ORAL_PARTS.map((p) => (
          <button
            key={p.id}
            type="button"
            className={`dc-btn ${scope === p.id ? 'dc-btn-primary' : ''}`}
            onClick={() => onScopeChange(p.id)}
          >
            {p.number}. {p.shortLabel}
          </button>
        ))}
      </div>

      <div className="dc-oral-options-row">
        <div className="dc-oral-option-group">
          <div className="dc-seg" aria-label="Numero di domande">
            {[3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                className={length === n ? 'is-active' : ''}
                onClick={() => onLengthChange(n)}
              >
                {n}
              </button>
            ))}
          </div>

          <label className="dc-oral-toggle">
            <input
              type="checkbox"
              checked={allowBranching}
              onChange={(e) => onAllowBranchingChange(e.target.checked)}
            />
            <span>Collegamenti</span>
          </label>

          <label className="dc-oral-toggle">
            <input
              type="checkbox"
              checked={checkPerStep}
              onChange={(e) => onCheckPerStepChange(e.target.checked)}
            />
            <span>Soluzione subito</span>
          </label>
        </div>

        <button
          type="button"
          className="dc-btn dc-btn-primary"
          onClick={onStart}
        >
          {phase === 'setup' ? 'Avvia' : 'Nuovo'}
        </button>
      </div>
    </div>
  );
}
