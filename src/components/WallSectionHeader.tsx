import type { WallSectionMeta } from '../types/scrapbook';
import { TONE_STYLES } from '../utils/tones';
import {
  DaisyDoodle,
  HeartSticker,
  MusicNoteDoodle,
  PaperPlaneDoodle,
  SmileySticker,
  SparkleStar,
} from './ScrapbookOrnaments';

interface WallSectionHeaderProps {
  section: WallSectionMeta;
}

function SectionSticker({ id }: { id: WallSectionMeta['id'] }) {
  switch (id) {
    case 'memories':
      return <DaisyDoodle className="h-7 w-7" />;
    case 'letter':
      return <PaperPlaneDoodle className="h-7 w-7" />;
    case 'tarot':
      return <SparkleStar className="h-6 w-6 text-lavender-ink" />;
    case 'playlist':
      return <MusicNoteDoodle className="h-6 w-6 text-mint-ink" />;
    case 'voices':
      return <SmileySticker className="h-7 w-7" />;
    case 'guestbook':
      return <HeartSticker className="h-6 w-6 text-candy-ink" />;
    default:
      return <SparkleStar className="h-6 w-6 text-sky-ink" />;
  }
}

export function WallSectionHeader({ section }: WallSectionHeaderProps) {
  const tone = TONE_STYLES[section.tone];

  return (
    <div className="mb-4 flex items-start justify-between gap-3">
      <div className="min-w-0">
        <span
          className={`inline-block rounded-lg px-2.5 py-0.5 font-hand text-sm leading-snug tilt-left-xs ${tone.badge}`}
        >
          {section.stickerNote}
        </span>
        <h2
          id={`${section.id}-heading`}
          className="mt-1.5 font-display text-2xl font-extrabold leading-tight tracking-tight text-ink"
        >
          {section.title}
        </h2>
        <p className="mt-1 text-sm leading-snug text-ink-soft">{section.viSummary}</p>
      </div>
      <div
        aria-hidden="true"
        className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border-2 border-snow bg-snow/90 shadow-xs tilt-right-sm"
      >
        <SectionSticker id={section.id} />
      </div>
    </div>
  );
}
