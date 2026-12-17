import { ArrowDown } from 'lucide-react';
import { SCRAPBOOK_ARTWORK } from '../assets/artwork';
import { WALL_META } from '../data/chapters';
import {
  DaisyDoodle,
  HeartSticker,
  PaperPlaneDoodle,
  SmileySticker,
  WashiTape,
} from './ScrapbookOrnaments';

interface WelcomeSectionProps {
  onExploreWall: () => void;
}

export function WelcomeSection({ onExploreWall }: WelcomeSectionProps) {
  return (
    <section
      id="welcome"
      aria-labelledby="welcome-heading"
      className="relative scroll-mt-28 rounded-3xl border-2 border-sky-border bg-sky-board p-5 diary-board sm:p-6"
    >
      {/* Top class identity strip (clean unboxed text) */}
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-bold tracking-wide text-sky-ink">
          {WALL_META.brandTitle} · Lớp {WALL_META.className}
        </p>
        <SmileySticker className="h-7 w-7 shrink-0 tilt-right-sm" />
      </div>

      {/* Cheerful bold welcome header */}
      <h1
        id="welcome-heading"
        className="mt-2 font-display text-4xl font-black leading-tight tracking-tight text-ink"
      >
        {WALL_META.welcomeTitle}
      </h1>
      <p className="mt-0.5 text-base font-bold text-candy-ink">{WALL_META.subtitle}</p>

      {/* Large dominant Polaroid illustration collage */}
      <div className="relative mx-auto mt-5 w-full rounded-xl border-2 border-line bg-snow p-3 pb-4 polaroid-shadow tilt-left-xs">
        <WashiTape
          tone="candy"
          className="absolute -top-2.5 left-8 w-20 -rotate-3"
        />
        <WashiTape
          tone="butter"
          className="absolute -top-2.5 right-8 w-16 rotate-3"
        />
        <div className="aspect-[4/3] overflow-hidden rounded-lg bg-paper">
          <img
            src={SCRAPBOOK_ARTWORK.welcomeCollage}
            alt="Minh họa nhật ký học trò rực rỡ với ông mặt trời cười, đám mây pastel, máy bay giấy và hoa cúc của lớp 10H17"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="mt-3 flex items-center justify-between px-1">
          <span className="font-hand text-xl text-ink">10H17 · tuổi học trò rực rỡ!</span>
          <HeartSticker className="h-5 w-5 text-candy-ink" />
        </div>
      </div>

      {/* Playful asymmetrical sticky-note collage */}
      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-5">
        <div className="relative rounded-xl border-2 border-butter-border bg-butter px-4 py-3.5 sticky-note tilt-right-xs sm:col-span-3">
          <WashiTape
            tone="mint"
            className="absolute -top-2.5 left-5 w-16 -rotate-2"
          />
          <p className="text-balance text-sm font-medium leading-relaxed text-ink">
            {WALL_META.welcomeNote}
          </p>
        </div>

        <div className="paper-scrap relative flex items-center justify-center gap-2 border-2 border-mint-border bg-mint px-3.5 py-3 text-center sticky-note tilt-left-sm sm:col-span-2">
          <DaisyDoodle className="h-6 w-6 shrink-0" />
          <span className="font-hand text-lg leading-tight text-mint-ink">
            cuộn xuống xem tường nha!
          </span>
        </div>
      </div>

      <div className="mt-5 flex items-center gap-2.5">
        <button
          type="button"
          onClick={onExploreWall}
          className="flex min-h-[50px] flex-1 items-center justify-center gap-2 rounded-2xl bg-candy-strong px-5 py-3 font-display text-base font-extrabold text-white shadow-sm transition-transform hover:-translate-y-0.5 active:translate-y-0"
        >
          <span>Khám phá tường kỷ niệm</span>
          <ArrowDown className="h-4.5 w-4.5" aria-hidden="true" />
        </button>
        <PaperPlaneDoodle className="h-9 w-9 shrink-0 tilt-right-sm" />
      </div>
    </section>
  );
}
