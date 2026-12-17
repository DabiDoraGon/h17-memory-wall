import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { WALL_SECTION_MAP } from '../data/chapters';
import { MEMORY_COLLECTIONS, MEMORY_ITEMS } from '../data/memories';
import type { MemoryItem } from '../types/scrapbook';
import {
  ALL_COLLECTIONS_ID,
  filterMemoriesByCollection,
  getCollectionCounts,
  stepWrappedIndex,
} from '../utils/memories';
import { TONE_STYLES } from '../utils/tones';
import { CameraDoodle, DaisyDoodle, SparkleStar, WashiTape } from './ScrapbookOrnaments';
import { WallSectionHeader } from './WallSectionHeader';

function PhotoFrameMedia({
  item,
  totalCount,
  featured = false,
  enlarged = false,
}: {
  item: MemoryItem;
  totalCount: number;
  featured?: boolean;
  enlarged?: boolean;
}) {
  const [hasImageError, setHasImageError] = useState(false);
  const tone = TONE_STYLES[item.tone];

  useEffect(() => {
    setHasImageError(false);
  }, [item.id, item.imageSrc]);

  if (item.imageSrc && !hasImageError) {
    return (
      <img
        src={item.imageSrc}
        alt={item.altText}
        referrerPolicy="no-referrer"
        onError={() => setHasImageError(true)}
        className="h-full w-full object-cover"
      />
    );
  }

  return (
    <div
      className={`relative flex h-full w-full flex-col items-center justify-center border-2 border-dashed border-ink/20 px-3 text-center ${tone.mat}`}
    >
      <SparkleStar className="pointer-events-none absolute right-2.5 top-2.5 h-4 w-4 text-butter-ink/60" />
      <CameraDoodle
        className={enlarged || featured ? 'h-14 w-14' : 'h-10 w-10'}
      />
      <p
        className={`mt-1.5 font-display font-extrabold text-ink ${
          enlarged || featured ? 'text-base' : 'text-xs'
        }`}
      >
        Chờ ảnh lớp 10H17
      </p>
      <p className="mt-0.5 text-[11px] font-semibold tabular-nums text-ink-soft">
        Ô số {item.slotNumber} / {String(totalCount).padStart(2, '0')}
      </p>
    </div>
  );
}

