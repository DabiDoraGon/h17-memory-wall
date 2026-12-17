import type { PastelTone } from '../types/scrapbook';
import { TONE_STYLES } from '../utils/tones';

interface OrnamentProps {
  className?: string;
}

export function SmileySticker({ className = 'w-6 h-6' }: OrnamentProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <circle cx="16" cy="16" r="13" fill="#FFF0A6" stroke="#1F2437" strokeWidth="1.8" />
      <circle cx="10.2" cy="17" r="1.8" fill="#FF9EC5" />
      <circle cx="21.8" cy="17" r="1.8" fill="#FF9EC5" />
      <circle cx="11.5" cy="13.5" r="1.4" fill="#1F2437" />
      <circle cx="20.5" cy="13.5" r="1.4" fill="#1F2437" />
      <path
        d="M11 19.2C12.4 22.2 19.6 22.2 21 19.2"
        stroke="#1F2437"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SparkleStar({ className = 'w-5 h-5' }: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M14 2.8L16.9 9.7L24.2 10.4L18.7 15.2L20.3 22.5L14 18.7L7.7 22.5L9.3 15.2L3.8 10.4L11.1 9.7L14 2.8Z"
        fill="#FFF0A6"
      />
    </svg>
  );
}

export function CrescentMoon({ className = 'w-5 h-5' }: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M19.2 5.2A9.2 9.2 0 1 0 22.6 19.8A7.2 7.2 0 0 1 19.2 5.2Z"
        fill="#FFF0A6"
      />
    </svg>
  );
}

export function DaisyDoodle({ className = 'w-6 h-6' }: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="#1F2437"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <circle cx="16" cy="7.5" r="4" fill="#FFCCE1" />
      <circle cx="16" cy="24.5" r="4" fill="#FFCCE1" />
      <circle cx="7.5" cy="16" r="4" fill="#BFE6FF" />
      <circle cx="24.5" cy="16" r="4" fill="#BFE6FF" />
      <circle cx="10" cy="10" r="3.6" fill="#E0D1FF" />
      <circle cx="22" cy="10" r="3.6" fill="#BDEFD8" />
      <circle cx="10" cy="22" r="3.6" fill="#FFD6B8" />
      <circle cx="22" cy="22" r="3.6" fill="#E0D1FF" />
      <circle cx="16" cy="16" r="4.6" fill="#FFF0A6" />
    </svg>
  );
}

export function HeartSticker({ className = 'w-5 h-5' }: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M14 23C13.3 22.3 4.5 16.4 4.5 10.2C4.5 7.2 6.8 5 9.6 5C11.5 5 13 6 14 7.6C15 6 16.5 5 18.4 5C21.2 5 23.5 7.2 23.5 10.2C23.5 16.4 14.7 22.3 14 23Z"
        fill="#FFCCE1"
      />
    </svg>
  );
}

export function MusicNoteDoodle({ className = 'w-5 h-5' }: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M11 19V7.5L22 5.5V17" />
      <circle cx="8.5" cy="19.5" r="3" fill="#BDEFD8" />
      <circle cx="19.5" cy="17.5" r="3" fill="#FFCCE1" />
    </svg>
  );
}

export function PaperPlaneDoodle({ className = 'w-7 h-7' }: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 36 28"
      fill="none"
      stroke="#1F2437"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M32 4L4 13L13 17L26 8.5L16 19L23 23L32 4Z" fill="#BFE6FF" />
      <path d="M13 17L14.5 23.5L18.5 20.5" fill="#FFF0A6" />
    </svg>
  );
}

export function CameraDoodle({ className = 'w-11 h-11' }: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="#1F2437"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="6" y="13" width="36" height="25" rx="6" fill="#FFFFFF" />
      <path d="M16 13L18.5 8.5H29.5L32 13" fill="#FFF0A6" />
      <circle cx="24" cy="25.5" r="7.5" fill="#BFE6FF" />
      <circle cx="24" cy="25.5" r="3.2" fill="#FFFFFF" />
      <circle cx="35.5" cy="18.5" r="2" fill="#FF9EC5" stroke="none" />
    </svg>
  );
}

interface WashiTapeProps {
  tone?: PastelTone;
  className?: string;
}

export function WashiTape({ tone = 'candy', className = '' }: WashiTapeProps) {
  return (
    <span
      aria-hidden="true"
      className={`washi-tape pointer-events-none block h-5 w-20 ${TONE_STYLES[tone].tape} ${className}`}
    />
  );
}
