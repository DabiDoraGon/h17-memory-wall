import { useCallback, useEffect, useRef, useState } from 'react';
import { RotateCcw, Shuffle, Sparkles } from 'lucide-react';
import { SCRAPBOOK_ARTWORK } from '../assets/artwork';
import { WALL_SECTION_MAP } from '../data/chapters';
import { getMajorArcanaVisualStyle } from '../data/majorArcanaVisualEffects';
import { MAJOR_ARCANA_NUMERALS, MajorArcanaArtwork } from './MajorArcanaArtwork';
import { getMinorArcanaRankLabel, MinorArcanaArtwork } from './MinorArcanaArtwork';
import {
  TAROT_CARDS,
  TAROT_DECK_SPECS,
  TAROT_STRUCTURE_GROUPS,
} from '../data/tarot';
import type { TarotCard, TarotSelectedCard, TarotSpreadMode } from '../types/scrapbook';
import { drawTarotCards, getTarotOrientationLabel, shuffleDeckSlots } from '../utils/tarot';
import { WashiTape } from './ScrapbookOrnaments';
import { WallSectionHeader } from './WallSectionHeader';
import { SecretRevealOverlay } from './SecretRevealOverlay';
import type { SecretArcanaId, SecretArcanaOrientation } from '../types/secretArcana';

const CARD_BY_ID = new Map(TAROT_CARDS.map((card) => [card.id, card]));
const SPREAD_MODES: readonly TarotSpreadMode[] = [1, 2, 3];
const VISIBLE_STACK_CARDS = 5;
const SECRET_MEMORIES_CARD_ID = 'secret-memories';
const SECRET_PARENTS_CARD_ID = 'secret-parents';
const SECRET_LESSON_CARD_ID = 'secret-lesson';
const SECRET_GROWTH_CARD_ID = 'secret-growth';
const SECRET_BIAS_CARD_ID = 'secret-bias';

