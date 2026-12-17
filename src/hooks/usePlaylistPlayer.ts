import { useCallback, useEffect, useRef, useState } from 'react';
import type { MelodyPresetId, PlaylistTrack } from '../types/scrapbook';
import { clampNumber } from '../utils/time';

/**
 * Các dãy tần số hợp âm hộp nhạc dịu nhẹ dùng cho bản nhạc mẫu.
 * Chỉ được khởi tạo khi người dùng chủ động nhấn nút Phát — không bao giờ tự động phát.
 */
const MELODY_PRESETS: Record<MelodyPresetId, number[][]> = {
  dawn: [
    [349.23, 440.0, 523.25],
    [329.63, 440.0, 659.25],
    [293.66, 349.23, 523.25],
    [349.23, 440.0, 587.33],
    [233.08, 349.23, 440.0],
    [293.66, 349.23, 523.25],
    [261.63, 329.63, 440.0],
    [261.63, 392.0, 523.25],
  ],
  afterschool: [
    [261.63, 329.63, 493.88],
    [329.63, 392.0, 523.25],
    [220.0, 329.63, 392.0],
    [261.63, 392.0, 523.25],
    [349.23, 440.0, 523.25],
    [329.63, 440.0, 587.33],
    [293.66, 392.0, 493.88],
    [246.94, 392.0, 523.25],
  ],
  rainy: [
    [311.13, 392.0, 587.33],
    [293.66, 392.0, 523.25],
    [261.63, 311.13, 466.16],
    [311.13, 392.0, 523.25],
    [207.65, 311.13, 392.0],
    [261.63, 392.0, 466.16],
    [233.08, 349.23, 466.16],
    [293.66, 349.23, 523.25],
  ],
  starlight: [
    [293.66, 369.99, 554.37],
    [369.99, 440.0, 587.33],
    [246.94, 369.99, 440.0],
    [293.66, 440.0, 554.37],
    [392.0, 493.88, 587.33],
    [369.99, 493.88, 659.25],
    [220.0, 329.63, 440.0],
    [277.18, 369.99, 493.88],
  ],
};

function createAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') {
    return null;
  }
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) {
    return null;
  }
  try {
    return new AudioCtx();
  } catch {
    return null;
  }
}

export interface PlaylistPlayerState {
  tracks: readonly PlaylistTrack[];
  currentIndex: number;
  currentTrack: PlaylistTrack;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  isMuted: boolean;
  togglePlay: () => void;
  pause: () => void;
  selectAndToggleTrack: (index: number) => void;
  nextTrack: () => void;
  prevTrack: () => void;
  seek: (nextSeconds: number) => void;
  setVolume: (nextVolume: number) => void;
  toggleMute: () => void;
}

