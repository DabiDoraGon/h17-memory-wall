import { SECRET_ARCANA_DESIGNS } from '../data/secretArcana';
import type { SecretArcanaId } from '../types/secretArcana';

const SECRET_ARCANA_THRESHOLDS: readonly {
  id: SecretArcanaId;
  upperBound: number;
}[] = [
  { id: 'teacher', upperBound: 0.01 },
  { id: 'student', upperBound: 0.02 },
  { id: 'memories', upperBound: 0.021 },
  { id: 'parents', upperBound: 0.022 },
  { id: 'lesson', upperBound: 0.023 },
  { id: 'growth', upperBound: 0.024 },
  { id: 'bias', upperBound: 0.02401 },
];

export function drawSecretArcana(
  randomFn: () => number = Math.random,
): SecretArcanaId | null {
  const value = randomFn();
  if (!Number.isFinite(value) || value < 0 || value >= 1) {
    throw new RangeError('randomFn must return a finite number in the range [0, 1).');
  }

  return SECRET_ARCANA_THRESHOLDS.find(({ upperBound }) => value < upperBound)?.id ?? null;
}

export function getSecretArcanaProbability(id: SecretArcanaId): number {
  return SECRET_ARCANA_DESIGNS[id].revealProbability;
}
