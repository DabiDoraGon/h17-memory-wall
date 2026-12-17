import type {
  TarotDeckSlot,
  TarotOrientationPreview,
  TarotSelectedCard,
  TarotSpreadMode,
} from '../types/scrapbook';

export function toggleTarotSelection(
  current: readonly TarotSelectedCard[],
  deckSlotId: number,
  spreadMode: TarotSpreadMode,
): TarotSelectedCard[] {
  const existingIndex = current.findIndex((item) => item.deckSlotId === deckSlotId);
  if (existingIndex !== -1) {
    return current.filter((item) => item.deckSlotId !== deckSlotId);
  }
  if (current.length >= spreadMode) {
    return [...current];
  }
  return [...current, { deckSlotId, orientationPreview: 'upright' }];
}

export function changeTarotSpreadMode(
  current: readonly TarotSelectedCard[],
  nextMode: TarotSpreadMode,
): TarotSelectedCard[] {
  return current.slice(0, nextMode);
}

export function toggleCardOrientationPreview(
  current: readonly TarotSelectedCard[],
  slotIndex: number,
): TarotSelectedCard[] {
  return current.map((card, index) => {
    if (index !== slotIndex) {
      return card;
    }
    const nextOrientation: TarotOrientationPreview =
      card.orientationPreview === 'upright' ? 'reversed' : 'upright';
    return { ...card, orientationPreview: nextOrientation };
  });
}

export function shuffleDeckSlots(
  slots: readonly TarotDeckSlot[],
  randomFn: () => number = Math.random,
): TarotDeckSlot[] {
  const copy = [...slots];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(randomFn() * (i + 1));
    const temp = copy[i];
    copy[i] = copy[j];
    copy[j] = temp;
  }
  return copy;
}
