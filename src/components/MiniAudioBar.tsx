import { Pause } from 'lucide-react';
import type { PlaylistPlayerState } from '../hooks/usePlaylistPlayer';

interface MiniAudioBarProps {
  player: PlaylistPlayerState;
  onJumpToPlaylist: () => void;
}

export function MiniAudioBar({ player, onJumpToPlaylist }: MiniAudioBarProps) {
  if (!player.isPlaying) {
    return null;
  }

  return (
    <div
      role="region"
      aria-label="Trình phát nhạc thu gọn"
      className="fixed bottom-3 left-1/2 z-30 flex h-12 w-[calc(100vw-1.5rem)] max-w-[440px] -translate-x-1/2 items-center justify-between gap-2.5 rounded-2xl border-2 border-mint-border bg-snow/95 px-3.5 shadow-lg backdrop-blur-md"
    >
      <button
        type="button"
        onClick={onJumpToPlaylist}
        className="min-w-0 flex-1 truncate text-left font-display text-xs font-bold text-ink transition-colors hover:text-mint-ink"
      >
        Đang phát: {player.currentTrack.title}
      </button>
      <button
        type="button"
        onClick={player.pause}
        aria-label="Tạm dừng nhạc"
        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-mint-strong text-white transition-opacity hover:opacity-95"
      >
        <Pause className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}
