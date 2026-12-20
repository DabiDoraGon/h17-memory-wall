import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Mail, MailOpen } from 'lucide-react';
import { WALL_SECTION_MAP } from '../data/chapters';
import { RUSH_LETTER_CONTENT } from '../data/letter';
import {
  DaisyDoodle,
  HeartSticker,
  SmileySticker,
  SparkleStar,
  WashiTape,
} from './ScrapbookOrnaments';
import { WallSectionHeader } from './WallSectionHeader';

type EnvelopePhase = 'closed' | 'opening' | 'open';

export function LetterView() {
  const [phase, setPhase] = useState<EnvelopePhase>('closed');
  const openButtonRef = useRef<HTMLButtonElement | null>(null);
  const letterStartRef = useRef<HTMLParagraphElement | null>(null);
  const previousPhaseRef = useRef<EnvelopePhase>('closed');
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  useLayoutEffect(() => {
    if (phase === 'open' && previousPhaseRef.current === 'opening') {
      letterStartRef.current?.focus();
    } else if (phase === 'closed' && previousPhaseRef.current === 'open') {
      openButtonRef.current?.focus();
    }
    previousPhaseRef.current = phase;
  }, [phase]);

  const handleOpenEnvelope = () => {
    if (phase !== 'closed') {
      return;
    }
    setPhase('opening');
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    timerRef.current = window.setTimeout(() => {
      setPhase('open');
    }, reducedMotion ? 80 : 340);
  };

  const handleCloseEnvelope = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setPhase('closed');
  };

  return (
    <section
      id="letter"
      aria-labelledby="letter-heading"
      className="scroll-mt-28 rounded-3xl border-2 border-peach-border bg-peach-board p-5 diary-board sm:p-6"
    >
      <WallSectionHeader section={WALL_SECTION_MAP.letter} />

      {phase !== 'open' ? (
        <div className="flex flex-col items-center py-2">
          <div className="envelope-scene relative w-full max-w-[360px]">
            <div className="relative aspect-[16/10] w-full rounded-2xl border-2 border-sky-border bg-sky-board polaroid-shadow">
              <div
                aria-hidden="true"
                className={`absolute inset-x-4 bottom-3 top-6 rounded-lg border-2 border-line bg-snow transition-transform duration-300 ${
                  phase === 'opening' ? '-translate-y-7' : 'translate-y-0'
                }`}
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl"
              >
                <div className="envelope-pocket-left absolute inset-0 bg-candy/60" />
                <div className="envelope-pocket-right absolute inset-0 bg-sky/55" />
                <div className="envelope-pocket-bottom absolute inset-0 border-t-2 border-line bg-snow/95" />
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-3 top-3 z-10 flex h-12 w-10 flex-col items-center justify-center rounded-md border-2 border-dashed border-butter-border bg-butter text-center"
              >
                <DaisyDoodle className="h-4.5 w-4.5" />
                <span className="text-[9px] font-extrabold tabular-nums text-ink">
                  {RUSH_LETTER_CONTENT.stampLabel}
                </span>
              </div>

              <div
                aria-hidden="true"
                className={`envelope-flap pointer-events-none absolute inset-x-0 top-0 z-10 h-[56%] bg-candy/85 ${
                  phase === 'opening' ? 'is-open' : ''
                }`}
              />

              <div className="pointer-events-none absolute inset-x-4 bottom-3 z-10 text-center">
                <p className="font-hand text-xl text-ink">
                  Gửi: {RUSH_LETTER_CONTENT.recipientLabel}
                </p>
                <p className="text-[11px] font-semibold text-ink-soft">
                  Từ: {RUSH_LETTER_CONTENT.senderLabel}
                </p>
              </div>

              <button
                type="button"
                onClick={handleOpenEnvelope}
                disabled={phase === 'opening'}
                aria-label="Chạm vào sticker mặt cười để mở lá thư gửi H17"
                className={`absolute left-1/2 top-[48%] z-20 flex h-13 w-13 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-snow bg-butter shadow-md transition-transform hover:scale-110 ${
                  phase === 'opening' ? 'opacity-0' : 'opacity-100'
                }`}
              >
                <SmileySticker className="h-9 w-9" />
              </button>
            </div>
          </div>

          <button
            ref={openButtonRef}
            type="button"
            onClick={handleOpenEnvelope}
            disabled={phase === 'opening'}
            className="mt-5 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl bg-peach-strong px-5 py-3 font-display text-sm font-extrabold text-white shadow-xs transition-opacity hover:opacity-95 disabled:opacity-75"
          >
            <MailOpen className="h-4.5 w-4.5" aria-hidden="true" />
            <span>{phase === 'opening' ? 'Đang mở thư nha...' : 'Mở lá thư ra xem'}</span>
          </button>
        </div>
      ) : (
        <div className="letter-enter relative rounded-2xl border-2 border-sky-border bg-snow px-4 py-6 polaroid-shadow sm:px-6">
          <WashiTape
            tone="candy"
            className="absolute -top-2.5 left-5 h-4.5 w-16 -rotate-3"
          />
          <WashiTape
            tone="mint"
            className="absolute -top-2.5 right-5 h-4.5 w-16 rotate-2"
          />

          <p className="border-b-2 border-dashed border-line-soft pb-2.5 text-xs font-semibold text-peach-ink">
            {RUSH_LETTER_CONTENT.placeholderNotice}
          </p>

          <div className="mt-3 flex items-center justify-between gap-2">
            <SparkleStar className="h-5 w-5 text-butter-ink" />
            <p className="font-hand text-base text-ink-soft">
              {RUSH_LETTER_CONTENT.datePlaceholder}
            </p>
          </div>

          <div className="mt-3 ruled-notebook">
            {RUSH_LETTER_CONTENT.salutation && (
              <h3 className="mb-[32px] font-display text-xl font-extrabold leading-[32px] text-ink">
                {RUSH_LETTER_CONTENT.salutation}
              </h3>
            )}

            <div className="space-y-[32px] text-sm font-medium text-ink-soft">
              {RUSH_LETTER_CONTENT.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  ref={index === 0 ? letterStartRef : undefined}
                  tabIndex={index === 0 ? -1 : undefined}
                  className="leading-[32px]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-[32px] flex items-end justify-end gap-2 text-right">
              <div>
                <p className="font-display text-sm font-bold leading-[32px] text-ink">
                  {RUSH_LETTER_CONTENT.closing}
                </p>
                <p className="font-hand text-xl leading-[32px] text-candy-ink">
                  {RUSH_LETTER_CONTENT.signaturePlaceholder}
                </p>
              </div>
              <HeartSticker className="mb-1.5 h-5 w-5 text-candy-ink" />
            </div>
          </div>

          <button
            type="button"
            onClick={handleCloseEnvelope}
            className="mt-5 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-2xl border-2 border-peach-border bg-peach-board px-4 py-2 text-xs font-bold text-ink transition-colors hover:bg-peach"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Gấp thư cất lại</span>
          </button>
        </div>
      )}
    </section>
  );
}
