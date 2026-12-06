import { DIGITALE_NODES } from './digitale';
import { DIODI_NODES } from './diodi';
import { FISICA_NODES } from './fisica';
import { MOS_NODES } from './mos';
import { OPAMP_NODES } from './opamp';
import { STADI_NODES } from './stadi';
import type { OralTopicNode } from './types';

export * from './types';
export {
  buildDrillSequence,
  findSwapStep,
  getTimeLimitSec,
  transitionBadge,
} from './engine';

export const ORAL_TOPIC_GRAPH: OralTopicNode[] = [
  ...FISICA_NODES,
  ...DIODI_NODES,
  ...MOS_NODES,
  ...OPAMP_NODES,
  ...DIGITALE_NODES,
  ...STADI_NODES,
];

export const NODE_BY_ID: Record<string, OralTopicNode> = Object.fromEntries(
  ORAL_TOPIC_GRAPH.map((n) => [n.id, n]),
);
