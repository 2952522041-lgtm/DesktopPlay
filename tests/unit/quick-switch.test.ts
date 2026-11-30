import { expect, it } from 'vitest';
import { quickSwitchTarget } from '../../src/shared/quick-switch';

it.each([
  ['gpt-gemini', 'gpt', 'gemini', 'deepseek'],
  ['deepseek-gpt', 'deepseek', 'gpt', 'gemini'],
  ['deepseek-gemini', 'deepseek', 'gemini', 'gpt'],
] as const)('switches between both members of %s', (pair, first, second, outside) => {
  expect(quickSwitchTarget(pair, first)).toBe(second);
  expect(quickSwitchTarget(pair, second)).toBe(first);
  expect(quickSwitchTarget(pair, outside)).toBeNull();
});
