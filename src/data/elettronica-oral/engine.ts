import { DIAGRAMS_BY_NODE } from './diagrams';
import type {
  DrillStep,
  OralQuestionItem,
  OralTopicNode,
  QuestionAngle,
  ScopeSelection,
} from './types';
import { ORAL_PARTS } from './types';

const PART_BY_ID = Object.fromEntries(ORAL_PARTS.map((p) => [p.id, p]));

function pickRandom<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

function makeStep(
  uid: string,
  node: OralTopicNode,
  transitionKind: DrillStep['transitionKind'],
  question: OralQuestionItem,
): DrillStep {
  return {
    uid,
    nodeId: node.id,
    nodeTitle: node.title,
    partLabel: PART_BY_ID[node.part]?.shortLabel ?? node.part,
    chapterLink: node.chapterLink,
    chapterLabel: node.chapterLabel,
    diagrams: DIAGRAMS_BY_NODE[node.id],
    transitionKind,
    question,
    userAnswer: '',
    showHint: false,
  };
}

export function transitionBadge(
  kind: DrillStep['transitionKind'],
  angle: QuestionAngle,
): string {
  if (kind === 'main') return 'Principale';
  if (kind === 'branch') return `Collegamento · ${angle}`;
  return angle;
}

const DEFAULT_TIME_LIMIT_SEC: Record<DrillStep['transitionKind'], number> = {
  main: 180,
  branch: 120,
  zoom: 90,
};

export function getTimeLimitSec(step: DrillStep): number {
  return step.question.timeLimitSec ?? DEFAULT_TIME_LIMIT_SEC[step.transitionKind];
}

export function buildDrillSequence(
  graph: OralTopicNode[],
  nodeById: Record<string, OralTopicNode>,
  scope: ScopeSelection,
  length: number,
  allowBranching: boolean,
  seenMacroIds: Set<string>,
  seenQuestionIds: Set<string>,
): { steps: DrillStep[]; pickedMacroId: string } {
  const macroPool = graph.filter(
    (n) => n.isMacro && (scope === 'all' || n.part === scope),
  );
  const freshMacros = macroPool.filter((n) => !seenMacroIds.has(n.id));
  const startNode = pickRandom(freshMacros.length > 0 ? freshMacros : macroPool);

  const usedQIds = new Set<string>();
  const freshOpeners = startNode.openers.filter((q) => !seenQuestionIds.has(q.id));
  const opener = pickRandom(freshOpeners.length > 0 ? freshOpeners : startNode.openers);
  usedQIds.add(opener.id);

  const steps: DrillStep[] = [makeStep(`step-0-${opener.id}`, startNode, 'main', opener)];
  let currentNode = startNode;

  for (let i = 1; i < length; i++) {
    const localCandidates = currentNode.followUps.filter((q) => !usedQIds.has(q.id));
    const neighborCandidates: Array<{ node: OralTopicNode; q: OralQuestionItem }> = [];

    if (allowBranching) {
      for (const nId of currentNode.neighbors) {
        const nb = nodeById[nId];
        if (!nb) continue;
        for (const q of [...nb.followUps, ...nb.openers]) {
          if (!usedQIds.has(q.id)) neighborCandidates.push({ node: nb, q });
        }
      }
    }

    const shouldBranch =
      allowBranching &&
      neighborCandidates.length > 0 &&
      (localCandidates.length === 0 || Math.random() < (i >= 2 ? 0.65 : 0.4));

    if (shouldBranch) {
      const freshNb = neighborCandidates.filter((c) => !seenQuestionIds.has(c.q.id));
      const chosen = pickRandom(freshNb.length > 0 ? freshNb : neighborCandidates);
      usedQIds.add(chosen.q.id);
      currentNode = chosen.node;
      steps.push(makeStep(`step-${i}-${chosen.q.id}`, chosen.node, 'branch', chosen.q));
      continue;
    }

    if (localCandidates.length > 0) {
      const freshLocal = localCandidates.filter((q) => !seenQuestionIds.has(q.id));
      const chosenQ = pickRandom(freshLocal.length > 0 ? freshLocal : localCandidates);
      usedQIds.add(chosenQ.id);
      steps.push(makeStep(`step-${i}-${chosenQ.id}`, currentNode, 'zoom', chosenQ));
      continue;
    }

    const fallbackPool: Array<{ node: OralTopicNode; q: OralQuestionItem }> = [];
    for (const n of graph) {
      if (scope !== 'all' && n.part !== scope) continue;
      for (const q of [...n.followUps, ...n.openers]) {
        if (!usedQIds.has(q.id)) fallbackPool.push({ node: n, q });
      }
    }
    if (fallbackPool.length === 0) break;
    const chosen = pickRandom(fallbackPool);
    usedQIds.add(chosen.q.id);
    currentNode = chosen.node;
    steps.push(makeStep(`step-${i}-${chosen.q.id}`, chosen.node, 'branch', chosen.q));
  }

  return { steps, pickedMacroId: startNode.id };
}

export function findSwapStep(
  graph: OralTopicNode[],
  nodeById: Record<string, OralTopicNode>,
  steps: DrillStep[],
  currentIdx: number,
  scope: ScopeSelection,
  allowBranching: boolean,
): DrillStep | null {
  const usedIds = new Set(steps.map((s) => s.question.id));
  const pool: Array<{
    node: OralTopicNode;
    q: OralQuestionItem;
    kind: DrillStep['transitionKind'];
  }> = [];

  if (currentIdx === 0) {
    for (const n of graph) {
      if (!n.isMacro || (scope !== 'all' && n.part !== scope)) continue;
      for (const q of n.openers) {
        if (!usedIds.has(q.id)) pool.push({ node: n, q, kind: 'main' });
      }
    }
  } else {
    const prevNode = nodeById[steps[currentIdx - 1].nodeId];
    if (prevNode) {
      for (const q of prevNode.followUps) {
        if (!usedIds.has(q.id)) pool.push({ node: prevNode, q, kind: 'zoom' });
      }
      if (allowBranching) {
        for (const nId of prevNode.neighbors) {
          const nb = nodeById[nId];
          if (!nb) continue;
          for (const q of [...nb.followUps, ...nb.openers]) {
            if (!usedIds.has(q.id)) pool.push({ node: nb, q, kind: 'branch' });
          }
        }
      }
    }
  }

  if (pool.length === 0) return null;
  const chosen = pickRandom(pool);
  return makeStep(
    `swap-${currentIdx}-${chosen.q.id}-${Date.now()}`,
    chosen.node,
    chosen.kind,
    chosen.q,
  );
}
