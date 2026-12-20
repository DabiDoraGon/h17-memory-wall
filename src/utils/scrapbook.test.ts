import test from 'node:test';
import assert from 'node:assert/strict';
import { createElement, Fragment } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { WALL_SECTIONS } from '../data/chapters';
import { MEMORY_COLLECTIONS, MEMORY_ITEMS } from '../data/memories';
import {
  MAJOR_ARCANA_VISUAL_STYLES,
  TAROT_VISUAL_EFFECTS,
} from '../data/majorArcanaVisualEffects';
import { getSecretArcanaDesign, SECRET_ARCANA_DESIGNS } from '../data/secretArcana';
import { SECRET_ARCANA_READINGS } from '../data/secretArcanaReadings';
import { TAROT_CARDS, TAROT_DECK_SPECS } from '../data/tarot';
import { MajorArcanaArtwork } from '../components/MajorArcanaArtwork';
import { SecretArcanaCard } from '../components/SecretArcanaCard';
import { SecretRevealOverlay } from '../components/SecretRevealOverlay';
import { SECRET_KNOWLEDGE_STAR_PATH } from '../components/SecretArcanaArtwork';
import {
  getMinorArcanaRankLabel,
  MINOR_ARCANA_ARTWORK_IDS,
  MINOR_ARCANA_RANK_LABELS,
} from '../components/MinorArcanaArtwork';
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
  drawTarotCards,
  getTarotOrientationLabel,
  shuffleDeckSlots,
  toggleTarotSelection,
} from './tarot';
import { clampNumber, formatDuration } from './time';
import { isSafeGoogleFormsUrl } from './voices';
import { drawSecretArcana } from './secretArcana';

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

test('Tarot deck has 78 unique cards, 22 Major, 56 Minor, and 156 complete interpretations', () => {
  assert.equal(TAROT_CARDS.length, 78);
  assert.equal(new Set(TAROT_CARDS.map((card) => card.id)).size, 78);
  assert.equal(TAROT_DECK_SPECS.majorArcana + TAROT_DECK_SPECS.minorArcana, 78);
  assert.equal(TAROT_DECK_SPECS.majorArcana, 22);
  assert.equal(TAROT_DECK_SPECS.minorArcana, 56);
  assert.equal(TAROT_DECK_SPECS.totalInterpretations, 156);
  assert.equal(TAROT_DECK_SPECS.completedInterpretations, 156);

  const suitCounts = new Map<string, number>();
  for (const card of TAROT_CARDS.filter((item) => item.arcana === 'minor')) {
    suitCounts.set(card.group, (suitCounts.get(card.group) ?? 0) + 1);
  }
  assert.deepEqual([...suitCounts.values()], [14, 14, 14, 14]);
  for (const card of TAROT_CARDS) {
    assert.equal(card.upright.complete, true);
    assert.equal(card.reversed.complete, true);
    assert.equal(card.upright.nameEn, card.nameEn);
    assert.equal(card.reversed.nameEn, card.nameEn);
    assert.notEqual(card.upright.meaning, card.reversed.meaning);
    assert.notEqual(card.upright.teacherMessage, card.reversed.teacherMessage);
    assert.ok(card.upright.meaning.length > 0);
    assert.ok(card.reversed.meaning.length > 0);
    assert.ok(card.upright.teacherMessage.length > 0);
    assert.ok(card.reversed.teacherMessage.length > 0);
    assert.ok(!card.upright.meaning.includes('chờ chủ dự án'));
    assert.ok(!card.reversed.meaning.includes('chờ chủ dự án'));
    assert.ok(card.nameEn.length > 0);
    assert.ok(card.nameVi.length > 0);
  }
  const allMessages = TAROT_CARDS.flatMap((card) => [
    card.upright.teacherMessage,
    card.reversed.teacherMessage,
  ]);
  assert.equal(new Set(allMessages).size, 156);
  const allMeanings = TAROT_CARDS.flatMap((card) => [
    card.upright.meaning,
    card.reversed.meaning,
  ]);
  assert.equal(new Set(allMeanings).size, 156);
});

