export type OralPartId =
  | 'fisica'
  | 'diodi'
  | 'mos'
  | 'opamp'
  | 'digitale'
  | 'stadi';

export type ScopeSelection = OralPartId | 'all';
export type SelfGrade = 'solid' | 'partial' | 'review';
export type DrillPhase = 'setup' | 'drilling' | 'review';

export type QuestionAngle =
  | 'Domanda Principale'
  | 'Meccanismo'
  | 'What-If'
  | 'Confronto'
  | 'Relazione / Grafico'
  | 'Trappola';

export interface OralPartMeta {
  id: OralPartId;
  number: number;
  label: string;
  shortLabel: string;
}

export interface OralQuestionItem {
  id: string;
  prompt: string;
  angle: QuestionAngle;
  hint: string;
  keyPoints: string[];
  timeLimitSec?: number;
}

export interface OralTopicNode {
  id: string;
  part: OralPartId;
  title: string;
  isMacro: boolean;
  chapterLink: string;
  chapterLabel: string;
  openers: OralQuestionItem[];
  followUps: OralQuestionItem[];
  neighbors: string[];
}

import type { OralDiagram } from './diagrams';

export type { OralDiagram };

export interface DrillStep {
  uid: string;
  nodeId: string;
  nodeTitle: string;
  partLabel: string;
  chapterLink: string;
  chapterLabel: string;
  diagrams?: OralDiagram[];
  transitionKind: 'main' | 'zoom' | 'branch';
  question: OralQuestionItem;
  userAnswer: string;
  showHint: boolean;
  revealed?: boolean;
  grade?: SelfGrade;
}

export const ORAL_PARTS: OralPartMeta[] = [
  { id: 'fisica', number: 1, label: '1. Fisica dei Dispositivi', shortLabel: 'Fisica' },
  { id: 'diodi', number: 2, label: '2. Diodi', shortLabel: 'Diodi' },
  { id: 'mos', number: 3, label: '3. Transistori MOS', shortLabel: 'MOS' },
  { id: 'opamp', number: 4, label: '4. Amplificatori operazionali', shortLabel: 'Op-Amp' },
  { id: 'digitale', number: 5, label: '5. Elettronica Digitale', shortLabel: 'Digitale' },
  { id: 'stadi', number: 6, label: '6. Amplificatori a singolo stadio', shortLabel: 'Singolo Stadio' },
];
