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
  phase,
  onStart,
}: DrillSetupPanelProps) {
  return (
    <div className="dc-step-box dc-oral-controls not-content">
      <div className="dc-oral-section-label">
        1. Scegli l’area d’esame (dalla lista ufficiale)
      </div>

      <div className="dc-oral-part-grid">
        <button
          type="button"
          className={`dc-btn ${scope === 'all' ? 'dc-btn-primary' : ''}`}
          onClick={() => onScopeChange('all')}
        >
          Tutte le 6 aree (Misto)
        </button>
        {ORAL_PARTS.map((p) => (
          <button
            key={p.id}
            type="button"
            className={`dc-btn ${scope === p.id ? 'dc-btn-primary' : ''}`}
            onClick={() => onScopeChange(p.id)}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="dc-oral-options-row">
        <div className="dc-oral-option-group">
          <span className="dc-oral-option-label">Domande per drill:</span>
          <div className="dc-seg">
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
        </div>

        <label className="dc-oral-toggle">
          <input
            type="checkbox"
            checked={allowBranching}
            onChange={(e) => onAllowBranchingChange(e.target.checked)}
          />
          <span>Collegamenti dinamici tra argomenti</span>
        </label>

        <button
          type="button"
          className="dc-btn dc-btn-primary"
          onClick={onStart}
        >
          {phase === 'setup' ? 'Avvia Drill Orale' : 'Nuovo Drill Casuale'}
        </button>
      </div>
    </div>
  );
}
