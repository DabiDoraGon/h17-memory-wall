import type { WallSectionId } from '../types/scrapbook';

export const WALL_SECTION_IDS: readonly WallSectionId[] = [
  'welcome',
  'memories',
  'letter',
  'tarot',
  'playlist',
  'voices',
  'guestbook',
];

const VALID_SECTIONS: ReadonlySet<WallSectionId> = new Set(WALL_SECTION_IDS);

export function isWallSectionId(value: string): value is WallSectionId {
  return VALID_SECTIONS.has(value as WallSectionId);
}

export function resolveSectionFromHash(hash: string): WallSectionId | null {
  const normalized = hash
    .replace(/^#/, '')
    .split('?')[0]
    .replace(/^\/+|\/+$/g, '')
    .trim()
    .toLowerCase();

  if (normalized === 'index' || normalized === 'contents' || normalized === 'muc-luc') {
    return 'memories';
  }
  if (isWallSectionId(normalized)) {
    return normalized;
  }
  return null;
}

export function toSectionHash(sectionId: WallSectionId): string {
  return `#${sectionId}`;
}
