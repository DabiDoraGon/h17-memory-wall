import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { X } from 'lucide-react';
import { getSecretArcanaDesign } from '../data/secretArcana';
import type { SecretArcanaId, SecretArcanaOrientation } from '../types/secretArcana';
import { SecretArcanaCard } from './SecretArcanaCard';

const MEMORIES_MEANING =
  'Ký ức, hoài niệm, tình bạn, những khoảnh khắc đáng trân trọng và sự kết nối với những người từng đồng hành.';

const MEMORIES_MESSAGE =
  'Có thể một ngày nào đó, các bạn sẽ chẳng còn nhớ rõ hôm nay mình đã học bài gì, đã làm bài kiểm tra được bao nhiêu điểm. Nhưng thầy mong các bạn vẫn nhớ những tiếng cười, những người bạn, những lần cùng nhau vui buồn và cả những điều tưởng chừng rất đỗi bình thường. Vì đôi khi, chính những điều bình thường ấy lại là những kỷ niệm đẹp nhất của tuổi trẻ.';

const PARENTS_MEANING =
  'Gia đình, tình yêu vô điều kiện, sự hy sinh, lòng biết ơn và cảm giác được chở che.';

const PARENTS_MESSAGE =
  'Có thể đôi khi các bạn thấy bố mẹ thật khó hiểu, đôi khi những lời nhắc nhở khiến các bạn cảm thấy phiền lòng. Nhưng hãy nhớ rằng, có những người luôn âm thầm lo lắng cho bạn, mong bạn trưởng thành và hạnh phúc hơn mỗi ngày. Đừng ngại nói lời yêu thương, đừng đợi đến một dịp đặc biệt mới dành thời gian cho gia đình nhé. Bởi có một điều rất đáng quý: dù ngoài kia bạn có lớn lên, có đi xa đến đâu, vẫn luôn có một mái nhà mong bạn trở về.';

const LESSON_MEANING =
  'Tri thức, trải nghiệm, sự nhận thức, trưởng thành và những bài học quý giá trong cuộc sống.';

const LESSON_MESSAGE =
  'Không phải lúc nào mọi chuyện cũng diễn ra như các bạn mong muốn. Sẽ có những lần các bạn mắc sai lầm, thất bại, thất vọng hay cảm thấy mình chưa đủ tốt. Nhưng đừng vì thế mà vội vàng phủ nhận bản thân nhé. Mỗi trải nghiệm đều có điều đáng để học hỏi, mỗi lần vấp ngã đều có thể giúp chúng ta trưởng thành hơn. Đừng chỉ cố gắng để trở thành người giỏi nhất, hãy cố gắng để trở thành người tốt hơn chính mình của ngày hôm qua. Và nhớ rằng, các bạn không cần phải biết hết mọi thứ ngay hôm nay đâu!';

const GROWTH_MEANING =
  'Sự trưởng thành, phát triển bản thân, kiên trì, thay đổi và hành trình khám phá chính mình.';

const GROWTH_MESSAGE =
  'Các bạn biết không, không phải cái cây nào cũng lớn lên với tốc độ giống nhau. Có cây nhanh chóng vươn cao, có cây cần rất nhiều thời gian để bén rễ và phát triển. Con người cũng vậy thôi. Đừng quá vội vàng so sánh bản thân với người khác, cũng đừng buồn vì mình chưa làm được điều gì đó. Hãy cứ học hỏi, trải nghiệm, sửa chữa những thiếu sót và cố gắng từng ngày. Chỉ cần hôm nay các bạn tốt hơn chính mình của ngày hôm qua một chút, vậy đã là một sự trưởng thành đáng quý rồi. Hãy cho bản thân thời gian để lớn lên nhé!';

const BIAS_MEANING =
  'Một ngoại lệ nhỏ trong tình cảm. Sự gắn bó, yêu thương và những dấu ấn đặc biệt mà một tập thể học trò để lại trong hành trình của người thầy.';

