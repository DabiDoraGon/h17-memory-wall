import type { PastelTone } from '../types/scrapbook';

interface ToneClasses {
  tape: string;
  board: string;
  sticky: string;
  mat: string;
  badge: string;
  accentText: string;
  buttonActive: string;
}

export const TONE_STYLES: Record<PastelTone, ToneClasses> = {
  candy: {
    tape: 'bg-candy-tape/95',
    board: 'bg-candy-board border-candy-border',
    sticky: 'bg-candy/65 border-candy-border',
    mat: 'bg-candy/55',
    badge: 'bg-candy text-candy-ink',
    accentText: 'text-candy-ink',
    buttonActive: 'bg-candy-strong text-white shadow-sm',
  },
  peach: {
    tape: 'bg-peach-tape/95',
    board: 'bg-peach-board border-peach-border',
    sticky: 'bg-peach/65 border-peach-border',
    mat: 'bg-peach/55',
    badge: 'bg-peach text-peach-ink',
    accentText: 'text-peach-ink',
    buttonActive: 'bg-peach-strong text-white shadow-sm',
  },
  butter: {
    tape: 'bg-butter-tape/95',
    board: 'bg-butter-board border-butter-border',
    sticky: 'bg-butter/85 border-butter-border',
    mat: 'bg-butter/75',
    badge: 'bg-butter text-butter-ink',
    accentText: 'text-butter-ink',
    buttonActive: 'bg-butter-strong text-white shadow-sm',
  },
  mint: {
    tape: 'bg-mint-tape/95',
    board: 'bg-mint-board border-mint-border',
    sticky: 'bg-mint/65 border-mint-border',
    mat: 'bg-mint/60',
    badge: 'bg-mint text-mint-ink',
    accentText: 'text-mint-ink',
    buttonActive: 'bg-mint-strong text-white shadow-sm',
  },
  sky: {
    tape: 'bg-sky-tape/95',
    board: 'bg-sky-board border-sky-border',
    sticky: 'bg-sky/65 border-sky-border',
    mat: 'bg-sky/60',
    badge: 'bg-sky text-sky-ink',
    accentText: 'text-sky-ink',
    buttonActive: 'bg-sky-strong text-white shadow-sm',
  },
  lavender: {
    tape: 'bg-lavender-tape/95',
    board: 'bg-lavender-board border-lavender-border',
    sticky: 'bg-lavender/70 border-lavender-border',
    mat: 'bg-lavender/65',
    badge: 'bg-lavender text-lavender-ink',
    accentText: 'text-lavender-ink',
    buttonActive: 'bg-lavender-strong text-white shadow-sm',
  },
};
