import type { TarotDeckSlot } from '../types/scrapbook';

export const TAROT_DECK_SPECS = {
  totalCards: 78,
  majorArcana: 22,
  minorArcana: 56,
  totalInterpretations: 156,
  completedInterpretations: 0,
} as const;

export const TAROT_STRUCTURE_GROUPS = [
  {
    name: 'Ẩn Chính',
    sub: 'Major Arcana',
    countLabel: '22 lá',
  },
  {
    name: 'Ẩn Phụ',
    sub: 'Minor Arcana',
    countLabel: '56 lá',
  },
] as const;

/**
 * 6 vị trí bài úp vừa vặn trên màn hình điện thoại (3 cột x 2 hàng).
 */
export const TAROT_PROTOTYPE_DECK: TarotDeckSlot[] = Array.from({ length: 6 }, (_, index) => ({
  id: index + 1,
  label: `Lá bài úp số ${index + 1}`,
}));
