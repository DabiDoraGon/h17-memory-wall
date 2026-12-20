import type {
  TarotCard,
  TarotOrientation,
  TarotSelectedCard,
  TarotSpreadMode,
} from '../types/scrapbook';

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
  const orientation: TarotOrientation = randomFn() < 0.5 ? 'upright' : 'reversed';
  return [...current, { cardId, orientation }];
}

export function drawTarotCards(
  deck: readonly TarotCard[],
  count: TarotSpreadMode,
  randomFn: () => number = Math.random,
): TarotSelectedCard[] {
  return deck.slice(0, count).reduce<TarotSelectedCard[]>(
    (selected, card) => toggleTarotSelection(selected, card.id, count, randomFn),
    [],
  );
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
    const j = Math.floor(randomFn() * (i + 1));
    const temp = copy[i];
    copy[i] = copy[j];
    copy[j] = temp;
  }
  return copy;
}