function TheStarIllustration({ reversed }: { reversed: boolean }) {
  return (
    <svg
      viewBox="0 0 220 300"
      className="absolute inset-0 h-full w-full"
      role="img"
      aria-label="Minh họa ngôi sao lớn, bảy ngôi sao nhỏ và dòng nước"
    >
      <defs>
        <linearGradient id="star-sky" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#d9e8ff" />
          <stop offset="52%" stopColor="#e9ddff" />
          <stop offset="100%" stopColor="#fce4e8" />
        </linearGradient>
        <linearGradient id="star-water" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#9edbd9" stopOpacity=".88" />
          <stop offset="100%" stopColor="#b9c9ed" stopOpacity=".68" />
        </linearGradient>
        <filter id="star-watercolor">
          <feTurbulence baseFrequency=".035" numOctaves="2" seed="12" type="fractalNoise" />
          <feDisplacementMap in="SourceGraphic" scale="2.5" />
        </filter>
      </defs>
      <rect width="220" height="300" fill="url(#star-sky)" />
      <path d="M0 148C39 132 67 151 105 141s75-10 115 4v155H0Z" fill="#c5d6e8" opacity=".5" />
      <g transform={reversed ? 'rotate(180 110 150)' : undefined}>
        <g fill="#fffdf3" opacity=".82">
          <circle cx="33" cy="48" r="2" />
          <circle cx="173" cy="56" r="2.5" />
          <circle cx="47" cy="103" r="1.8" />
          <circle cx="183" cy="120" r="1.8" />
          <circle cx="82" cy="36" r="1.6" />
          <circle cx="145" cy="96" r="1.8" />
        </g>
        <g fill="#fff8d8" stroke="#fffdf5" strokeWidth="1.5" filter="url(#star-watercolor)">
          <path d="m110 25 8 20 21 2-16 13 5 21-18-12-18 12 5-21-16-13 21-2z" />
          <path d="m53 72 3 8 9 1-7 5 2 9-7-5-7 5 2-9-7-5 9-1z" />
          <path d="m164 81 3 8 9 1-7 5 2 9-7-5-7 5 2-9-7-5 9-1z" />
          <path d="m76 111 2.5 6 7 .7-5.3 4 1.7 6.7-5.9-3.8-5.9 3.8 1.7-6.7-5.3-4 7-.7z" />
          <path d="m145 120 2.5 6 7 .7-5.3 4 1.7 6.7-5.9-3.8-5.9 3.8 1.7-6.7-5.3-4 7-.7z" />
          <path d="m32 130 2 5 6 .5-4.5 3.5 1.5 6-5-3.3-5 3.3 1.5-6-4.5-3.5 6-.5z" />
          <path d="m185 42 2 5 6 .5-4.5 3.5 1.5 6-5-3.3-5 3.3 1.5-6-4.5-3.5 6-.5z" />
        </g>
        <path d="M0 188c34-20 62-14 91-2s63 16 129-5v119H0z" fill="url(#star-water)" />
        <path d="M15 214c28-9 48-7 70 2m25 7c30 7 59 6 92-4M25 249c25-8 43-7 64 1m43 2c18 3 35 1 54-5" fill="none" stroke="#f8fff8" strokeLinecap="round" strokeWidth="3" opacity=".75" />
        <path d="M0 192c23-12 40-15 58-10 10 3 17 10 24 20-5 14-14 24-27 30-19-3-38-11-55-23zm220-10c-21-6-41-5-59 3-10 4-17 11-23 21 8 15 18 23 32 27 18-6 34-15 50-28z" fill="#90aa8d" opacity=".7" />
        <path d="M101 191c-12 8-20 22-21 39l-15 26c-2 4 2 7 6 5l25-18 16 3 20 18c4 3 8 0 6-4l-12-29c2-20-4-34-16-42z" fill="#e9aeb1" opacity=".92" />
        <path d="M100 202c-10 4-18 10-23 19l17 9 11-15m13-11c11 3 18 10 22 20l-17 8-9-15" fill="none" stroke="#fff4e7" strokeLinecap="round" strokeWidth="7" />
        <path d="M88 215c-8 9-14 20-17 32m45-27c9 9 15 20 18 33" fill="none" stroke="#d7eff2" strokeLinecap="round" strokeWidth="4" />
        <path d="M99 181c0-7 5-12 12-12s12 5 12 12v18H99z" fill="#c08b70" />
        <path d="M97 180c2-12 23-14 28 0v5H97z" fill="#8c675d" />
        <path d="M104 186c-2 12-5 22-13 29m24-29c8 5 15 10 20 18" fill="none" stroke="#d5a77e" strokeLinecap="round" strokeWidth="5" />
        <path d="M138 203c6 4 12 8 17 14m-18-8c4 8 8 14 12 19" fill="none" stroke="#9cbbdc" strokeLinecap="round" strokeWidth="2.5" />
      </g>
    </svg>
  );
}