const BIAS_MESSAGE =
  'Thầy biết rằng một người giáo viên phải luôn công bằng với tất cả học sinh của mình. Thầy cũng hiểu rằng tình cảm không thể là lý do để đối xử khác biệt hay dành cho ai những đặc quyền không công bằng.\n\nNhưng nếu được phép giữ lại một chút thiên vị trong lòng, có lẽ thầy sẽ dành nó cho H17.\n\nKhông phải vì các bạn hoàn hảo, cũng chẳng phải vì các bạn luôn ngoan hay luôn giỏi, mà bởi các bạn đã xuất hiện trong một khoảng thời gian rất đặc biệt của thầy – những học sinh đầu tiên, những kỷ niệm đầu tiên và một phần thanh xuân đầu tiên trong hành trình làm giáo viên của thầy.\n\nCó thể sau này thầy sẽ gặp thêm rất nhiều lớp học, rất nhiều học sinh và có thêm nhiều kỷ niệm đẹp. Nhưng H17 vẫn sẽ có một vị trí rất riêng mà không lớp nào có thể thay thế.\n\nNếu đây là một sự thiên vị, thì có lẽ thầy xin giữ nó ở nơi này, trong một góc nhỏ của trái tim, chứ không bao giờ để nó ảnh hưởng đến sự công bằng mà các bạn xứng đáng được nhận.\n\nCảm ơn vì đã trở thành một phần rất đẹp trong hành trình của thầy.\n\nH17 – một ngoại lệ nhỏ mà thầy sẽ luôn trân trọng.\n\nThương các bạn,\n\nThầy Huy ♡';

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
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const [phase, setPhase] = useState<'summoning' | 'revealed' | 'explored'>(
    'summoning',
  );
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
    closeButtonRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const mainContent = document.getElementById('main-content');
    mainContent?.setAttribute('inert', '');

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (!prefersReducedMotion) {
      timersRef.current.push(
        window.setTimeout(
          () => setPhase('revealed'),
          cardId === 'bias' ? 5200 : cardId === 'growth' ? 5800 : cardId === 'lesson' ? 5200 : 3800,
        ),
      );
    } else {
      setPhase('revealed');
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      timersRef.current.forEach((timer) => window.clearTimeout(timer));
      timersRef.current = [];
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      mainContent?.removeAttribute('inert');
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
      previousFocusRef.current?.focus();
    };
  }, [open, onClose]);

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

  const hasRevealed = phase !== 'summoning';
  const isExplored = phase === 'explored';
  const design = getSecretArcanaDesign(cardId);
  const meaning =
    cardId === 'parents'
      ? PARENTS_MEANING
      : cardId === 'lesson'
        ? LESSON_MEANING
        : cardId === 'growth'
          ? GROWTH_MEANING
          : cardId === 'bias'
            ? BIAS_MEANING
            : MEMORIES_MEANING;
  const message =
    cardId === 'parents'
      ? PARENTS_MESSAGE
      : cardId === 'lesson'
        ? LESSON_MESSAGE
        : cardId === 'growth'
          ? GROWTH_MESSAGE
          : cardId === 'bias'
            ? BIAS_MESSAGE
            : MEMORIES_MESSAGE;

  return (
    <div
      className="secret-reveal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby={`secret-${cardId}-reveal-title`}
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
        {phase === 'summoning' && (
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
          >
            <div className="secret-bias-reveal-face secret-bias-reveal-back">
              {tarotBackSrc ? (
                <img src={tarotBackSrc} alt="" referrerPolicy="no-referrer" />
              ) : (
                <div className="secret-bias-reveal-back-fallback" aria-hidden="true" />
              )}
            </div>
            <div className="secret-bias-reveal-face secret-bias-reveal-front">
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
            <p className="secret-reveal-meaning">{BIAS_MEANING}</p>
            <blockquote>{BIAS_MESSAGE}</blockquote>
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
                type="button"
                className="secret-reveal-explore"
                onClick={() => setPhase('explored')}
              >
                {cardId === 'bias' ? 'KHÁM PHÁ BÍ MẬT' : 'Khám phá lá bài'}
              </button>
            ) : (
              <button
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
