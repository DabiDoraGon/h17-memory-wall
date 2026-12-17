import { useState, type FormEvent } from 'react';
import { AlertCircle, Info } from 'lucide-react';
import { WALL_SECTION_MAP } from '../data/chapters';
import {
  APPROVED_GUESTBOOK_ENTRIES,
  GUESTBOOK_LIMITS,
  GUESTBOOK_POLICY,
} from '../data/guestbook';
import type { PastelTone } from '../types/scrapbook';
import { validateGuestbookDraft } from '../utils/guestbook';
import { TONE_STYLES } from '../utils/tones';
import { HeartSticker, WashiTape } from './ScrapbookOrnaments';
import { WallSectionHeader } from './WallSectionHeader';

const EMPTY_NOTE_SLOTS: Array<{ id: string; label: string; tone: PastelTone; tilt: string }> = [
  { id: 'slot-1', label: 'Giấy note #01', tone: 'butter', tilt: 'tilt-left-sm' },
  { id: 'slot-2', label: 'Giấy note #02', tone: 'mint', tilt: 'tilt-right-sm' },
  { id: 'slot-3', label: 'Giấy note #03', tone: 'sky', tilt: 'tilt-right-xs' },
  { id: 'slot-4', label: 'Giấy note #04', tone: 'lavender', tilt: 'tilt-left-xs' },
];

