import type { Scenario } from '../types';
import { SARAH_PROFILE, SARAH_ORDER, SARAH_TRACKING, SARAH_META } from './scenarios';
import { JDOE_PROFILE, JDOE_ORDER, JDOE_TRACKING, JDOE_META } from './scenarios';
import { MARCUS_PROFILE, MARCUS_ORDER, MARCUS_TRACKING, MARCUS_META } from './scenarios';
import { ELENA_PROFILE, ELENA_ORDER, ELENA_TRACKING, ELENA_META } from './scenarios';
import { PRIYA_PROFILE, PRIYA_ORDER, PRIYA_TRACKING, PRIYA_META } from './scenarios';
import { SARAH_SCRIPT } from './scripts/sarah-script';
import { JDOE_SCRIPT } from './scripts/jdoe-script';
import { MARCUS_SCRIPT } from './scripts/marcus-script';
import { ELENA_SCRIPT } from './scripts/elena-script';
import { PRIYA_SCRIPT } from './scripts/priya-script';

export const SCENARIOS: Record<string, Scenario> = {
  sarah: { profile: SARAH_PROFILE, order: SARAH_ORDER, tracking: SARAH_TRACKING, meta: SARAH_META, script: SARAH_SCRIPT },
  jdoe: { profile: JDOE_PROFILE, order: JDOE_ORDER, tracking: JDOE_TRACKING, meta: JDOE_META, script: JDOE_SCRIPT },
  marcus: { profile: MARCUS_PROFILE, order: MARCUS_ORDER, tracking: MARCUS_TRACKING, meta: MARCUS_META, script: MARCUS_SCRIPT },
  elena: { profile: ELENA_PROFILE, order: ELENA_ORDER, tracking: ELENA_TRACKING, meta: ELENA_META, script: ELENA_SCRIPT },
  priya: { profile: PRIYA_PROFILE, order: PRIYA_ORDER, tracking: PRIYA_TRACKING, meta: PRIYA_META, script: PRIYA_SCRIPT },
};

export type ScenarioId = keyof typeof SCENARIOS;

export { PATHS } from './paths';
export * from './keywords';