export function usePlaylistPlayer(tracks: readonly PlaylistTrack[]): PlaylistPlayerState {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(tracks[0]?.durationSec ?? 24);
  const [volume, setVolumeState] = useState(0.7);
  const [isMuted, setIsMuted] = useState(false);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const chordTimerRef = useRef<number | null>(null);
  const tickTimerRef = useRef<number | null>(null);
  const chordStepRef = useRef(0);
  const elapsedRef = useRef(0);

  const currentTrack = tracks[currentIndex] ?? tracks[0];

  const stopSynthTimers = useCallback(() => {
    if (chordTimerRef.current !== null) {
      window.clearInterval(chordTimerRef.current);
      chordTimerRef.current = null;
    }
    if (tickTimerRef.current !== null) {
      window.clearInterval(tickTimerRef.current);
      tickTimerRef.current = null;
    }
  }, []);

  const stopHtmlAudio = useCallback(() => {
    const el = audioElRef.current;
    if (el) {
      el.pause();
    }
  }, []);

  const triggerChord = useCallback((preset: MelodyPresetId) => {
    const ctx = audioCtxRef.current;
    const master = masterGainRef.current;
    if (!ctx || !master || ctx.state !== 'running') {
      return;
    }
    const sequence = MELODY_PRESETS[preset];
    const chord = sequence[chordStepRef.current % sequence.length];
    chordStepRef.current += 1;

    const now = ctx.currentTime;
    chord.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const noteGain = ctx.createGain();
      osc.type = idx === 2 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.09);

      const start = now + idx * 0.09;
      noteGain.gain.setValueAtTime(0.0001, start);
      noteGain.gain.linearRampToValueAtTime(idx === 0 ? 0.12 : 0.075, start + 0.08);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, start + 1.45);

      osc.connect(noteGain);
      noteGain.connect(master);
      osc.start(start);
      osc.stop(start + 1.5);
    });
  }, []);

  const startPlaybackForTrack = useCallback(
    (track: PlaylistTrack, startOffsetSec: number, effectiveVolume: number) => {
      stopSynthTimers();
      stopHtmlAudio();

      if (track.audioSrc) {
        if (!audioElRef.current) {
          audioElRef.current = new Audio();
          audioElRef.current.preload = 'metadata';
        }
        const el = audioElRef.current;
        if (!el.src.endsWith(track.audioSrc)) {
          el.src = track.audioSrc;
        }
        el.currentTime = startOffsetSec;
        el.volume = effectiveVolume;
        el.onloadedmetadata = () => {
          if (Number.isFinite(el.duration) && el.duration > 0) {
            setDuration(el.duration);
          }
        };
        el.ontimeupdate = () => {
          elapsedRef.current = el.currentTime;
          setCurrentTime(el.currentTime);
        };
        el.onended = () => {
          elapsedRef.current = 0;
          setCurrentTime(0);
          setIsPlaying(false);
        };
        void el.play().catch(() => {
          setIsPlaying(false);
        });
        return;
      }

      if (!audioCtxRef.current) {
        const ctx = createAudioContext();
        if (ctx) {
          const master = ctx.createGain();
          master.gain.setValueAtTime(effectiveVolume * 0.4, ctx.currentTime);
          master.connect(ctx.destination);
          audioCtxRef.current = ctx;
          masterGainRef.current = master;
        }
      }

      if (audioCtxRef.current && audioCtxRef.current.state === 'suspended') {
        void audioCtxRef.current.resume().catch(() => {});
      }

      chordStepRef.current = Math.floor(startOffsetSec / 1.5);
      triggerChord(track.melodyPreset);
      chordTimerRef.current = window.setInterval(() => {
        triggerChord(track.melodyPreset);
      }, 1500);

      tickTimerRef.current = window.setInterval(() => {
        const next = elapsedRef.current + 0.25;
        if (next >= track.durationSec) {
          elapsedRef.current = 0;
          chordStepRef.current = 0;
          setCurrentTime(0);
        } else {
          elapsedRef.current = next;
          setCurrentTime(next);
        }
      }, 250);
    },
    [stopHtmlAudio, stopSynthTimers, triggerChord],
  );

  useEffect(() => {
    const effective = isMuted ? 0 : volume;
    if (masterGainRef.current && audioCtxRef.current) {
      masterGainRef.current.gain.setValueAtTime(effective * 0.4, audioCtxRef.current.currentTime);
    }
    if (audioElRef.current) {
      audioElRef.current.volume = effective;
    }
  }, [volume, isMuted]);

  useEffect(() => {
    return () => {
      stopSynthTimers();
      stopHtmlAudio();
      if (audioCtxRef.current) {
        void audioCtxRef.current.close().catch(() => {});
      }
    };
  }, [stopHtmlAudio, stopSynthTimers]);

  const pause = useCallback(() => {
    stopSynthTimers();
    stopHtmlAudio();
    setIsPlaying(false);
  }, [stopHtmlAudio, stopSynthTimers]);

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      pause();
      return;
    }
    setIsPlaying(true);
    setDuration(currentTrack.durationSec);
    startPlaybackForTrack(currentTrack, elapsedRef.current, isMuted ? 0 : volume);
  }, [currentTrack, isMuted, isPlaying, pause, startPlaybackForTrack, volume]);

  const selectAndToggleTrack = useCallback(
    (index: number) => {
      const target = tracks[index];
      if (!target) {
        return;
      }
      if (index === currentIndex) {
        togglePlay();
        return;
      }
      elapsedRef.current = 0;
      setCurrentIndex(index);
      setCurrentTime(0);
      setDuration(target.durationSec);
      setIsPlaying(true);
      startPlaybackForTrack(target, 0, isMuted ? 0 : volume);
    },
    [currentIndex, isMuted, startPlaybackForTrack, togglePlay, tracks, volume],
  );

  const switchTrackPreservingState = useCallback(
    (delta: number) => {
      const nextIndex = (currentIndex + delta + tracks.length) % tracks.length;
      const target = tracks[nextIndex];
      elapsedRef.current = 0;
      setCurrentIndex(nextIndex);
      setCurrentTime(0);
      setDuration(target.durationSec);
      if (isPlaying) {
        startPlaybackForTrack(target, 0, isMuted ? 0 : volume);
      } else {
        stopSynthTimers();
        stopHtmlAudio();
      }
    },
    [currentIndex, isMuted, isPlaying, startPlaybackForTrack, stopHtmlAudio, stopSynthTimers, tracks, volume],
  );

  const nextTrack = useCallback(() => switchTrackPreservingState(1), [switchTrackPreservingState]);
  const prevTrack = useCallback(() => switchTrackPreservingState(-1), [switchTrackPreservingState]);

  const seek = useCallback(
    (nextSeconds: number) => {
      const clamped = clampNumber(nextSeconds, 0, duration);
      elapsedRef.current = clamped;
      chordStepRef.current = Math.floor(clamped / 1.5);
      setCurrentTime(clamped);
      if (audioElRef.current && currentTrack.audioSrc) {
        audioElRef.current.currentTime = clamped;
      }
    },
    [currentTrack.audioSrc, duration],
  );

  const setVolume = useCallback((nextVolume: number) => {
    const clamped = clampNumber(nextVolume, 0, 1);
    setVolumeState(clamped);
    if (clamped > 0) {
      setIsMuted(false);
    }
  }, []);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => !prev);
  }, []);

  return {
    tracks,
    currentIndex,
    currentTrack,
    isPlaying,
    currentTime,
    duration,
    volume,
    isMuted,
    togglePlay,
    pause,
    selectAndToggleTrack,
    nextTrack,
    prevTrack,
    seek,
    setVolume,
    toggleMute,
  };
}