export function MemoriesView() {
  const [selectedCollection, setSelectedCollection] = useState<string>(ALL_COLLECTIONS_ID);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const counts = useMemo(
    () => getCollectionCounts(MEMORY_ITEMS, MEMORY_COLLECTIONS),
    [],
  );

  const visibleItems = useMemo(
    () => filterMemoriesByCollection(MEMORY_ITEMS, selectedCollection),
    [selectedCollection],
  );

  const activeItem = activeIndex !== null ? visibleItems[activeIndex] ?? null : null;
  const isViewerOpen = activeItem !== null;

  useEffect(() => {
    setActiveIndex(null);
  }, [selectedCollection]);

  useEffect(() => {
    if (!isViewerOpen) {
      return;
    }
    closeButtonRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveIndex(null);
      } else if (event.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : stepWrappedIndex(prev, 1, visibleItems.length),
        );
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : stepWrappedIndex(prev, -1, visibleItems.length),
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      lastTriggerRef.current?.focus();
    };
  }, [isViewerOpen, visibleItems.length]);

  const handleOpenViewer = (index: number, trigger: HTMLButtonElement) => {
    lastTriggerRef.current = trigger;
    setActiveIndex(index);
  };

  return (
    <section
      id="memories"
      aria-labelledby="memories-heading"
      className="scroll-mt-28 rounded-3xl border-2 border-candy-border bg-candy-board p-5 diary-board sm:p-6"
    >
      <WallSectionHeader section={WALL_SECTION_MAP.memories} />

      <div
        role="group"
        aria-label="Lọc ảnh theo dịp"
        className="flex flex-wrap gap-2"
      >
        <button
          type="button"
          aria-pressed={selectedCollection === ALL_COLLECTIONS_ID}
          onClick={() => setSelectedCollection(ALL_COLLECTIONS_ID)}
          className={`min-h-[44px] whitespace-nowrap rounded-2xl px-3.5 py-2 text-xs font-bold transition-colors ${
            selectedCollection === ALL_COLLECTIONS_ID
              ? 'bg-candy-strong text-white shadow-xs'
              : 'border-2 border-line bg-snow text-ink-soft hover:border-candy-border hover:text-ink'
          }`}
        >
          Tất cả ({counts[ALL_COLLECTIONS_ID] ?? 0})
        </button>

        {MEMORY_COLLECTIONS.map((collection) => {
          const isActive = selectedCollection === collection.id;
          return (
            <button
              key={collection.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => setSelectedCollection(collection.id)}
              className={`min-h-[44px] whitespace-nowrap rounded-2xl px-3.5 py-2 text-xs font-bold transition-colors ${
                isActive
                  ? 'bg-candy-strong text-white shadow-xs'
                  : 'border-2 border-line bg-snow text-ink-soft hover:border-candy-border hover:text-ink'
              }`}
            >
              {collection.shortName} ({counts[collection.id] ?? 0})
            </button>
          );
        })}
      </div>

      {/* Asymmetrical Padlet Polaroid collage */}
      <ul
        data-testid="memories-grid"
        className="mt-6 grid grid-cols-2 gap-x-3.5 gap-y-6"
      >
        {visibleItems.map((item, index) => {
          const isFeatured = index === 0;
          return (
            <li
              key={item.id}
              className={
                isFeatured
                  ? 'col-span-2'
                  : index % 2 === 0
                    ? 'mt-3'
                    : ''
              }
            >
              <button
                type="button"
                onClick={(event) => handleOpenViewer(index, event.currentTarget)}
                aria-label={`Mở xem ${item.titlePlaceholder}, ${item.collectionLabel}`}
                className={`polaroid-card polaroid-shadow relative flex w-full flex-col rounded-lg border-2 border-line bg-snow p-2.5 pb-3.5 text-left ${item.tiltClass}`}
              >
                {isFeatured ? (
                  <>
                    <WashiTape
                      tone={item.tone}
                      className="absolute -top-2.5 left-6 h-4.5 w-20 -rotate-3"
                    />
                    <WashiTape
                      tone="mint"
                      className="absolute -top-2.5 right-6 h-4.5 w-16 rotate-3"
                    />
                  </>
                ) : (
                  <WashiTape
                    tone={item.tone}
                    className="absolute -top-2.5 left-1/2 h-4 w-14 -translate-x-1/2 -rotate-1"
                  />
                )}

                <div
                  className={`w-full overflow-hidden rounded-md ${
                    isFeatured ? 'aspect-[16/10]' : 'aspect-square'
                  }`}
                >
                  <PhotoFrameMedia
                    item={item}
                    totalCount={MEMORY_ITEMS.length}
                    featured={isFeatured}
                  />
                </div>

                <div className="mt-2.5 flex items-center justify-between gap-2 px-0.5">
                  <div className="min-w-0">
                    <p className="font-hand text-lg leading-tight text-ink">
                      {item.titlePlaceholder}
                    </p>
                    <p className="mt-0.5 truncate text-[11px] font-medium text-ink-muted">
                      {item.collectionLabel} · Chờ ảnh
                    </p>
                  </div>
                  {isFeatured && <DaisyDoodle className="h-6 w-6 shrink-0" />}
                </div>
              </button>
            </li>
          );
        })}
      </ul>

      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="photo-viewer-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/75 p-4 backdrop-blur-xs"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative w-full max-w-[420px] overflow-hidden rounded-3xl border-2 border-candy-border bg-snow p-4 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between gap-3 border-b border-line-soft pb-2.5">
              <div className="min-w-0">
                <h3
                  id="photo-viewer-title"
                  className="truncate font-display text-lg font-extrabold text-ink"
                >
                  {activeItem.titlePlaceholder}
                </h3>
                <p className="text-xs font-medium tabular-nums text-ink-muted">
                  {activeItem.collectionLabel} · Tấm {activeIndex + 1} / {visibleItems.length}
                </p>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Đóng khung xem ảnh"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border-2 border-line bg-paper text-ink transition-colors hover:border-candy-border hover:text-candy-ink"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-paper">
              <PhotoFrameMedia
                item={activeItem}
                totalCount={MEMORY_ITEMS.length}
                enlarged
              />
            </div>

            <div className="mt-3 space-y-1">
              <p className="font-hand text-xl text-ink">{activeItem.captionPlaceholder}</p>
              <p className="text-xs text-ink-muted">
                {activeItem.datePlaceholder} · Ô ảnh mẫu chờ thay ảnh thật
              </p>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) =>
                    prev === null ? null : stepWrappedIndex(prev, -1, visibleItems.length),
                  )
                }
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-2xl border-2 border-line bg-paper px-3 py-2 text-xs font-bold text-ink transition-colors hover:border-candy-border"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span>Ảnh trước</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) =>
                    prev === null ? null : stepWrappedIndex(prev, 1, visibleItems.length),
                  )
                }
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-2xl bg-candy-strong px-3 py-2 text-xs font-bold text-white transition-opacity hover:opacity-95"
              >
                <span>Ảnh tiếp</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
