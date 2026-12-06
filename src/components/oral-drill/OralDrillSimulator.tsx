import React, { useMemo, useState } from 'react';
import {
  NODE_BY_ID,
  ORAL_TOPIC_GRAPH,
  buildDrillSequence,
  findSwapStep,
  type DrillPhase,
  type DrillStep,
  type ScopeSelection,
  type SelfGrade,
} from '../../data/elettronica-oral';
import DrillActiveCard from './DrillActiveCard';
import DrillReviewPanel from './DrillReviewPanel';
import DrillSetupPanel from './DrillSetupPanel';

export default function OralDrillSimulator() {
  const [scope, setScope] = useState<ScopeSelection>('all');
  const [length, setLength] = useState<number>(4);
  const [allowBranching, setAllowBranching] = useState<boolean>(true);
  const [phase, setPhase] = useState<DrillPhase>('setup');
  const [steps, setSteps] = useState<DrillStep[]>([]);
  const [currentIdx, setCurrentIdx] = useState<number>(0);

  const [seenMacroIds, setSeenMacroIds] = useState<Set<string>>(() => new Set());
  const [seenQuestionIds, setSeenQuestionIds] = useState<Set<string>>(() => new Set());

  const startNewDrill = () => {
    const { steps: nextSteps, pickedMacroId } = buildDrillSequence(
      ORAL_TOPIC_GRAPH,
      NODE_BY_ID,
      scope,
      length,
      allowBranching,
      seenMacroIds,
      seenQuestionIds,
    );

    const macroPoolSize = ORAL_TOPIC_GRAPH.filter(
      (n) => n.isMacro && (scope === 'all' || n.part === scope),
    ).length;

    setSeenMacroIds((prev) => {
      const next = new Set(prev);
      if (next.size >= macroPoolSize) next.clear();
      next.add(pickedMacroId);
      return next;
    });

    setSeenQuestionIds((prev) => {
      const next = new Set(prev);
      for (const s of nextSteps) next.add(s.question.id);
      return next;
    });

    setSteps(nextSteps);
    setCurrentIdx(0);
    setPhase('drilling');
  };

  const retryWeakSteps = () => {
    const weak = steps.filter(
      (s) => s.grade === 'review' || s.grade === 'partial',
    );
    if (weak.length === 0) return;
    setSteps(
      weak.map((s, idx) => ({
        ...s,
        uid: `retry-${idx}-${s.question.id}-${Date.now()}`,
        userAnswer: '',
        showHint: false,
        grade: undefined,
      })),
    );
    setCurrentIdx(0);
    setPhase('drilling');
  };

  const updateStep = (idx: number, patch: Partial<DrillStep>) => {
    setSteps((prev) =>
      prev.map((s, i) => (i === idx ? { ...s, ...patch } : s)),
    );
  };

  const swapCurrentQuestion = () => {
    const swapped = findSwapStep(
      ORAL_TOPIC_GRAPH,
      NODE_BY_ID,
      steps,
      currentIdx,
      scope,
      allowBranching,
    );
    if (!swapped) return;
    setSteps((prev) => prev.map((s, i) => (i === currentIdx ? swapped : s)));
  };

  const handleNext = () => {
    if (currentIdx + 1 < steps.length) {
      setCurrentIdx((i) => i + 1);
    } else {
      setPhase('review');
    }
  };

  const pathTrail = useMemo(() => {
    const out: string[] = [];
    for (let i = 0; i <= currentIdx && i < steps.length; i++) {
      const label = steps[i].partLabel;
      if (out[out.length - 1] !== label) out.push(label);
    }
    return out;
  }, [steps, currentIdx]);

  const currentStep = steps[currentIdx];

  return (
    <div className="dc-oral-app">
      <DrillSetupPanel
        scope={scope}
        onScopeChange={setScope}
        length={length}
        onLengthChange={setLength}
        allowBranching={allowBranching}
        onAllowBranchingChange={setAllowBranching}
        phase={phase}
        onStart={startNewDrill}
      />

      {phase === 'setup' && (
        <div className="dc-step-box not-content">
          <p>
            Ogni drill inizia sempre con una <strong>domanda principale</strong> scelta
            casualmente dall’area selezionata e prosegue con{' '}
            <strong>follow-up non prevedibili</strong> (approfondimenti sullo stesso
            argomento o collegamenti ad argomenti vicini).
          </p>
          <p className="dc-oral-muted">
            Puoi scrivere la risposta a punti mentre la formuli mentalmente (o
            dettarla/scriverla su tablet) oppure lasciare il campo vuoto e rispondere
            a mente: le soluzioni modello compaiono tutte insieme solo al termine del
            drill.
          </p>
        </div>
      )}

      {phase === 'drilling' && currentStep && (
        <DrillActiveCard
          step={currentStep}
          index={currentIdx}
          total={steps.length}
          pathTrail={pathTrail}
          onAnswerChange={(val) => updateStep(currentIdx, { userAnswer: val })}
          onToggleHint={() =>
            updateStep(currentIdx, { showHint: !currentStep.showHint })
          }
          onSwap={swapCurrentQuestion}
          onFinishEarly={() => setPhase('review')}
          onNext={handleNext}
        />
      )}

      {phase === 'review' && (
        <DrillReviewPanel
          steps={steps}
          onGrade={(idx, grade: SelfGrade) => updateStep(idx, { grade })}
          onRetryWeak={retryWeakSteps}
          onStartNew={startNewDrill}
        />
      )}
    </div>
  );
}