export function GuestbookView() {
  const [senderName, setSenderName] = useState('');
  const [message, setMessage] = useState('');
  const [nameError, setNameError] = useState<string | undefined>(undefined);
  const [messageError, setMessageError] = useState<string | undefined>(undefined);
  const [checkedWithoutSaving, setCheckedWithoutSaving] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateGuestbookDraft({ senderName, message });
    setNameError(validation.nameError);
    setMessageError(validation.messageError);

    if (!validation.isValid) {
      setCheckedWithoutSaving(false);
      return;
    }

    // Không giả vờ lưu trữ hay thêm lời nhắn vào danh sách công khai.
    setCheckedWithoutSaving(true);
  };

  const handleClear = () => {
    setSenderName('');
    setMessage('');
    setNameError(undefined);
    setMessageError(undefined);
    setCheckedWithoutSaving(false);
  };

  const trimmedLength = message.trim().length;

  return (
    <section
      id="guestbook"
      aria-labelledby="guestbook-heading"
      className="scroll-mt-28 rounded-3xl border-2 border-candy-border bg-candy-board p-5 diary-board sm:p-6"
    >
      <WallSectionHeader section={WALL_SECTION_MAP.guestbook} />

      <div className="flex items-baseline justify-between gap-3">
        <p className="text-xs leading-relaxed text-ink-soft">{GUESTBOOK_POLICY.intro}</p>
        <span
          data-testid="guestbook-count"
          className="shrink-0 text-xs font-extrabold tabular-nums text-candy-ink"
        >
          {APPROVED_GUESTBOOK_ENTRIES.length} lời nhắn
        </span>
      </div>

      {APPROVED_GUESTBOOK_ENTRIES.length === 0 ? (
        <div className="mt-5 grid grid-cols-2 gap-3.5">
          {EMPTY_NOTE_SLOTS.map((slot) => (
            <div
              key={slot.id}
              className={`relative flex min-h-[118px] flex-col items-center justify-center rounded-xl border-2 px-3 py-4 text-center sticky-note ${
                TONE_STYLES[slot.tone].sticky
              } ${slot.tilt}`}
            >
              <WashiTape
                tone={slot.tone}
                className="absolute -top-2 left-1/2 h-3.5 w-12 -translate-x-1/2"
              />
              <HeartSticker className="h-5 w-5 text-candy-ink" />
              <p className="mt-1.5 font-hand text-lg leading-tight text-ink">{slot.label}</p>
              <p className="text-[11px] font-medium text-ink-soft">Chờ lời thương gửi về</p>
            </div>
          ))}
        </div>
      ) : (
        <ul className="mt-5 grid grid-cols-1 gap-3.5">
          {APPROVED_GUESTBOOK_ENTRIES.map((entry) => (
            <li
              key={entry.id}
              className="rounded-2xl border-2 border-line bg-snow p-4 sticky-note"
            >
              <p className="text-sm leading-relaxed text-ink">{entry.message}</p>
              <p className="mt-2 text-xs text-ink-muted">
                {entry.senderName} · {entry.dateLabel}
              </p>
            </li>
          ))}
        </ul>
      )}

      {/* Honest placeholder form */}
      <div className="mt-6 rounded-2xl border-2 border-line bg-snow p-4 sm:p-5">
        <h3 className="font-display text-lg font-extrabold text-ink">
          Viết lời thương (biểu mẫu minh họa)
        </h3>
        <p className="mt-1 text-xs font-medium text-ink-muted">
          {GUESTBOOK_POLICY.prototypeWarning}
        </p>

        <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-4">
          <div>
            <label htmlFor="guestbook-name" className="block text-xs font-bold text-ink">
              Tên hoặc biệt danh (không bắt buộc)
            </label>
            <input
              id="guestbook-name"
              type="text"
              value={senderName}
              onChange={(event) => {
                setSenderName(event.target.value);
                setCheckedWithoutSaving(false);
                if (nameError) {
                  setNameError(undefined);
                }
              }}
              placeholder="Ví dụ: Một bạn lớp 10H17"
              aria-invalid={Boolean(nameError)}
              aria-describedby={nameError ? 'guestbook-name-error' : undefined}
              className="mt-1.5 min-h-[44px] w-full rounded-2xl border-2 border-line bg-paper px-3.5 py-2 text-sm text-ink placeholder:text-ink-muted/75 focus:border-candy-border"
            />
            {nameError && (
              <p
                id="guestbook-name-error"
                className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-candy-ink"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{nameError}</span>
              </p>
            )}
          </div>

          <div>
            <div className="flex items-baseline justify-between gap-2">
              <label
                htmlFor="guestbook-message"
                className="block text-xs font-bold text-ink"
              >
                Lời nhắn gửi 10H17
              </label>
              <span
                className={`text-xs font-semibold tabular-nums ${
                  trimmedLength > GUESTBOOK_LIMITS.maxMessageLength
                    ? 'text-candy-ink'
                    : 'text-ink-muted'
                }`}
              >
                {trimmedLength} / {GUESTBOOK_LIMITS.maxMessageLength}
              </span>
            </div>
            <textarea
              id="guestbook-message"
              rows={4}
              value={message}
              onChange={(event) => {
                setMessage(event.target.value);
                setCheckedWithoutSaving(false);
                if (messageError) {
                  setMessageError(undefined);
                }
              }}
              placeholder="Gõ thử vài dòng dễ thương (chưa lưu dữ liệu)..."
              aria-invalid={Boolean(messageError)}
              aria-describedby={messageError ? 'guestbook-message-error' : undefined}
              className="mt-1.5 w-full resize-y rounded-2xl border-2 border-line bg-paper px-3.5 py-2.5 text-sm leading-relaxed text-ink placeholder:text-ink-muted/75 focus:border-candy-border"
            />
            {messageError && (
              <p
                id="guestbook-message-error"
                className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-candy-ink"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{messageError}</span>
              </p>
            )}
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            <button
              type="submit"
              className="inline-flex min-h-[46px] flex-1 items-center justify-center rounded-2xl bg-candy-strong px-5 py-2.5 font-display text-sm font-extrabold text-white transition-opacity hover:opacity-95"
            >
              Gửi thử (chưa lưu)
            </button>
            {(senderName || message || checkedWithoutSaving) && (
              <button
                type="button"
                onClick={handleClear}
                className="inline-flex min-h-[44px] items-center justify-center rounded-2xl border-2 border-line bg-paper px-4 py-2 text-xs font-bold text-ink-soft transition-colors hover:border-candy-border hover:text-ink"
              >
                Xóa nội dung
              </button>
            )}
          </div>
        </form>

        {checkedWithoutSaving && (
          <div
            role="status"
            aria-live="polite"
            className="mt-4 flex items-start gap-2.5 rounded-2xl border-2 border-peach-border bg-peach-board p-3.5 text-left"
          >
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-peach-ink" aria-hidden="true" />
            <div className="space-y-0.5 text-xs leading-relaxed text-ink">
              <p className="font-bold">Chưa gửi đi và chưa lưu trữ lời nhắn.</p>
              <p className="text-ink-soft">
                Biểu mẫu chỉ minh họa giao diện tĩnh; danh sách trên tường vẫn giữ nguyên{' '}
                <span className="font-semibold tabular-nums">
                  {APPROVED_GUESTBOOK_ENTRIES.length}
                </span>{' '}
                lời nhắn.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
