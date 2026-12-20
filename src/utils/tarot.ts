import type {
  TarotCard,
  TarotOrientation,
  TarotSelectedCard,
  TarotSpreadMode,
} from '../types/scrapbook';

function getRandomValue(randomFn: () => number): number {
  const value = randomFn();
  if (!Number.isFinite(value) || value < 0 || value >= 1) {
    throw new RangeError('randomFn must return a finite number in the range [0, 1).');
  }
  return value;
}

function getRandomIndex(length: number, randomFn: () => number): number {
  return Math.floor(getRandomValue(randomFn) * length);
}

export function toggleTarotSelection(
  current: readonly TarotSelectedCard[],
  cardId: string,
  spreadMode: TarotSpreadMode,
  randomFn: () => number = Math.random,
): TarotSelectedCard[] {
  const existingIndex = current.findIndex((item) => item.cardId === cardId);
  if (existingIndex !== -1) {
    return current.filter((item) => item.cardId !== cardId);
  }
  if (current.length >= spreadMode) {
    return [...current];
  }
  const orientation: TarotOrientation = getRandomValue(randomFn) < 0.5 ? 'upright' : 'reversed';
  return [...current, { cardId, orientation }];
}

export function drawTarotCards(
  deck: readonly TarotCard[],
  count: TarotSpreadMode,
  randomFn: () => number = Math.random,
): TarotSelectedCard[] {
  const uniqueDeck = [...new Map(deck.map((card) => [card.id, card])).values()];
  const drawCount = Math.min(count, uniqueDeck.length);

  for (let index = 0; index < drawCount; index += 1) {
    const swapIndex = index + getRandomIndex(uniqueDeck.length - index, randomFn);
    [uniqueDeck[index], uniqueDeck[swapIndex]] = [uniqueDeck[swapIndex], uniqueDeck[index]];
  }

  return uniqueDeck.slice(0, drawCount).map((card) => ({
    cardId: card.id,
    orientation: getRandomValue(randomFn) < 0.5 ? 'upright' : 'reversed',
  }));
}

export function getTarotOrientationLabel(orientation: TarotOrientation): 'UPRIGHT' | 'REVERSED' {
  return orientation === 'upright' ? 'UPRIGHT' : 'REVERSED';
}

export function changeTarotSpreadMode(
  current: readonly TarotSelectedCard[],
  nextMode: TarotSpreadMode,
): TarotSelectedCard[] {
  return current.slice(0, nextMode);
}

export function shuffleDeckSlots(
  slots: readonly TarotCard[],
  randomFn: () => number = Math.random,
): TarotCard[] {
  const copy = [...slots];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = getRandomIndex(i + 1, randomFn);
    const temp = copy[i];
    copy[i] = copy[j];
    copy[j] = temp;
  }
  return copy;
}
