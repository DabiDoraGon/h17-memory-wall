/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { GuestbookView } from './components/GuestbookView';
import { LetterView } from './components/LetterView';
import { MemoriesView } from './components/MemoriesView';
import { MiniAudioBar } from './components/MiniAudioBar';
import { PlaylistView } from './components/PlaylistView';
import { TarotView } from './components/TarotView';
import { VoicesView } from './components/VoicesView';
import { WallHeader } from './components/WallHeader';
import { WelcomeSection } from './components/WelcomeSection';
import { WALL_META } from './data/chapters';
import { PLAYLIST_TRACKS } from './data/playlist';
import { usePlaylistPlayer } from './hooks/usePlaylistPlayer';
import type { WallSectionId } from './types/scrapbook';
import { resolveSectionFromHash, toSectionHash, WALL_SECTION_IDS } from './utils/navigation';

export default function App() {
  const [activeSection, setActiveSection] = useState<WallSectionId>('welcome');
  const player = usePlaylistPlayer(PLAYLIST_TRACKS);

  const jumpToSection = useCallback((sectionId: WallSectionId) => {
    setActiveSection(sectionId);
    const target = document.getElementById(sectionId);
    if (target) {
      const reducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
    if (typeof window !== 'undefined') {
      const nextHash = toSectionHash(sectionId);
      if (window.location.hash !== nextHash) {
        window.history.replaceState(null, '', nextHash);
      }
    }
  }, []);

  useEffect(() => {
    document.title = `${WALL_META.brandTitle} – ${WALL_META.subtitle} | ${WALL_META.className}`;

    const initialSection = resolveSectionFromHash(window.location.hash);
    if (initialSection) {
      setActiveSection(initialSection);
      window.requestAnimationFrame(() => {
        document.getElementById(initialSection)?.scrollIntoView({ behavior: 'auto', block: 'start' });
      });
    }
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        let bestId: WallSectionId | null = null;
        let bestRatio = 0;
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= bestRatio) {
            bestRatio = entry.intersectionRatio;
            bestId = entry.target.id as WallSectionId;
          }
        }
        if (bestId) {
          setActiveSection(bestId);
        }
      },
      {
        rootMargin: '-18% 0px -45% 0px',
        threshold: [0.1, 0.25, 0.5],
      },
    );

    for (const id of WALL_SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) {
        observer.observe(el);
      }
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#welcome"
        onClick={(event) => {
          event.preventDefault();
          const mainEl = document.getElementById('main-content');
          mainEl?.focus();
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:rounded-xl focus:bg-candy-strong focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
      >
        Bỏ qua tới nội dung chính
      </a>

      <WallHeader activeSection={activeSection} onJumpTo={jumpToSection} />

      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto w-full max-w-[460px] flex-1 space-y-6 px-3.5 py-5 focus:outline-none sm:px-4 sm:py-6"
      >
        <WelcomeSection onExploreWall={() => jumpToSection('memories')} />
        <MemoriesView />
        <LetterView />
        <TarotView />
        <PlaylistView player={player} />
        <VoicesView />
        <GuestbookView />
      </main>

      <footer className="mx-auto w-full max-w-[460px] px-4 pb-10 pt-2 text-center text-xs text-ink-muted">
        <p className="font-display text-sm font-extrabold text-ink-soft">
          {WALL_META.brandTitle} · {WALL_META.subtitle} · {WALL_META.className}
        </p>
        <p className="mt-1">Tường kỷ niệm tĩnh của lớp · Không thu thập dữ liệu cá nhân</p>
      </footer>

      <MiniAudioBar player={player} onJumpToPlaylist={() => jumpToSection('playlist')} />
    </div>
  );
}
