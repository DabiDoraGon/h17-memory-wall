import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { X } from 'lucide-react';
import { getSecretArcanaDesign } from '../data/secretArcana';
import { SECRET_ARCANA_READINGS } from '../data/secretArcanaReadings';
import type { SecretArcanaId, SecretArcanaOrientation } from '../types/secretArcana';
import { SecretArcanaCard } from './SecretArcanaCard';

export function SecretRevealOverlay({
  open,
  orientation,
  onClose,
  cardId = 'memories',
  tarotBackSrc,
  biasThemeSrc,
}: {
  open: boolean;
  orientation: SecretArcanaOrientation;
  onClose: () => void;
  cardId?: SecretArcanaId;
  tarotBackSrc?: string;
  biasThemeSrc?: string;
}) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const skipButtonRef = useRef<HTMLButtonElement | null>(null);
  const exploreButtonRef = useRef<HTMLButtonElement | null>(null);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const [phase, setPhase] = useState<'summoning' | 'flipping' | 'revealed' | 'explored'>(
    'summoning',
  );
  const [biasFlipSkipped, setBiasFlipSkipped] = useState(false);
  const timersRef = useRef<number[]>([]);
  const biasAudioRef = useRef<HTMLAudioElement | null>(null);
  const biasFadeRef = useRef<number[]>([]);
  const biasVolumeRef = useRef(0.7);
  const [biasAudioStatus, setBiasAudioStatus] = useState<
    'idle' | 'ready' | 'playing' | 'paused' | 'blocked' | 'error'
  >('idle');
  const [biasAudioError, setBiasAudioError] = useState('');
  const [biasVolume, setBiasVolume] = useState(0.7);

  useEffect(() => {
    if (!open) {
      return;
    }

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setPhase('summoning');
    setBiasFlipSkipped(false);
    closeButtonRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const inertedElements: Array<{ element: HTMLElement; wasInert: boolean }> = [];
    let activeAncestor: HTMLElement | null = overlayRef.current;
    while (
      activeAncestor?.parentElement &&
      activeAncestor.parentElement !== document.body
    ) {
      const parent = activeAncestor.parentElement;
      for (const sibling of Array.from(parent.children)) {
        if (sibling !== activeAncestor && sibling instanceof HTMLElement) {
          inertedElements.push({ element: sibling, wasInert: sibling.inert });
          sibling.inert = true;
        }
      }
      activeAncestor = parent;
    }

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (!prefersReducedMotion) {
      if (cardId === 'bias') {
        timersRef.current.push(
          window.setTimeout(() => setPhase('flipping'), 3000),
          window.setTimeout(() => setPhase('revealed'), 5000),
        );
      } else {
        timersRef.current.push(
          window.setTimeout(
            () => setPhase('revealed'),
            cardId === 'growth' ? 5800 : cardId === 'lesson' ? 5200 : 3800,
          ),
        );
      }
    } else {
      setPhase('revealed');
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      if (event.key === 'Tab') {
        const dialog = overlayRef.current;
        const focusableElements = dialog
          ? Array.from(
              dialog.querySelectorAll<HTMLElement>(
                'button:not([disabled]), input:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
              ),
            ).filter((element) => element.getClientRects().length > 0)
          : [];
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        if (!firstElement || !lastElement) {
          event.preventDefault();
        } else if (
          event.shiftKey &&
          (document.activeElement === firstElement || !dialog?.contains(document.activeElement))
        ) {
          event.preventDefault();
          lastElement.focus();
        } else if (
          !event.shiftKey &&
          (document.activeElement === lastElement || !dialog?.contains(document.activeElement))
        ) {
          event.preventDefault();
          firstElement.focus();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      timersRef.current.forEach((timer) => window.clearTimeout(timer));
      timersRef.current = [];
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      for (const { element, wasInert } of inertedElements.reverse()) {
        element.inert = wasInert;
      }
      const biasAudio = biasAudioRef.current;
      if (biasAudio) {
        biasAudio.pause();
        try {
          biasAudio.currentTime = 0;
        } catch {
          // Ignore seek cleanup errors for unloaded media.
        }
        biasAudio.src = '';
        biasAudio.load();
        biasAudioRef.current = null;
      }
      biasFadeRef.current.forEach((timer) => window.clearInterval(timer));
      biasFadeRef.current = [];
      const previousFocus = previousFocusRef.current;
      if (
        previousFocus &&
        previousFocus !== document.body &&
        previousFocus.isConnected &&
        !previousFocus.matches(':disabled')
      ) {
        previousFocus.focus();
      } else {
        document.querySelector<HTMLElement>('[data-testid="tarot-secret-draw"]')?.focus();
      }
    };
  }, [open, onClose]);

  useEffect(() => {
    if (open && phase === 'revealed') {
      exploreButtonRef.current?.focus();
    }
  }, [open, phase]);

  useEffect(() => {
    if (!open || cardId !== 'bias' || !biasThemeSrc) {
      return;
    }
    if (!biasAudioRef.current) {
      const audio = new Audio(biasThemeSrc);
      audio.preload = 'metadata';
      audio.volume = biasVolumeRef.current;
      biasAudioRef.current = audio;
    }
  }, [open, cardId, biasThemeSrc]);

  useEffect(() => {
    if (!open || cardId !== 'bias') {
      return;
    }
    if (phase !== 'revealed') {
      return;
    }

    const audio = biasAudioRef.current;
    if (!audio) {
      return;
    }

    const startFromBiasPoint = () => {
      const duration = Number.isFinite(audio.duration) ? audio.duration : 0;
      if (duration > 0 && duration < 50) {
        setBiasAudioStatus('error');
        setBiasAudioError('File piano chưa đủ 50 giây.');
        return;
      }
      try {
        audio.currentTime = 50;
      } catch {
        setBiasAudioStatus('error');
        setBiasAudioError('Không thể mở đúng điểm phát nhạc.');
        return;
      }
      audio.volume = 0;
      const playPromise = audio.play();
      if (playPromise) {
        playPromise
          .then(() => {
            setBiasAudioStatus('playing');
            setBiasAudioError('');
            biasFadeRef.current.forEach((timer) => window.clearInterval(timer));
            biasFadeRef.current = [];
            const targetVolume = biasVolumeRef.current;
            const fadeTimer = window.setInterval(() => {
              audio.volume = Math.min(targetVolume, audio.volume + 0.08);
              if (audio.volume >= targetVolume) {
                window.clearInterval(fadeTimer);
              }
            }, 150);
            biasFadeRef.current.push(fadeTimer);
          })
          .catch(() => {
            setBiasAudioStatus('blocked');
            setBiasAudioError('Nhấn phát lại để bắt đầu piano.');
          });
      }
    };

    if (audio.readyState >= 1) {
      startFromBiasPoint();
    } else {
      const handleReady = () => startFromBiasPoint();
      const handleError = () => {
        setBiasAudioStatus('error');
        setBiasAudioError('Không thể đọc file piano.');
      };
      audio.addEventListener('loadedmetadata', handleReady, { once: true });
      audio.addEventListener('error', handleError, { once: true });
      audio.load();
      return () => {
        audio.removeEventListener('loadedmetadata', handleReady);
        audio.removeEventListener('error', handleError);
      };
    }
  }, [open, cardId, phase]);

  useEffect(() => {
    if (open) {
      return;
    }
    const audio = biasAudioRef.current;
    if (audio) {
      audio.pause();
      try {
        audio.currentTime = 0;
      } catch {
        // Ignore seek cleanup errors for unloaded media.
      }
      audio.src = '';
      audio.load();
      biasAudioRef.current = null;
    }
  }, [open]);

  if (!open) {
    return null;
  }

  const skipAnimation = () => {
    timersRef.current.forEach((timer) => window.clearTimeout(timer));
    timersRef.current = [];
    setBiasFlipSkipped(true);
    setPhase('revealed');
  };

  const toggleBiasAudio = () => {
    const audio = biasAudioRef.current;
    if (!audio) {
      return;
    }
    if (audio.paused) {
      const duration = Number.isFinite(audio.duration) ? audio.duration : 0;
      if (duration > 0 && duration < 50) {
        setBiasAudioStatus('error');
        setBiasAudioError('File piano chưa đủ 50 giây.');
        return;
      }
      if (audio.currentTime < 50 || audio.currentTime >= duration) {
        try {
          audio.currentTime = 50;
        } catch {
          setBiasAudioStatus('error');
          setBiasAudioError('Không thể mở đúng điểm phát nhạc.');
          return;
        }
      }
      audio.volume = biasVolumeRef.current;
      audio.play()
        .then(() => {
          setBiasAudioStatus('playing');
          setBiasAudioError('');
        })
        .catch(() => {
          setBiasAudioStatus('blocked');
          setBiasAudioError('Nhấn phát lại để bắt đầu piano.');
        });
    } else {
      audio.pause();
      setBiasAudioStatus('paused');
    }
  };

  const handleBiasVolume = (volume: number) => {
    biasVolumeRef.current = volume;
    setBiasVolume(volume);
    if (biasAudioRef.current) {
      biasAudioRef.current.volume = volume;
    }
  };

  const hasRevealed = phase === 'revealed' || phase === 'explored';
  const isExplored = phase === 'explored';
  const design = getSecretArcanaDesign(cardId);
  const { meaning, teacherMessage: message } = SECRET_ARCANA_READINGS[cardId];

  return (
    <div
      ref={overlayRef}
      className="secret-reveal-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={hasRevealed ? `${design.title} · Secret Arcana` : 'Đang mở một lá bài bí mật'}
      data-phase={phase}
      data-secret-card={cardId}
    >
      <div className="secret-reveal-backdrop" aria-hidden="true" />
      <div className="secret-reveal-light" aria-hidden="true" />
      {cardId === 'lesson' && (
        <div className="secret-lesson-ripples" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      )}
      {cardId === 'growth' && (
        <div className="secret-growth-reveal-seed" aria-hidden="true">
          <span className="secret-growth-reveal-seed-core" />
          <span className="secret-growth-reveal-sprout" />
          <span className="secret-growth-reveal-roots" />
          <span className="secret-growth-reveal-bloom" />
        </div>
      )}
      <div className="secret-reveal-dust" aria-hidden="true">
        {Array.from({ length: 18 }, (_, index) => (
          <span key={index} style={{ '--dust-index': index } as CSSProperties} />
        ))}
      </div>

      <div className="secret-reveal-controls">
        {(phase === 'summoning' || phase === 'flipping') && (
          <button
            ref={skipButtonRef}
            type="button"
            className="secret-reveal-control"
            onClick={skipAnimation}
          >
            Bỏ qua hoạt ảnh
          </button>
        )}
        <button
          ref={closeButtonRef}
          type="button"
          className="secret-reveal-control secret-reveal-close"
          onClick={onClose}
          aria-label="Đóng màn hình Secret Arcana"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <div className="secret-reveal-stage">
        {cardId === 'bias' ? (
          <div
            className={`secret-bias-reveal-flip ${phase === 'summoning' ? '' : 'is-flipped'}`}
            style={biasFlipSkipped ? { transitionDuration: '0ms' } : undefined}
          >
            <div className="secret-bias-reveal-face secret-bias-reveal-back">
              {tarotBackSrc ? (
                <img src={tarotBackSrc} alt="" referrerPolicy="no-referrer" />
              ) : (
                <div className="secret-bias-reveal-back-fallback" aria-hidden="true" />
              )}
            </div>
            <div
              className="secret-bias-reveal-face secret-bias-reveal-front"
              aria-hidden={!hasRevealed}
            >
              <SecretArcanaCard cardId="bias" orientation="upright" />
            </div>
          </div>
        ) : (
          <div className={`secret-reveal-card-flip ${isExplored ? 'is-flipped' : ''}`}>
            <div className="secret-reveal-card-face secret-reveal-card-front">
              <SecretArcanaCard cardId={cardId} orientation={orientation} />
            </div>
            <div className="secret-reveal-card-face secret-reveal-card-back">
              <div className="secret-reveal-interpretation">
                <span className="secret-reveal-secret-label">SECRET ARCANA</span>
                <h2 id={`secret-${cardId}-reveal-title`}>{design.title}</h2>
                <p className="secret-reveal-subtitle">{design.subtitle}</p>
                {design.message && (
                  <p className="secret-reveal-message">{design.message}</p>
                )}
                <p className="secret-reveal-meaning">{meaning}</p>
                <blockquote>{message}</blockquote>
                <span className="secret-reveal-orientation">
                  {orientation.toUpperCase()}
                </span>
              </div>
            </div>
          </div>
        )}
        {cardId === 'bias' && isExplored && (
          <div className="secret-bias-explore-panel">
            <span className="secret-reveal-secret-label">SECRET ARCANA</span>
            <h2>THE BIAS</h2>
            <p>A LITTLE EXCEPTION.</p>
            <p className="secret-reveal-meaning">{meaning}</p>
            <blockquote>{message}</blockquote>
          </div>
        )}

        {hasRevealed && (
          <div className="secret-reveal-announcement">
            {!isExplored && (
              <>
                <span className="secret-reveal-secret-label">SECRET ARCANA</span>
                <h2>{design.title}</h2>
                <p>{design.subtitle}</p>
                {design.message && <p className="secret-reveal-message">{design.message}</p>}
              </>
            )}
            {!isExplored ? (
              <button
                ref={exploreButtonRef}
                type="button"
                className="secret-reveal-explore"
                onClick={() => setPhase('explored')}
              >
                {cardId === 'bias' ? 'KHÁM PHÁ BÍ MẬT' : 'Khám phá lá bài'}
              </button>
            ) : (
              <button
                ref={exploreButtonRef}
                type="button"
                className="secret-reveal-explore"
                onClick={() => setPhase('revealed')}
              >
                Xem mặt bài
              </button>
            )}
          </div>
        )}
      </div>
      {cardId === 'bias' && hasRevealed && (
        <div className="bias-theme-player" aria-label="Trình phát piano THE BIAS">
          <div className="bias-theme-player-copy">
            <span className="bias-theme-note" aria-hidden="true">♪</span>
            <div>
              <strong>Bias – Thầy Thanh Huy</strong>
              <small>{biasAudioError || (biasAudioStatus === 'playing' ? 'Đang phát' : biasAudioStatus === 'paused' ? 'Đã tạm dừng' : 'A little exception ♡')}</small>
            </div>
          </div>
          <button type="button" onClick={toggleBiasAudio} aria-label={biasAudioStatus === 'playing' ? 'Tạm dừng piano' : 'Phát piano'}>
            {biasAudioStatus === 'playing' ? 'Ⅱ' : '▶'}
          </button>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={biasVolume}
            onChange={(event) => handleBiasVolume(Number(event.target.value))}
            aria-label="Âm lượng piano Bias"
          />
        </div>
      )}
    </div>
  );
}
