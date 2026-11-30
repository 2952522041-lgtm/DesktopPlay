import type { BuiltinPetId } from './types';

export const QUICK_SWITCH_PAIRS = {
  'gpt-gemini': ['gpt', 'gemini'],
  'deepseek-gpt': ['deepseek', 'gpt'],
  'deepseek-gemini': ['deepseek', 'gemini'],
} as const satisfies Record<string, readonly [BuiltinPetId, BuiltinPetId]>;

export type QuickSwitchPair = keyof typeof QUICK_SWITCH_PAIRS;
export const PET_LABELS: Record<BuiltinPetId, string> = { deepseek: 'DeepSeek', gpt: 'GPT', gemini: 'Gemini' };

export function isQuickSwitchPair(value: unknown): value is QuickSwitchPair {
  return typeof value === 'string' && Object.hasOwn(QUICK_SWITCH_PAIRS, value);
}

export function quickSwitchTarget(pair: QuickSwitchPair, current: BuiltinPetId): BuiltinPetId | null {
  const [first, second] = QUICK_SWITCH_PAIRS[pair];
  if (current === first) return second;
  if (current === second) return first;
  return null;
}
