export type WallSectionId =
  | 'welcome'
  | 'memories'
  | 'letter'
  | 'tarot'
  | 'playlist'
  | 'voices'
  | 'guestbook';

export type PastelTone = 'candy' | 'peach' | 'butter' | 'mint' | 'sky' | 'lavender';

export interface WallSectionMeta {
  id: WallSectionId;
  title: string;
  shortNavLabel: string;
  viSummary: string;
  stickerNote: string;
  tone: PastelTone;
}

export interface MemoryCollection {
  id: string;
  name: string;
  shortName: string;
  tone: PastelTone;
}

export interface MemoryItem {
  id: string;
  slotNumber: string;
  collectionId: string;
  collectionLabel: string;
  titlePlaceholder: string;
  captionPlaceholder: string;
  datePlaceholder: string;
  suggestedFilePath: string;
  tone: PastelTone;
  tiltClass: 'tilt-left-sm' | 'tilt-right-sm' | 'tilt-left-xs' | 'tilt-right-xs';
  /** Thay đường dẫn ảnh thật (ví dụ: './photos/memory-01.jpg') khi đã có ảnh lớp 10H17. */
  imageSrc?: string;
  altText: string;
}

export interface LetterContent {
  recipientLabel: string;
  senderLabel: string;
  stampLabel: string;
  datePlaceholder: string;
  placeholderNotice: string;
  salutation: string;
  paragraphs: string[];
  closing: string;
  signaturePlaceholder: string;
}

export type TarotSpreadMode = 1 | 2 | 3;

export type TarotOrientation = 'upright' | 'reversed';

export interface TarotInterpretation {
  nameEn: string;
  meaning: string;
  teacherMessage: string;
  complete: true;
}

export interface TarotCard {
  id: string;
  nameEn: string;
  nameVi: string;
  arcana: 'major' | 'minor';
  group: string;
  upright: TarotInterpretation;
  reversed: TarotInterpretation;
}

export interface TarotSelectedCard {
  cardId: string;
  orientation: TarotOrientation;
}

export interface VoicesConfig {
  /** Dán URL nhúng Google Forms (dạng .../viewform?embedded=true) khi sẵn sàng. */
  embedUrl: string;
  /** Dán URL mở trực tiếp Google Forms khi sẵn sàng. */
  formUrl: string;
  highlights: Array<{
    title: string;
    note: string;
    tone: PastelTone;
  }>;
  setupSteps: string[];
}

export type MelodyPresetId = 'dawn' | 'starlight' | 'rainy' | 'afterschool';

export interface PlaylistTrack {
  id: string;
  order: string;
  title: string;
  artistPlaceholder: string;
  note: string;
  durationSec: number;
  melodyPreset: MelodyPresetId;
  /** Dán đường dẫn tệp âm thanh thật (ví dụ: './audio/track-01.mp3') để thay âm thanh mẫu. */
  audioSrc?: string;
}

export interface GuestbookDraft {
  senderName: string;
  message: string;
}

export interface GuestbookValidationResult {
  isValid: boolean;
  nameError?: string;
  messageError?: string;
}

export interface ApprovedGuestbookEntry {
  id: string;
  senderName: string;
  message: string;
  dateLabel: string;
}
