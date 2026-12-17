import { useState } from 'react';
import { RotateCcw, RotateCw, Shuffle } from 'lucide-react';
import { SCRAPBOOK_ARTWORK } from '../assets/artwork';
import { WALL_SECTION_MAP } from '../data/chapters';
import {
  TAROT_DECK_SPECS,
  TAROT_PROTOTYPE_DECK,
  TAROT_STRUCTURE_GROUPS,
} from '../data/tarot';
import type {
  TarotDeckSlot,
  TarotSelectedCard,
  TarotSpreadMode,
} from '../types/scrapbook';
import {
  changeTarotSpreadMode,
  shuffleDeckSlots,
  toggleCardOrientationPreview,
  toggleTarotSelection,
} from '../utils/tarot';
import { CrescentMoon, SparkleStar, WashiTape } from './ScrapbookOrnaments';
import { WallSectionHeader } from './WallSectionHeader';

const ROMAN_SLOTS = ['I', 'II', 'III'] as const;

export function TarotView() {
  const [spreadMode, setSpreadMode] = useState<TarotSpreadMode>(3);
  const [deckOrder, setDeckOrder] = useState<TarotDeckSlot[]>(TAROT_PROTOTYPE_DECK);
  const [selectedCards, setSelectedCards] = useState<TarotSelectedCard[]>([]);

  const isSpreadFull = selectedCards.length >= spreadMode;

  const handleModeChange = (nextMode: TarotSpreadMode) => {
    setSpreadMode(nextMode);
    setSelectedCards((prev) => changeTarotSpreadMode(prev, nextMode));
  };

  const handleCardClick = (deckSlotId: number) => {
    setSelectedCards((prev) => toggleTarotSelection(prev, deckSlotId, spreadMode));
  };

  const handleShuffle = () => {
    setDeckOrder((prev) => shuffleDeckSlots(prev));
    setSelectedCards([]);
  };

  const handleReset = () => {
    setSelectedCards([]);
  };

  const handleFlipOrientation = (slotIndex: number) => {
    setSelectedCards((prev) => toggleCardOrientationPreview(prev, slotIndex));
  };

  const slotIndexes = Array.from({ length: spreadMode }, (_, index) => index);

  return (
    <section
      id="tarot"
      aria-labelledby="tarot-heading"
      className="scroll-mt-28 rounded-3xl border-2 border-lavender-border bg-lavender-board p-5 diary-board sm:p-6"
    >
      <WallSectionHeader section={WALL_SECTION_MAP.tarot} />

      {/* Playful Tarot intro card */}
      <div className="flex items-center gap-4 rounded-2xl border-2 border-lavender-border bg-snow p-3.5 shadow-xs">
        <div className="relative w-24 shrink-0">
          <WashiTape
            tone="butter"
            className="absolute -top-2 left-1/2 z-10 h-3.5 w-12 -translate-x-1/2 rotate-2"
          />
          <div className="aspect-[3/4] overflow-hidden rounded-xl border-2 border-lavender bg-lavender-board polaroid-shadow">
            <img
              src={SCRAPBOOK_ARTWORK.tarotBack}
              alt="Minh họa mặt sau lá bài Tarot đáng yêu với trăng khuyết cười, mây và hoa cúc"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="min-w-0 flex-1 space-y-2">
          <p className="font-display text-xs font-extrabold text-lavender-ink">
            Bộ bài Rider-Waite-Smith · 78 lá · 156 luận giải
          </p>
          <div className="grid grid-cols-2 gap-2">
            {TAROT_STRUCTURE_GROUPS.map((group) => (
              <div
                key={group.name}
                className="rounded-xl border border-lavender bg-lavender-board/80 px-2.5 py-2"
              >
                <p className="text-xs font-bold text-ink">{group.name}</p>
                <p className="text-[11px] font-semibold tabular-nums text-lavender-ink">
                  {group.countLabel}
                </p>
              </div>
            ))}
          </div>
          <p className="text-xs text-ink-soft">
            Đã nạp:{' '}
            <span className="font-bold tabular-nums text-ink">
              {TAROT_DECK_SPECS.completedInterpretations} / {TAROT_DECK_SPECS.totalInterpretations}
            </span>{' '}
            luận giải (đây chỉ là khung bố cục thử).
          </p>
        </div>
      </div>

      {/* Spread controls */}
      <div className="mt-5 flex flex-wrap items-center gap-2">
        <div
          role="group"
          aria-label="Chọn số lá bài muốn rút"
          className="inline-flex rounded-2xl border-2 border-line bg-snow p-1"
        >
          <button
            type="button"
            aria-pressed={spreadMode === 1}
            onClick={() => handleModeChange(1)}
            className={`min-h-[40px] whitespace-nowrap rounded-xl px-3.5 py-1.5 text-xs font-bold transition-colors ${
              spreadMode === 1
                ? 'bg-lavender-strong text-white'
                : 'text-ink-soft hover:text-ink'
            }`}
          >
            1 lá
          </button>
          <button
            type="button"
            aria-pressed={spreadMode === 3}
            onClick={() => handleModeChange(3)}
            className={`min-h-[40px] whitespace-nowrap rounded-xl px-3.5 py-1.5 text-xs font-bold transition-colors ${
              spreadMode === 3
                ? 'bg-lavender-strong text-white'
                : 'text-ink-soft hover:text-ink'
            }`}
          >
            3 lá
          </button>
        </div>

        <button
          type="button"
          onClick={handleShuffle}
          className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-2xl border-2 border-line bg-snow px-3.5 py-2 text-xs font-bold text-ink transition-colors hover:border-lavender-border"
        >
          <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Xáo bài</span>
        </button>

        <button
          type="button"
          onClick={handleReset}
          disabled={selectedCards.length === 0}
          className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-2xl border-2 border-line bg-snow px-3.5 py-2 text-xs font-bold text-ink transition-colors hover:border-lavender-border disabled:cursor-not-allowed disabled:opacity-45"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Chọn lại</span>
        </button>
      </div>

      <p aria-live="polite" className="mt-3 text-xs font-bold text-lavender-ink">
        Bạn đã chọn <span className="tabular-nums">{selectedCards.length} / {spreadMode}</span> lá bài úp.
      </p>

      {/* Cute 3x2 face-down deck */}
      <div data-testid="tarot-deck" className="mt-4 grid grid-cols-3 gap-3">
        {deckOrder.map((slot) => {
          const pickedOrder = selectedCards.findIndex((c) => c.deckSlotId === slot.id);
          const isSelected = pickedOrder !== -1;
          const isDisabled = !isSelected && isSpreadFull;

          return (
            <button
              key={slot.id}
              type="button"
              onClick={() => handleCardClick(slot.id)}
              disabled={isDisabled}
              aria-pressed={isSelected}
              aria-label={
                isSelected
                  ? `Bỏ chọn ${slot.label} (vị trí ${pickedOrder + 1})`
                  : `Chọn ${slot.label}`
              }
              className={`tarot-card-btn relative mx-auto aspect-[3/4] w-full max-w-[108px] overflow-hidden rounded-2xl border-2 bg-snow polaroid-shadow ${
                isSelected
                  ? 'is-selected border-butter-border ring-2 ring-candy-strong'
                  : 'border-snow'
              } ${isDisabled ? 'cursor-not-allowed opacity-45' : 'cursor-pointer'}`}
            >
              <img
                src={SCRAPBOOK_ARTWORK.tarotBack}
                alt=""
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              {isSelected && (
                <span className="absolute inset-x-0 bottom-0 bg-lavender-strong/90 py-1 text-center text-[11px] font-extrabold tabular-nums text-white">
                  Vị trí {ROMAN_SLOTS[pickedOrder]}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Selected reading slots */}
      <div data-testid="tarot-spread-slots" className="mt-5 space-y-3">
        {slotIndexes.map((slotIndex) => {
          const picked = selectedCards[slotIndex];
          const slotRoman = ROMAN_SLOTS[slotIndex];

          if (!picked) {
            return (
              <div
                key={slotRoman}
                className="flex items-center gap-3 rounded-2xl border-2 border-dashed border-lavender-border bg-snow/80 px-4 py-3.5"
              >
                <SparkleStar className="h-5 w-5 shrink-0 text-butter-ink" />
                <div>
                  <p className="font-display text-sm font-extrabold text-ink">
                    Vị trí {slotRoman}
                  </p>
                  <p className="text-xs text-ink-soft">
                    Chạm vào một lá bài úp phía trên để đặt thử nha.
                  </p>
                </div>
              </div>
            );
          }

          const isReversed = picked.orientationPreview === 'reversed';

          return (
            <div
              key={slotRoman}
              className="flex items-center justify-between gap-3 rounded-2xl border-2 border-lavender-border bg-snow p-3.5 shadow-xs"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`flex aspect-[3/4] w-11 shrink-0 flex-col items-center justify-center rounded-xl border-2 border-dashed border-lavender-border bg-butter/60 transition-transform duration-200 ${
                    isReversed ? 'rotate-180' : 'rotate-0'
                  }`}
                >
                  <CrescentMoon className="h-4.5 w-4.5 text-lavender-ink" />
                </div>
                <div>
                  <p className="text-xs font-extrabold text-lavender-ink">
                    Vị trí {slotRoman} · Lá úp #{picked.deckSlotId}
                  </p>
                  <p className="text-xs font-bold text-ink">
                    {isReversed ? 'Chiều ngược (minh họa)' : 'Chiều xuôi (minh họa)'}
                  </p>
                  <p className="text-[11px] text-ink-muted">
                    Chưa nạp nội dung 156 luận giải.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleFlipOrientation(slotIndex)}
                aria-label={`Đổi chiều mẫu cho vị trí ${slotRoman}`}
                className="inline-flex min-h-[44px] shrink-0 items-center gap-1 rounded-2xl border-2 border-lavender bg-lavender-board px-3 py-2 text-xs font-bold text-ink transition-colors hover:border-lavender-border"
              >
                <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Đổi chiều</span>
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
