import { useState } from 'react';
import { ChevronDown, ChevronUp, ExternalLink, Lock } from 'lucide-react';
import { WALL_SECTION_MAP } from '../data/chapters';
import { VOICES_CONFIG } from '../data/voices';
import { TONE_STYLES } from '../utils/tones';
import { isSafeGoogleFormsUrl } from '../utils/voices';
import { WashiTape } from './ScrapbookOrnaments';
import { WallSectionHeader } from './WallSectionHeader';

export function VoicesView() {
  const [showGuide, setShowGuide] = useState(false);

  const hasValidEmbed = isSafeGoogleFormsUrl(VOICES_CONFIG.embedUrl);
  const hasValidLink = isSafeGoogleFormsUrl(VOICES_CONFIG.formUrl);

  return (
    <section
      id="voices"
      aria-labelledby="voices-heading"
      className="scroll-mt-28 rounded-3xl border-2 border-butter-border bg-butter-board p-5 diary-board sm:p-6"
    >
      <WallSectionHeader section={WALL_SECTION_MAP.voices} />

      {/* Playful tilted sticky notes */}
      <div className="grid grid-cols-2 gap-3">
        {VOICES_CONFIG.highlights.map((item, idx) => (
          <div
            key={item.title}
            className={`relative rounded-xl border-2 p-3.5 pt-4 sticky-note ${
              TONE_STYLES[item.tone].sticky
            } ${idx % 2 === 0 ? 'tilt-left-xs' : 'tilt-right-xs'}`}
          >
            <WashiTape
              tone={idx % 2 === 0 ? 'candy' : 'sky'}
              className="absolute -top-2 left-1/2 h-3.5 w-12 -translate-x-1/2"
            />
            <p className="font-hand text-lg leading-tight text-ink">{item.title}</p>
            <p className="mt-1 text-xs leading-snug text-ink-soft">{item.note}</p>
          </div>
        ))}
      </div>

      {/* Honest Google Forms placeholder box */}
      <div className="mt-5 rounded-2xl border-2 border-dashed border-butter-border bg-snow p-5 text-center">
        {hasValidEmbed ? (
          <iframe
            src={VOICES_CONFIG.embedUrl}
            title="Biểu mẫu góp ý riêng tư Điều muốn nói của lớp 10H17"
            className="h-[540px] w-full rounded-xl border-0"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        ) : (
          <>
            <Lock className="mx-auto h-6 w-6 text-butter-ink" aria-hidden="true" />
            <h3 className="mt-2 font-display text-lg font-extrabold text-ink">
              Khung chờ Google Biểu mẫu
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-ink-soft">
              Biểu mẫu góp ý riêng tư sẽ hiện ngay tại đây khi tụi mình gắn liên kết xong.
            </p>

            <div className="mt-4 flex flex-col gap-2.5">
              {hasValidLink ? (
                <a
                  href={VOICES_CONFIG.formUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-2xl bg-butter-strong px-4 py-2.5 font-display text-sm font-extrabold text-white transition-opacity hover:opacity-95"
                >
                  <span>Mở Google Biểu mẫu</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  className="inline-flex min-h-[44px] w-full cursor-not-allowed items-center justify-center rounded-2xl border-2 border-line bg-paper px-4 py-2 text-xs font-bold text-ink-muted"
                >
                  Chưa gắn liên kết biểu mẫu
                </button>
              )}

              <button
                type="button"
                aria-expanded={showGuide}
                aria-controls="voices-setup-guide"
                onClick={() => setShowGuide((prev) => !prev)}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 text-xs font-bold text-butter-ink underline decoration-butter-border underline-offset-4"
              >
                <span>{showGuide ? 'Thu gọn hướng dẫn' : 'Xem cách gắn biểu mẫu'}</span>
                {showGuide ? (
                  <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
            </div>

            {showGuide && (
              <ol
                id="voices-setup-guide"
                className="mt-3 space-y-2 border-t border-line-soft pt-3 text-left text-xs leading-relaxed text-ink-soft"
              >
                {VOICES_CONFIG.setupSteps.map((step, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="font-bold tabular-nums text-butter-ink">
                      {index + 1}.
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            )}
          </>
        )}
      </div>
    </section>
  );
}