test('Minor Arcana artwork covers all 56 unique cards and 14 ranks per suit', () => {
  const minorCards = TAROT_CARDS.filter((card) => card.arcana === 'minor');
  const expectedArtworkIds = minorCards.map((card) => card.id).sort();

  assert.equal(MINOR_ARCANA_ARTWORK_IDS.length, 56);
  assert.equal(new Set(MINOR_ARCANA_ARTWORK_IDS).size, 56);
  assert.deepEqual(MINOR_ARCANA_ARTWORK_IDS, expectedArtworkIds);
  assert.equal(MINOR_ARCANA_RANK_LABELS.length, 14);

  for (let suitIndex = 0; suitIndex < 4; suitIndex += 1) {
    const suitCards = minorCards.filter((card) => card.id.startsWith(`minor-${suitIndex}-`));
    assert.equal(suitCards.length, 14);
    assert.deepEqual(
      suitCards.map((card) => card.id),
      Array.from({ length: 14 }, (_, rankIndex) => `minor-${suitIndex}-${rankIndex}`),
    );
    for (const card of suitCards) {
      const rankIndex = Number(card.id.slice(card.id.lastIndexOf('-') + 1));
      assert.equal(getMinorArcanaRankLabel(card.id), MINOR_ARCANA_RANK_LABELS[rankIndex]);
    }
  }
});

test('Major Arcana effect styles cover only the 22 Major cards with valid effects', () => {
  const majorCards = TAROT_CARDS.filter((card) => card.arcana === 'major');
  const configuredIds = Object.keys(MAJOR_ARCANA_VISUAL_STYLES).sort();

  assert.equal(configuredIds.length, 22);
  assert.deepEqual(configuredIds, majorCards.map((card) => card.id).sort());

  for (const card of majorCards) {
    const style = MAJOR_ARCANA_VISUAL_STYLES[card.id];
    const effects = [style.primaryEffect, ...style.secondaryEffects];

    assert.ok(effects.length >= 1 && effects.length <= 3);
    assert.equal(new Set(effects).size, effects.length);
    assert.ok(effects.every((effect) => TAROT_VISUAL_EFFECTS.includes(effect)));
    assert.ok(['subtle', 'medium', 'strong'].includes(style.intensity));
  }

  assert.equal(MAJOR_ARCANA_VISUAL_STYLES['major-17'].primaryEffect, 'silver-foil');
  assert.deepEqual(MAJOR_ARCANA_VISUAL_STYLES['major-17'].secondaryEffects, ['glitter', 'stardust']);
  assert.equal(MAJOR_ARCANA_VISUAL_STYLES['major-19'].primaryEffect, 'gold-foil');
  assert.equal(MAJOR_ARCANA_VISUAL_STYLES['major-18'].primaryEffect, 'holographic');
  assert.equal(MAJOR_ARCANA_VISUAL_STYLES['minor-0-0'], undefined);
});

test('Major Arcana SVG definitions remain unique when multiple cards render together', () => {
  const markup = renderToStaticMarkup(
    createElement(
      Fragment,
      null,
      ...[17, 19, 18].map((index) =>
        createElement(MajorArcanaArtwork, {
          key: index,
          cardId: `major-${index}`,
          cardName: TAROT_CARDS[index].nameEn,
          reversed: index === 18,
        }),
      ),
    ),
  );
  const ids = Array.from(markup.matchAll(/\sid="([^"]+)"/g), (match) => match[1]);

  assert.equal(ids.length, 6);
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(ids.every((id) => markup.includes(`url(#${id})`)));
});

