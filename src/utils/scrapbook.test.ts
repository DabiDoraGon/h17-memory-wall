import test from 'node:test';
import assert from 'node:assert/strict';
import { WALL_SECTIONS } from '../data/chapters';
import { MEMORY_COLLECTIONS, MEMORY_ITEMS } from '../data/memories';
import { TAROT_DECK_SPECS, TAROT_PROTOTYPE_DECK } from '../data/tarot';
import { validateGuestbookDraft } from './guestbook';
import {
  ALL_COLLECTIONS_ID,
  filterMemoriesByCollection,
  getCollectionCounts,
  stepWrappedIndex,
} from './memories';
import { isWallSectionId, resolveSectionFromHash, toSectionHash, WALL_SECTION_IDS } from './navigation';
import {
  changeTarotSpreadMode,
  shuffleDeckSlots,
  toggleCardOrientationPreview,
  toggleTarotSelection,
} from './tarot';
import { clampNumber, formatDuration } from './time';
import { isSafeGoogleFormsUrl } from './voices';

test('Memory Wall preserves all 7 Vietnamese sections in the requested vertical flow', () => {
  assert.deepEqual(
    WALL_SECTIONS.map((section) => section.title),
    [
      'Chào 10H17!',
      'Tường ảnh 10H17',
      'Một lá thư gửi các bạn',
      'Một lá bài dành cho bạn',
      'Giai điệu của chúng ta',
      'Điều muốn nói',
      'Lưu lại một lời thương',
    ],
  );
  assert.deepEqual(WALL_SECTION_IDS, [
    'welcome',
    'memories',
    'letter',
    'tarot',
    'playlist',
    'voices',
    'guestbook',
  ]);
});

test('resolveSectionFromHash and toSectionHash resolve valid wall anchors cleanly', () => {
  assert.equal(resolveSectionFromHash(''), null);
  assert.equal(resolveSectionFromHash('#welcome'), 'welcome');
  assert.equal(resolveSectionFromHash('#/memories'), 'memories');
  assert.equal(resolveSectionFromHash('#TAROT'), 'tarot');
  assert.equal(resolveSectionFromHash('#/guestbook?from=nav'), 'guestbook');
  assert.equal(resolveSectionFromHash('#/index'), 'memories');
  assert.equal(resolveSectionFromHash('#unknown'), null);
  assert.equal(isWallSectionId('playlist'), true);
  assert.equal(isWallSectionId('index'), false);
  assert.equal(toSectionHash('letter'), '#letter');
});

test('memory filtering, collection counts, and wrapped lightbox stepping work accurately', () => {
  assert.equal(filterMemoriesByCollection(MEMORY_ITEMS, ALL_COLLECTIONS_ID).length, 9);
  const firstDays = filterMemoriesByCollection(MEMORY_ITEMS, 'first-days');
  assert.equal(firstDays.length, 3);
  assert.ok(firstDays.every((item) => item.collectionId === 'first-days'));

  const counts = getCollectionCounts(MEMORY_ITEMS, MEMORY_COLLECTIONS);
  assert.equal(counts[ALL_COLLECTIONS_ID], 9);
  assert.equal(counts['first-days'], 3);
  assert.equal(counts.activities, 3);
  assert.equal(counts.everyday, 3);

  assert.equal(stepWrappedIndex(0, -1, 3), 2);
  assert.equal(stepWrappedIndex(2, 1, 3), 0);
  assert.equal(stepWrappedIndex(1, 1, 3), 2);
  assert.equal(stepWrappedIndex(0, 1, 0), -1);
});

test('Tarot deck specs preserve 78 cards and 156 interpretations with zero invented entries', () => {
  assert.equal(TAROT_DECK_SPECS.majorArcana + TAROT_DECK_SPECS.minorArcana, 78);
  assert.equal(TAROT_DECK_SPECS.totalCards * 2, 156);
  assert.equal(TAROT_DECK_SPECS.completedInterpretations, 0);
});

test('Tarot selection enforces 1-card and 3-card caps, deselection, truncation, and shuffle integrity', () => {
  let picked = toggleTarotSelection([], 2, 1);
  assert.deepEqual(picked, [{ deckSlotId: 2, orientationPreview: 'upright' }]);

  picked = toggleTarotSelection(picked, 5, 1);
  assert.equal(picked.length, 1);

  picked = toggleTarotSelection(picked, 2, 1);
  assert.equal(picked.length, 0);

  picked = toggleTarotSelection([], 1, 3);
  picked = toggleTarotSelection(picked, 4, 3);
  picked = toggleTarotSelection(picked, 6, 3);
  picked = toggleTarotSelection(picked, 3, 3);
  assert.equal(picked.length, 3);

  const flipped = toggleCardOrientationPreview(picked, 1);
  assert.equal(flipped[1].orientationPreview, 'reversed');
  assert.equal(flipped[0].orientationPreview, 'upright');

  const truncated = changeTarotSpreadMode(flipped, 1);
  assert.equal(truncated.length, 1);
  assert.equal(truncated[0].deckSlotId, 1);

  const shuffled = shuffleDeckSlots(TAROT_PROTOTYPE_DECK, () => 0.25);
  assert.equal(shuffled.length, TAROT_PROTOTYPE_DECK.length);
  const originalIds = TAROT_PROTOTYPE_DECK.map((s) => s.id).sort((a, b) => a - b);
  const shuffledIds = shuffled.map((s) => s.id).sort((a, b) => a - b);
  assert.deepEqual(shuffledIds, originalIds);
});

test('guestbook validation rejects empty or oversized drafts and accepts valid text', () => {
  const empty = validateGuestbookDraft({ senderName: '', message: '   ' });
  assert.equal(empty.isValid, false);
  assert.ok(empty.messageError);

  const longMessage = validateGuestbookDraft({ senderName: '10H17', message: 'a'.repeat(401) });
  assert.equal(longMessage.isValid, false);
  assert.ok(longMessage.messageError);

  const longName = validateGuestbookDraft({ senderName: 'b'.repeat(61), message: 'Xin chào' });
  assert.equal(longName.isValid, false);
  assert.ok(longName.nameError);

  const valid = validateGuestbookDraft({ senderName: 'Bạn cùng lớp', message: 'Chúc 10H17 nhiều niềm vui.' });
  assert.equal(valid.isValid, true);
  assert.equal(valid.nameError, undefined);
  assert.equal(valid.messageError, undefined);
});

test('time helpers format seconds and clamp ranges cleanly', () => {
  assert.equal(formatDuration(0), '0:00');
  assert.equal(formatDuration(-5), '0:00');
  assert.equal(formatDuration(9), '0:09');
  assert.equal(formatDuration(65), '1:05');
  assert.equal(formatDuration(Number.NaN), '0:00');

  assert.equal(clampNumber(1.4, 0, 1), 1);
  assert.equal(clampNumber(-0.2, 0, 1), 0);
  assert.equal(clampNumber(0.5, 0, 1), 0.5);
});

test('isSafeGoogleFormsUrl accepts only HTTPS Google Forms URLs', () => {
  assert.equal(isSafeGoogleFormsUrl(''), false);
  assert.equal(isSafeGoogleFormsUrl('javascript:alert(1)'), false);
  assert.equal(isSafeGoogleFormsUrl('http://docs.google.com/forms/d/e/123/viewform'), false);
  assert.equal(isSafeGoogleFormsUrl('https://example.com/forms/abc'), false);
  assert.equal(isSafeGoogleFormsUrl('https://docs.google.com/forms/d/e/123/viewform?embedded=true'), true);
  assert.equal(isSafeGoogleFormsUrl('https://forms.gle/abc123'), true);
});
