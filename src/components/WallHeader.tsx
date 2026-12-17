import { useEffect, useRef } from 'react';
import { ArrowUp } from 'lucide-react';
import { WALL_SECTIONS } from '../data/chapters';
import type { WallSectionId } from '../types/scrapbook';
import { TONE_STYLES } from '../utils/tones';
import { SmileySticker } from './ScrapbookOrnaments';

interface WallHeaderProps {
  activeSection: WallSectionId;
  onJumpTo: (sectionId: WallSectionId) => void;
}

export function WallHeader({ activeSection, onJumpTo }: WallHeaderProps) {
  const navRef = useRef<HTMLElement | null>(null);
  const buttonRefs = useRef<Partial<Record<WallSectionId, HTMLButtonElement | null>>>({});

  useEffect(() => {
    const navEl = navRef.current;
    const activeBtn = buttonRefs.current[activeSection];
    if (!navEl || !activeBtn) {
      return;
    }

    const targetLeft =
      activeSection === 'welcome'
        ? 0
        : activeBtn.offsetLeft - navEl.clientWidth / 2 + activeBtn.clientWidth / 2;
    navEl.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: 'auto',
    });
  }, [activeSection]);

  return (
    <header className="sticky top-0 z-40 border-b-2 border-dashed border-sky-border bg-paper/95 backdrop-blur-md">
      <div className="mx-auto max-w-[480px]">
        <div className="flex h-12 items-center justify-between gap-3 px-4">
          <a
            href="#welcome"
            onClick={(event) => {
              event.preventDefault();
              onJumpTo('welcome');
            }}
            className="flex min-w-0 items-center gap-2 font-display text-base font-extrabold tracking-tight text-ink"
          >
            <SmileySticker className="h-6 w-6 shrink-0" />
            <span className="truncate">10H17 · Tường kỷ niệm</span>
          </a>

          <button
            type="button"
            onClick={() => onJumpTo('welcome')}
            aria-label="Cuộn lên đầu trang"
            className="inline-flex min-h-[36px] shrink-0 items-center gap-1 whitespace-nowrap rounded-full border-2 border-butter-border bg-butter px-3 py-1 text-xs font-bold text-ink transition-transform hover:-translate-y-0.5"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Đầu trang</span>
          </button>
        </div>

        <nav
          ref={navRef}
          aria-label="Chuyển nhanh tới các góc trên tường"
          className="no-scrollbar flex items-center gap-1.5 overflow-x-auto border-t border-line-soft px-3 py-1.5"
        >
          {WALL_SECTIONS.map((section) => {
            const isActive = activeSection === section.id;
            const tone = TONE_STYLES[section.tone];
            return (
              <button
                key={section.id}
                ref={(el) => {
                  buttonRefs.current[section.id] = el;
                }}
                type="button"
                onClick={() => onJumpTo(section.id)}
                aria-current={isActive ? 'location' : undefined}
                className={`min-h-[36px] shrink-0 whitespace-nowrap rounded-full px-3.5 py-1 text-xs font-bold transition-colors ${
                  isActive
                    ? tone.buttonActive
                    : 'border border-line bg-snow text-ink-soft hover:bg-butter/60 hover:text-ink'
                }`}
              >
                {section.shortNavLabel}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