test('Secret Arcana designs stay outside the standard deck and share one readable frame', () => {
  const markup = renderToStaticMarkup(
    createElement(
      Fragment,
      null,
      createElement(SecretArcanaCard, { key: 'teacher', cardId: 'teacher', orientation: 'upright' }),
      createElement(SecretArcanaCard, { key: 'student', cardId: 'student', orientation: 'reversed' }),
      createElement(SecretArcanaCard, { key: 'memories', cardId: 'memories', orientation: 'upright' }),
      createElement(SecretArcanaCard, { key: 'parents', cardId: 'parents', orientation: 'upright' }),
      createElement(SecretArcanaCard, { key: 'lesson', cardId: 'lesson', orientation: 'upright' }),
      createElement(SecretArcanaCard, { key: 'growth', cardId: 'growth', orientation: 'upright' }),
      createElement(SecretArcanaCard, { key: 'bias', cardId: 'bias', orientation: 'upright' }),
    ),
  );
  const ids = Array.from(markup.matchAll(/\sid="([^"]+)"/g), (match) => match[1]);

  assert.deepEqual(Object.keys(SECRET_ARCANA_DESIGNS).sort(), ['bias', 'growth', 'lesson', 'memories', 'parents', 'student', 'teacher']);
  assert.equal(getSecretArcanaDesign('teacher').title, 'THE TEACHER');
  assert.equal(getSecretArcanaDesign('student').title, 'THE STUDENT');
  assert.equal(getSecretArcanaDesign('memories').title, 'THE MEMORIES');
  assert.equal(getSecretArcanaDesign('memories').subtitle, 'THE MOMENTS WE KEEP');
  assert.equal(getSecretArcanaDesign('memories').message, 'Every moment becomes a memory.');
  assert.equal(getSecretArcanaDesign('parents').title, 'THE PARENTS');
  assert.equal(getSecretArcanaDesign('parents').subtitle, 'THE FIRST HOME');
  assert.equal(getSecretArcanaDesign('parents').message, 'A HOME THAT NEVER FORGETS YOU.');
  assert.equal(getSecretArcanaDesign('lesson').title, 'THE LESSON');
  assert.equal(getSecretArcanaDesign('lesson').subtitle, 'WHAT LIFE TEACHES');
  assert.equal(getSecretArcanaDesign('lesson').message, 'EVERY EXPERIENCE TEACHES US SOMETHING.');
  assert.equal(getSecretArcanaDesign('lesson').revealProbability, 0.001);
  assert.equal(getSecretArcanaDesign('growth').title, 'THE GROWTH');
  assert.equal(getSecretArcanaDesign('growth').subtitle, 'BECOMING YOURSELF');
  assert.equal(getSecretArcanaDesign('growth').message, 'GROW AT YOUR OWN PACE.');
  assert.equal(getSecretArcanaDesign('growth').revealProbability, 0.001);
  assert.equal(getSecretArcanaDesign('bias').title, 'THE BIAS');
  assert.equal(getSecretArcanaDesign('bias').subtitle, 'A LITTLE EXCEPTION.');
  assert.equal(getSecretArcanaDesign('bias').message, 'I LOVE H17');
  assert.equal(getSecretArcanaDesign('bias').revealProbability, 0.00001);
  assert.deepEqual(
    Object.fromEntries(
      Object.entries(SECRET_ARCANA_DESIGNS).map(([id, design]) => [id, design.revealProbability]),
    ),
    {
      teacher: 0.01,
      student: 0.01,
      memories: 0.001,
      parents: 0.001,
      lesson: 0.001,
      growth: 0.001,
      bias: 0.00001,
    },
  );
  assert.equal(
    Number(
      Object.values(SECRET_ARCANA_DESIGNS)
        .reduce((total, design) => total + design.revealProbability, 0)
        .toFixed(5),
    ),
    0.02401,
  );
  assert.ok(Object.values(SECRET_ARCANA_READINGS).every(
    (reading) => reading.meaning.length > 0 && reading.teacherMessage.length > 0,
  ));
  assert.ok(TAROT_CARDS.every((card) => !card.id.startsWith('secret-')));
  assert.equal(markup.match(/class="secret-arcana-card/g)?.length, 7);
  assert.equal(markup.match(/class="secret-arcana-frame"/g)?.length, 7);
  assert.ok(markup.includes('THE GUIDING LIGHT'));
  assert.ok(markup.includes('THE ENDLESS JOURNEY'));
  assert.ok(markup.includes('THE MEMORIES'));
  assert.ok(markup.includes('THE MOMENTS WE KEEP'));
  assert.ok(markup.includes('>UPRIGHT</span>'));
  assert.ok(markup.includes('>REVERSED</span>'));
  assert.equal(markup.match(/transform="rotate\(180 110 150\)"/g)?.length, 1);
  assert.ok(markup.includes('class="secret-book-star"'));
  assert.ok(markup.includes('class="secret-student-page-star"'));
  assert.equal(markup.split(SECRET_KNOWLEDGE_STAR_PATH).length - 1, 3);
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(ids.every((id) => markup.includes(`url(#${id})`)));
});

test('THE MEMORIES reveal stays secret from the standard deck and supports both orientations', () => {
  const uprightMarkup = renderToStaticMarkup(
    createElement(SecretRevealOverlay, {
      open: true,
      orientation: 'upright',
      onClose: () => undefined,
    }),
  );
  const reversedMarkup = renderToStaticMarkup(
    createElement(SecretRevealOverlay, {
      open: true,
      orientation: 'reversed',
      onClose: () => undefined,
    }),
  );

  assert.ok(uprightMarkup.includes('role="dialog"'));
  assert.ok(uprightMarkup.includes('THE MEMORIES'));
  assert.ok(reversedMarkup.includes('>REVERSED</span>'));
  assert.equal(reversedMarkup.match(/transform="rotate\(180 110 150\)"/g)?.length, 1);
  assert.ok(uprightMarkup.includes('SECRET ARCANA'));
  assert.ok(TAROT_CARDS.every((card) => card.id !== 'secret-memories'));
});

test('THE PARENTS uses the shared Secret Reveal and stays outside the standard deck', () => {
  const markup = renderToStaticMarkup(
    createElement(
      Fragment,
      null,
      createElement(SecretArcanaCard, { cardId: 'parents', orientation: 'upright' }),
      createElement(SecretArcanaCard, { cardId: 'parents', orientation: 'reversed' }),
      createElement(SecretRevealOverlay, {
        open: true,
        cardId: 'parents',
        orientation: 'reversed',
        onClose: () => undefined,
      }),
    ),
  );

  assert.ok(markup.includes('THE PARENTS'));
  assert.ok(markup.includes('THE FIRST HOME'));
  assert.ok(markup.includes('A HOME THAT NEVER FORGETS YOU.'));
  assert.ok(markup.includes('Gia đình, tình yêu vô điều kiện'));
  assert.ok(markup.includes('>REVERSED</span>'));
  assert.equal(markup.match(/transform="rotate\(180 110 150\)"/g)?.length, 2);
  assert.equal(markup.match(/role="dialog"/g)?.length, 1);
  assert.ok(TAROT_CARDS.every((card) => card.id !== 'secret-parents'));
});

test('THE LESSON uses the shared Secret Reveal with water ripples and stays outside the deck', () => {
  const markup = renderToStaticMarkup(
    createElement(
      Fragment,
      null,
      createElement(SecretArcanaCard, { cardId: 'lesson', orientation: 'upright' }),
      createElement(SecretArcanaCard, { cardId: 'lesson', orientation: 'reversed' }),
      createElement(SecretRevealOverlay, {
        open: true,
        cardId: 'lesson',
        orientation: 'reversed',
        onClose: () => undefined,
      }),
    ),
  );

  assert.ok(markup.includes('THE LESSON'));
  assert.ok(markup.includes('WHAT LIFE TEACHES'));
  assert.ok(markup.includes('EVERY EXPERIENCE TEACHES US SOMETHING.'));
  assert.ok(markup.includes('Tri thức, trải nghiệm'));
  assert.ok(markup.includes('class="secret-lesson-ripples"'));
  assert.ok(markup.includes('>REVERSED</span>'));
  assert.equal(markup.match(/transform="rotate\(180 110 150\)"/g)?.length, 2);
  assert.ok(TAROT_CARDS.every((card) => card.id !== 'secret-lesson'));
});

test('THE GROWTH uses Seed to Life reveal and stays outside the standard deck', () => {
  const markup = renderToStaticMarkup(
    createElement(
      Fragment,
      null,
      createElement(SecretArcanaCard, { cardId: 'growth', orientation: 'upright' }),
      createElement(SecretArcanaCard, { cardId: 'growth', orientation: 'reversed' }),
      createElement(SecretRevealOverlay, {
        open: true,
        cardId: 'growth',
        orientation: 'reversed',
        onClose: () => undefined,
      }),
    ),
  );

  assert.ok(markup.includes('THE GROWTH'));
  assert.ok(markup.includes('BECOMING YOURSELF'));
  assert.ok(markup.includes('GROW AT YOUR OWN PACE.'));
  assert.ok(markup.includes('Sự trưởng thành, phát triển bản thân'));
  assert.ok(markup.includes('secret-growth-reveal-seed'));
  assert.ok(markup.includes('>REVERSED</span>'));
  assert.equal(markup.match(/transform="rotate\(180 110 150\)"/g)?.length, 2);
  assert.ok(TAROT_CARDS.every((card) => card.id !== 'secret-growth'));
});

test('THE BIAS has only H17 face, Tarot back, Y-axis reveal and no orientation', () => {
  const markup = renderToStaticMarkup(
    createElement(
      Fragment,
      null,
      createElement(SecretArcanaCard, { cardId: 'bias', orientation: 'upright' }),
      createElement(SecretRevealOverlay, {
        open: true,
        cardId: 'bias',
        orientation: 'upright',
        onClose: () => undefined,
      }),
    ),
  );

  assert.ok(markup.includes('H17'));
  assert.ok(markup.includes('I LOVE H17'));
  assert.ok(markup.includes('class="secret-bias-line">I LOVE</span>'));
  assert.ok(markup.includes('class="secret-bias-emphasis">H17</strong>'));
  assert.ok(markup.includes('THE BIAS'));
  assert.equal(getSecretArcanaDesign('bias').subtitle, 'A LITTLE EXCEPTION.');
  assert.ok(markup.includes('secret-bias-reveal-flip'));
  assert.ok(markup.includes('secret-bias-reveal-back-fallback'));
  assert.ok(!markup.includes('UPRIGHT'));
  assert.ok(!markup.includes('REVERSED'));
  assert.ok(TAROT_CARDS.every((card) => card.id !== 'secret-bias'));
});

test('Tarot supports 1-, 2-, and 3-card draws without physical duplicates', () => {
  let picked = toggleTarotSelection([], 'major-0', 1, () => 0.1);
  assert.deepEqual(picked, [{ cardId: 'major-0', orientation: 'upright' }]);
  assert.equal(toggleTarotSelection(picked, 'major-1', 1).length, 1);
  picked = toggleTarotSelection(picked, 'major-0', 1);
  assert.equal(picked.length, 0);

  const orientations = [0.1, 0.9, 0.4];
  const randomOrientation = () => orientations.shift() ?? 0;
  picked = toggleTarotSelection([], 'major-0', 2, randomOrientation);
  picked = toggleTarotSelection(picked, 'minor-0-0', 2, randomOrientation);
  assert.deepEqual(picked.map((card) => card.orientation), ['upright', 'reversed']);
  assert.equal(new Set(picked.map((card) => card.cardId)).size, 2);

  picked = toggleTarotSelection(picked, 'major-1', 3, randomOrientation);
  picked = toggleTarotSelection(picked, 'major-2', 3, randomOrientation);
  assert.equal(picked.length, 3);
  assert.equal(new Set(picked.map((card) => card.cardId)).size, 3);
  assert.equal(changeTarotSpreadMode(picked, 2).length, 2);

  const shuffled = shuffleDeckSlots(TAROT_CARDS, () => 0.25);
  assert.equal(shuffled.length, 78);
  assert.notDeepEqual(
    shuffled.map((card) => card.id),
    TAROT_CARDS.map((card) => card.id),
  );
  assert.deepEqual(
    shuffled.map((card) => card.id).sort(),
    TAROT_CARDS.map((card) => card.id).sort(),
  );
});

test('Tarot draws choose each orientation independently at the 50% boundary', () => {
  assert.equal(getTarotOrientationLabel('upright'), 'UPRIGHT');
  assert.equal(getTarotOrientationLabel('reversed'), 'REVERSED');

  assert.deepEqual(
    drawTarotCards(TAROT_CARDS, 1, () => 0.499),
    [{ cardId: TAROT_CARDS[38].id, orientation: 'upright' }],
  );
  assert.deepEqual(
    drawTarotCards(TAROT_CARDS, 1, () => 0.5),
    [{ cardId: TAROT_CARDS[39].id, orientation: 'reversed' }],
  );

  const twoCardValues = [0, 0, 0.2, 0.8];
  const twoCardDraw = drawTarotCards(TAROT_CARDS, 2, () => twoCardValues.shift() ?? 0);
  assert.deepEqual(twoCardDraw.map((card) => card.orientation), ['upright', 'reversed']);
  assert.deepEqual(twoCardDraw.map((card) => card.cardId), ['major-0', 'major-1']);

  const threeCardValues = [0, 0, 0, 0.8, 0.1, 0.9];
  const threeCardDraw = drawTarotCards(TAROT_CARDS, 3, () => threeCardValues.shift() ?? 0);
  assert.deepEqual(threeCardDraw.map((card) => card.orientation), ['reversed', 'upright', 'reversed']);
  assert.equal(new Set(threeCardDraw.map((card) => card.cardId)).size, 3);
  assert.deepEqual(threeCardDraw.map((card) => card.cardId), ['major-0', 'major-1', 'major-2']);
});

test('Tarot drawing samples from the full deck without mutating it', () => {
  const originalOrder = TAROT_CARDS.map((card) => card.id);
  const values = [0.99, 0.5];
  const draw = drawTarotCards(TAROT_CARDS, 1, () => values.shift() ?? 0);

  assert.equal(draw[0]?.cardId, TAROT_CARDS[77].id);
  assert.deepEqual(TAROT_CARDS.map((card) => card.id), originalOrder);
  assert.equal(new Set(draw.map((card) => card.cardId)).size, draw.length);
});

test('Secret Arcana probability intervals use one independent random sample with exact boundaries', () => {
  const cases: Array<[number, string | null]> = [
    [0, 'teacher'],
    [0.009999, 'teacher'],
    [0.01, 'student'],
    [0.02, 'memories'],
    [0.021, 'parents'],
    [0.022, 'lesson'],
    [0.023, 'growth'],
    [0.024, 'bias'],
    [0.02401, null],
    [0.999999, null],
  ];

  for (const [value, expected] of cases) {
    let calls = 0;
    assert.equal(drawSecretArcana(() => {
      calls += 1;
      return value;
    }), expected, `value ${value}`);
    assert.equal(calls, 1, `value ${value} should use one sample`);
  }
});

test('Tarot orientation distribution stays balanced over many deterministic draws', () => {
  let seed = 0x5eed;
  const randomFn = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 0x100000000;
  };
  let uprightCount = 0;
  const drawCount = 2000;

  for (let index = 0; index < drawCount; index += 1) {
    if (drawTarotCards(TAROT_CARDS, 1, randomFn)[0]?.orientation === 'upright') {
      uprightCount += 1;
    }
  }

  assert.ok(uprightCount > 900 && uprightCount < 1100, `${uprightCount} of ${drawCount} were upright`);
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
