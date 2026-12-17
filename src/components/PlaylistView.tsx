import { Pause, Play, SkipBack, SkipForward, Volume2, VolumeX } from 'lucide-react';
import { SCRAPBOOK_ARTWORK } from '../assets/artwork';
import { WALL_SECTION_MAP } from '../data/chapters';
import type { PlaylistPlayerState } from '../hooks/usePlaylistPlayer';
import { formatDuration } from '../utils/time';
import { MusicNoteDoodle, WashiTape } from './ScrapbookOrnaments';
import { WallSectionHeader } from './WallSectionHeader';

interface PlaylistViewProps {
  player: PlaylistPlayerState;
}

export function PlaylistView({ player }: PlaylistViewProps) {
  const {
    tracks,
    currentIndex,
    currentTrack,
    isPlaying,
    currentTime,
    duration,
    volume,
    isMuted,
    togglePlay,
    selectAndToggleTrack,
    nextTrack,
    prevTrack,
    seek,
    setVolume,
    toggleMute,
  } = player;

  return (
    <section
      id="playlist"
      aria-labelledby="playlist-heading"
      className="scroll-mt-28 rounded-3xl border-2 border-mint-border bg-mint-board p-5 diary-board sm:p-6"
    >
      <WallSectionHeader section={WALL_SECTION_MAP.playlist} />

      {/* Cute cassette sticker player card */}
      <div className="relative rounded-2xl border-2 border-mint-border bg-snow p-5 polaroid-shadow">
        <WashiTape
          tone="sky"
          className="absolute -top-2.5 left-1/2 h-4.5 w-20 -translate-x-1/2 -rotate-1"
        />

        <div
          className={`mx-auto aspect-square w-44 overflow-hidden rounded-3xl border-2 border-butter-border bg-butter-board p-1.5 shadow-xs ${
            isPlaying ? 'cassette-play' : ''
          }`}
        >
          <img
            src={SCRAPBOOK_ARTWORK.playlistCassette}
            alt="Minh họa băng cassette màu hồng kẹo và xanh bạc hà với nốt nhạc dễ thương"
            referrerPolicy="no-referrer"
            className="h-full w-full rounded-2xl object-cover"
          />
        </div>

        <div className="mt-4 text-center">
          <p aria-live="polite" className="text-xs font-extrabold text-mint-ink">
            {isPlaying ? 'Đang phát giai điệu' : 'Đang dừng · Chưa phát nhạc'}
          </p>
          <h3 className="mt-1 font-display text-xl font-extrabold text-ink">
            {currentTrack.title}
          </h3>
          <p className="mt-0.5 text-xs font-medium text-ink-muted">
            {currentTrack.artistPlaceholder}
          </p>
        </div>

        {/* Seek bar */}
        <div className="mt-4">
          <input
            type="range"
            min={0}
            max={duration}
            step={0.25}
            value={Math.min(currentTime, duration)}
            onChange={(event) => seek(Number(event.target.value))}
            aria-label="Tua tiến độ bản nhạc"
            className="audio-slider w-full"
          />
          <div className="mt-1 flex items-center justify-between text-xs font-semibold tabular-nums text-ink-muted">
            <span>{formatDuration(currentTime)}</span>
            <span>{formatDuration(duration)}</span>
          </div>
        </div>

        {/* Playful large touch buttons */}
        <div className="mt-4 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={prevTrack}
            aria-label="Chuyển sang bài trước"
            className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-line bg-paper text-ink transition-colors hover:border-mint-border"
          >
            <SkipBack className="h-4.5 w-4.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={togglePlay}
            className="inline-flex min-h-[48px] flex-1 max-w-[178px] items-center justify-center gap-2 whitespace-nowrap rounded-2xl bg-mint-strong px-5 py-2.5 font-display text-sm font-extrabold text-white shadow-xs transition-opacity hover:opacity-95"
          >
            {isPlaying ? (
              <>
                <Pause className="h-4 w-4" aria-hidden="true" />
                <span>Tạm dừng</span>
              </>
            ) : (
              <>
                <Play className="h-4 w-4" aria-hidden="true" />
                <span>Phát nhạc</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={nextTrack}
            aria-label="Chuyển sang bài tiếp theo"
            className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-line bg-paper text-ink transition-colors hover:border-mint-border"
          >
            <SkipForward className="h-4.5 w-4.5" aria-hidden="true" />
          </button>
        </div>

        {/* Volume row */}
        <div className="mt-4 flex items-center gap-3 border-t border-line-soft pt-3">
          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? 'Bật tiếng' : 'Tắt tiếng'}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-ink-soft transition-colors hover:bg-mint-board hover:text-ink"
          >
            {isMuted || volume === 0 ? (
              <VolumeX className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Volume2 className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={isMuted ? 0 : volume}
            onChange={(event) => setVolume(Number(event.target.value))}
            aria-label="Điều chỉnh âm lượng"
            className="audio-slider flex-1"
          />
          <span className="w-10 text-right text-xs font-bold tabular-nums text-ink-muted">
            {Math.round((isMuted ? 0 : volume) * 100)}%
          </span>
        </div>
      </div>

      {/* Colorful track cards */}
      <ol className="mt-4 space-y-2.5">
        {tracks.map((track, index) => {
          const isCurrent = index === currentIndex;
          const isTrackPlaying = isCurrent && isPlaying;
          return (
            <li key={track.id}>
              <button
                type="button"
                onClick={() => selectAndToggleTrack(index)}
                aria-label={
                  isTrackPlaying ? `Tạm dừng ${track.title}` : `Phát ${track.title}`
                }
                className={`flex min-h-[58px] w-full items-center gap-3 rounded-2xl border-2 px-3.5 py-2.5 text-left transition-colors ${
                  isCurrent
                    ? 'border-mint-strong bg-snow shadow-xs'
                    : 'border-mint/80 bg-snow/80 hover:bg-snow'
                }`}
              >
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-mint-board text-mint-ink">
                  {isTrackPlaying ? (
                    <Pause className="h-4 w-4" aria-hidden="true" />
                  ) : isCurrent ? (
                    <MusicNoteDoodle className="h-4.5 w-4.5" />
                  ) : (
                    <Play className="h-4 w-4" aria-hidden="true" />
                  )}
                </span>

                <span className="min-w-0 flex-1">
                  <span
                    className={`block truncate font-display text-base font-bold ${
                      isCurrent ? 'text-mint-ink' : 'text-ink'
                    }`}
                  >
                    {track.order}. {track.title}
                  </span>
                  <span className="block truncate text-[11px] font-medium text-ink-muted">
                    {track.note}
                  </span>
                </span>

                <span className="shrink-0 text-xs font-semibold tabular-nums text-ink-muted">
                  {formatDuration(track.durationSec)}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