export function TarotView() {
  const [spreadMode, setSpreadMode] = useState<TarotSpreadMode>(1);
  const [deckOrder, setDeckOrder] = useState<TarotCard[]>(() => shuffleDeckSlots(TAROT_CARDS));
  const [selectedCards, setSelectedCards] = useState<TarotSelectedCard[]>([]);
  const [revealedCount, setRevealedCount] = useState(0);
  const [shuffleVersion, setShuffleVersion] = useState(0);
  const [secretReveal, setSecretReveal] = useState<{
    cardId: SecretArcanaId;
    orientation: SecretArcanaOrientation;
  } | null>(null);
  const revealTimersRef = useRef<number[]>([]);

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasReading = selectedCards.length > 0;

  const clearRevealTimers = () => {
    revealTimersRef.current.forEach((timer) => window.clearTimeout(timer));
    revealTimersRef.current = [];
  };

  useEffect(() => () => {
    revealTimersRef.current.forEach((timer) => window.clearTimeout(timer));
  }, []);

  const queueCardReveals = (count: number) => {
    clearRevealTimers();
    setRevealedCount(0);
    if (prefersReducedMotion) {
      setRevealedCount(count);
      return;
    }

    for (let index = 0; index < count; index += 1) {
      const timer = window.setTimeout(() => {
        setRevealedCount(index + 1);
      }, 400 + index * 650);
      revealTimersRef.current.push(timer);
    }
  };

  const handleModeChange = (nextMode: TarotSpreadMode) => {
    setSpreadMode(nextMode);
  };

  const handleShuffle = () => {
    clearRevealTimers();
    setSecretReveal(null);
    setDeckOrder(shuffleDeckSlots(TAROT_CARDS));
    setSelectedCards([]);
    setRevealedCount(0);
    setShuffleVersion((current) => current + 1);
  };

  const handleDraw = () => {
    if (hasReading || deckOrder.length < spreadMode) {
      return;
    }
    const drawnCards = drawTarotCards(deckOrder, spreadMode);
    const memoriesDraw = drawnCards.find(
      (selected) => selected.cardId === SECRET_MEMORIES_CARD_ID,
    );
    if (memoriesDraw) {
      setSecretReveal({ cardId: 'memories', orientation: memoriesDraw.orientation });
    } else {
      const parentsDraw = drawnCards.find(
        (selected) => selected.cardId === SECRET_PARENTS_CARD_ID,
      );
      if (parentsDraw) {
        setSecretReveal({ cardId: 'parents', orientation: parentsDraw.orientation });
      } else {
        const lessonDraw = drawnCards.find(
          (selected) => selected.cardId === SECRET_LESSON_CARD_ID,
        );
        if (lessonDraw) {
          setSecretReveal({ cardId: 'lesson', orientation: lessonDraw.orientation });
        } else {
          const growthDraw = drawnCards.find(
            (selected) => selected.cardId === SECRET_GROWTH_CARD_ID,
          );
          if (growthDraw) {
            setSecretReveal({ cardId: 'growth', orientation: growthDraw.orientation });
          } else {
            const biasDraw = drawnCards.find(
              (selected) => selected.cardId === SECRET_BIAS_CARD_ID,
            );
            if (biasDraw) {
              setSecretReveal({ cardId: 'bias', orientation: 'upright' });
            }
          }
        }
      }
    }
    setSelectedCards(drawnCards);
    setDeckOrder((current) => current.slice(spreadMode));
    queueCardReveals(drawnCards.length);
  };

  const handleRedraw = () => {
    clearRevealTimers();
    setSecretReveal(null);
    const shuffledDeck = shuffleDeckSlots(TAROT_CARDS);
    const drawnCards = drawTarotCards(shuffledDeck, spreadMode);
    const memoriesDraw = drawnCards.find(
      (selected) => selected.cardId === SECRET_MEMORIES_CARD_ID,
    );
    if (memoriesDraw) {
      setSecretReveal({ cardId: 'memories', orientation: memoriesDraw.orientation });
    } else {
      const parentsDraw = drawnCards.find(
        (selected) => selected.cardId === SECRET_PARENTS_CARD_ID,
      );
      if (parentsDraw) {
        setSecretReveal({ cardId: 'parents', orientation: parentsDraw.orientation });
      } else {
        const lessonDraw = drawnCards.find(
          (selected) => selected.cardId === SECRET_LESSON_CARD_ID,
        );
        if (lessonDraw) {
          setSecretReveal({ cardId: 'lesson', orientation: lessonDraw.orientation });
        } else {
          const growthDraw = drawnCards.find(
            (selected) => selected.cardId === SECRET_GROWTH_CARD_ID,
          );
          if (growthDraw) {
            setSecretReveal({ cardId: 'growth', orientation: growthDraw.orientation });
          } else {
            const biasDraw = drawnCards.find(
              (selected) => selected.cardId === SECRET_BIAS_CARD_ID,
            );
            if (biasDraw) {
              setSecretReveal({ cardId: 'bias', orientation: 'upright' });
            }
          }
        }
      }
    }
    setDeckOrder(shuffledDeck.slice(spreadMode));
    setSelectedCards(drawnCards);
    setShuffleVersion((current) => current + 1);
    queueCardReveals(drawnCards.length);
  };

  const closeSecretReveal = useCallback(() => {
    setSecretReveal(null);
  }, []);

  return (
    <>
    <section
      id="tarot"
      aria-labelledby="tarot-heading"
      className="scroll-mt-28 rounded-3xl border-2 border-lavender-border bg-lavender-board p-5 diary-board sm:p-6"
    >
      <WallSectionHeader section={WALL_SECTION_MAP.tarot} />

      <div
        data-testid="tarot-info"
        className="rounded-2xl border-2 border-lavender-border bg-snow p-4 shadow-xs sm:p-5"
      >
        <div className="flex items-center gap-2">
          <WashiTape tone="butter" className="h-3.5 w-12 rotate-2" />
          <h3 className="font-display text-sm font-extrabold text-lavender-ink">
            Bộ bài Rider–Waite–Smith
          </h3>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
          <div className="rounded-xl border border-lavender-border bg-lavender-board/70 px-3 py-2.5">
            <p className="text-[11px] font-semibold text-ink-soft">Tổng số lá</p>
            <p className="mt-0.5 text-sm font-extrabold tabular-nums text-ink">
              {TAROT_DECK_SPECS.totalCards} lá
            </p>
          </div>
          {TAROT_STRUCTURE_GROUPS.map((group) => (
            <div
              key={group.name}
              className="rounded-xl border border-lavender-border bg-lavender-board/70 px-3 py-2.5"
            >
              <p className="text-[11px] font-semibold text-ink-soft">{group.name}</p>
              <p className="mt-0.5 text-sm font-extrabold tabular-nums text-ink">
                {group.countLabel}
              </p>
            </div>
          ))}
          <div className="rounded-xl border border-lavender-border bg-lavender-board/70 px-3 py-2.5">
            <p className="text-[11px] font-semibold text-ink-soft">Diễn giải đã duyệt</p>
            <p className="mt-0.5 text-sm font-extrabold tabular-nums text-ink">
              {TAROT_DECK_SPECS.completedInterpretations} / {TAROT_DECK_SPECS.totalInterpretations}
            </p>
          </div>
        </div>
      </div>

      <div
        data-testid="tarot-pile-area"
        className="mt-6 rounded-3xl border-2 border-lavender-border bg-gradient-to-b from-snow to-lavender-board/70 p-4 sm:mt-7 sm:p-5"
      >
        <h3 className="text-center font-display text-sm font-extrabold text-lavender-ink">
          Chồng bài của bạn
        </h3>
        <div
          key={shuffleVersion}
          data-testid="tarot-deck"
          data-card-count={deckOrder.length}
          role="img"
          aria-label={`Chồng bài Rider–Waite–Smith, còn ${deckOrder.length} lá`}
          className="tarot-deck-shuffle relative isolate mx-auto mt-3 flex h-[270px] w-full max-w-[360px] items-center justify-center overflow-hidden rounded-2xl bg-lavender-board/45 sm:h-[310px] sm:max-w-[390px] lg:h-[340px] lg:max-w-[420px]"
        >
          {deckOrder.slice(0, VISIBLE_STACK_CARDS).map((card, index) => {
            const rotation = (index - 2) * 1.15;
            const offsetX = (index - 2) * 3;
            const offsetY = (2 - index) * 2;
            return (
              <div
                key={card.id}
                data-card-id={card.id}
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 aspect-[3/4] w-40 overflow-hidden rounded-2xl border-[3px] border-white bg-lavender-board shadow-lg sm:w-48 lg:w-52"
                style={{
                  zIndex: VISIBLE_STACK_CARDS - index,
                  transform: `translate(calc(-50% + ${offsetX}px), calc(-50% + ${offsetY}px)) rotate(${rotation}deg)`,
                }}
              >
                <img
                  src={SCRAPBOOK_ARTWORK.tarotBack}
                  alt=""
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
            );
          })}
        </div>
        <p aria-live="polite" className="mt-3 text-center text-xs font-bold text-lavender-ink">
          Còn {deckOrder.length} lá trong chồng
          {hasReading && ` · Đã rút ${selectedCards.length} lá`}
        </p>
      </div>

      <div
        data-testid="tarot-actions"
        className="mt-6 rounded-3xl border-2 border-lavender-border bg-snow p-4 sm:p-5"
      >
        <div className="flex justify-center">
          <div
            role="group"
            aria-label="Chọn số lá bài muốn rút"
            className="inline-flex rounded-2xl border-2 border-line bg-lavender-board/60 p-1"
          >
            {SPREAD_MODES.map((mode) => (
              <button
                key={mode}
                type="button"
                aria-pressed={spreadMode === mode}
                disabled={hasReading}
                onClick={() => handleModeChange(mode)}
                className={`min-h-[44px] min-w-[72px] rounded-xl px-4 py-2 text-sm font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-55 ${
                  spreadMode === mode
                    ? 'bg-lavender-strong text-white'
                    : 'text-ink-soft hover:text-ink'
                }`}
              >
                {mode} lá
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={handleShuffle}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl border-2 border-line bg-snow px-3 py-3 text-sm font-bold text-ink transition-colors hover:border-lavender-border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lavender-strong"
          >
            <Shuffle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Xáo bài</span>
          </button>
          <button
            type="button"
            onClick={handleDraw}
            disabled={hasReading || deckOrder.length < spreadMode}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl border-2 border-lavender-strong bg-lavender-strong px-3 py-3 text-sm font-extrabold text-white transition-colors hover:bg-lavender-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lavender-strong disabled:cursor-not-allowed disabled:opacity-45"
          >
            <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Rút {spreadMode} lá</span>
          </button>
        </div>

        {hasReading && (
          <button
            type="button"
            onClick={handleRedraw}
            className="mt-3 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl border-2 border-candy-border bg-candy-board px-4 py-3 text-sm font-extrabold text-candy-ink transition-colors hover:border-candy-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-candy-strong"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Rút lại
          </button>
        )}
      </div>

      {hasReading && (
        <div
          data-testid="tarot-spread-slots"
          className="mt-6 grid grid-cols-1 gap-4"
          aria-label="Các lá bài đã rút"
        >
          {selectedCards.map((selected, index) => {
            const card = CARD_BY_ID.get(selected.cardId);
            if (!card) {
              return null;
            }
            const interpretation =
              selected.orientation === 'upright' ? card.upright : card.reversed;
            const isCardRevealed = index < revealedCount;
            const isStarCard = card.id === 'major-17';
            const isMajorCard = card.arcana === 'major';
            const majorVisualStyle = isMajorCard ? getMajorArcanaVisualStyle(card.id) : undefined;
            const majorVisualEffects = majorVisualStyle
              ? [majorVisualStyle.primaryEffect, ...majorVisualStyle.secondaryEffects].join(' ')
              : undefined;

            return (
              <article
                key={card.id}
                aria-label={`Lá ${index + 1}: ${
                  isCardRevealed
                    ? `${card.nameEn}, chiều ${selected.orientation === 'upright' ? 'xuôi' : 'ngược'}`
                    : 'đang được lật'
                }`}
                className={`tarot-card-reveal flex min-w-0 gap-4 rounded-2xl border-2 border-lavender-border bg-snow p-3 shadow-xs sm:gap-5 sm:p-4 ${
                  isStarCard ? 'flex-col items-center' : 'items-center'
                }`}
                style={{ animationDelay: `${index * 650}ms` }}
              >
                <div
                  className="relative w-40 shrink-0 [perspective:1000px] sm:w-48"
                  aria-hidden="true"
                >
                  <div
                    className="relative aspect-[3/4] w-full transition-transform duration-500 ease-out [transform-style:preserve-3d]"
                    style={{
                      transform: isCardRevealed ? 'rotateY(180deg)' : 'rotateY(0deg)',
                      transitionDuration: prefersReducedMotion ? '0ms' : '500ms',
                    }}
                  >
                    <div
                      className="absolute inset-0 overflow-hidden rounded-xl border-2 border-lavender-border bg-lavender-board shadow-md [backface-visibility:hidden]"
                    >
                      <img
                        src={SCRAPBOOK_ARTWORK.tarotBack}
                        alt=""
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div
                      className={`absolute inset-0 flex flex-col items-center overflow-hidden rounded-xl border-[5px] border-[#9f91bd] bg-[#f7f1e7] p-1.5 text-center shadow-md [backface-visibility:hidden] ${
                        majorVisualStyle ? 'major-arcana-effects isolate' : ''
                      }`}
                      data-effects={majorVisualEffects}
                      data-intensity={majorVisualStyle?.intensity}
                      style={{ transform: 'rotateY(180deg)' }}
                    >
                      <div className="relative z-10 flex h-full w-full flex-col items-center overflow-hidden rounded-md border border-[#c9b9cf] bg-[#fbf7f0] p-1.5">
                        <span className="z-10 font-display text-[9px] font-extrabold tracking-[0.24em] text-[#554c69]">
                          {isMajorCard
                            ? MAJOR_ARCANA_NUMERALS[Number(card.id.slice('major-'.length))]
                            : getMinorArcanaRankLabel(card.id)}
                        </span>
                        <div className="relative my-1 min-h-0 w-full flex-1 overflow-hidden rounded-sm border border-white/80">
                          {isStarCard ? (
                            <TheStarIllustration reversed={selected.orientation === 'reversed'} />
                          ) : isMajorCard ? (
                            <MajorArcanaArtwork
                              cardId={card.id}
                              cardName={card.nameEn}
                              reversed={selected.orientation === 'reversed'}
                            />
                          ) : (
                            <MinorArcanaArtwork
                              cardId={card.id}
                              cardName={card.nameEn}
                              reversed={selected.orientation === 'reversed'}
                            />
                          )}
                          {majorVisualStyle && (
                            <div
                              className="major-arcana-surface-glaze"
                              data-effects={majorVisualEffects}
                              data-intensity={majorVisualStyle.intensity}
                              aria-hidden="true"
                            />
                          )}
                        </div>
                        <span
                          className={`z-10 font-display font-black text-[#433b59] ${
                            isStarCard
                              ? 'text-[11px] tracking-[0.16em]'
                              : 'text-[10px] tracking-[0.13em] sm:text-[11px]'
                          }`}
                        >
                          {card.nameEn.toUpperCase()}
                        </span>
                        <span className="z-10 mt-0.5 rounded-full border border-[#b7a9c8] bg-white/80 px-2 py-0.5 text-[7px] font-extrabold tracking-[0.18em] text-[#514761]">
                          {getTarotOrientationLabel(selected.orientation)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-xs font-extrabold text-lavender-ink">
                    Lá {index + 1} ·{' '}
                    {isCardRevealed
                      ? selected.orientation === 'upright'
                        ? 'Chiều xuôi'
                        : 'Chiều ngược'
                      : 'đang được lật'}
                  </p>
                  {isCardRevealed ? (
                    <div className="mt-1.5 space-y-2">
                      <h3 className="break-words font-display text-base font-extrabold leading-snug text-ink sm:text-lg">
                        {isMajorCard ? card.nameEn.toUpperCase() : (
                          <>
                            {card.nameEn} <span className="text-ink-soft">· {card.nameVi}</span>
                          </>
                        )}
                      </h3>
                      <p className="break-words text-sm leading-relaxed text-ink-soft">
                        <span className="font-bold text-ink">Ý nghĩa:</span> {interpretation.meaning}
                      </p>
                      <p className="break-words text-sm leading-relaxed text-ink-soft">
                        <span className="font-bold text-ink">Lời nhắn từ thầy:</span>{' '}
                        {interpretation.teacherMessage}
                      </p>
                    </div>
                  ) : (
                    <p className="mt-2 text-sm text-ink-soft">Lá bài đang được lật...</p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
    <SecretRevealOverlay
      open={secretReveal !== null}
      orientation={secretReveal?.orientation ?? 'upright'}
      cardId={secretReveal?.cardId ?? 'memories'}
      tarotBackSrc={SCRAPBOOK_ARTWORK.tarotBack}
      biasThemeSrc={SCRAPBOOK_ARTWORK.biasTheme}
      onClose={closeSecretReveal}
    />
    </>
  );
}
