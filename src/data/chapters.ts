import type { WallSectionId, WallSectionMeta } from '../types/scrapbook';

export const WALL_META = {
  brandTitle: 'THE LITTLE BOOK OF US',
  welcomeTitle: 'Chào 10H17!',
  subtitle: 'Tường kỷ niệm của lớp mình',
  className: '10H17',
  welcomeNote:
    'Góc nhỏ để tụi mình xem lại những kỷ niệm be bé, và cũng là một món quà nhỏ thầy chuẩn bị, mong các bạn sẽ nhận nó nhé!',
} as const;

export const WALL_SECTIONS: WallSectionMeta[] = [
  {
    id: 'welcome',
    title: 'Chào 10H17!',
    shortNavLabel: 'Chào 10H17',
    viSummary: 'Góc nhật ký nhiều màu sắc dành riêng cho lớp 10H17.',
    stickerNote: 'lớp mình nè!',
    tone: 'sky',
  },
  {
    id: 'memories',
    title: 'Tường ảnh 10H17',
    shortNavLabel: 'Ảnh lớp',
    viSummary: 'Khung Polaroid rực rỡ chờ dán thật nhiều ảnh lớp mình.',
    stickerNote: 'cười lên nào!',
    tone: 'candy',
  },
  {
    id: 'letter',
    title: 'Một lá thư gửi các bạn',
    shortNavLabel: 'Thư gửi bạn',
    viSummary: 'Chạm vào phong bì xinh để mở lá thư viết cho 10H17.',
    stickerNote: 'thư tay nè',
    tone: 'peach',
  },
  {
    id: 'tarot',
    title: 'Một lá bài dành cho bạn',
    shortNavLabel: 'Lá bài',
    viSummary: 'Giới thiệu bộ bài Rider-Waite-Smith 78 lá & khung rút thử.',
    stickerNote: 'thử vận may',
    tone: 'lavender',
  },
  {
    id: 'playlist',
    title: 'Giai điệu của chúng ta',
    shortNavLabel: 'Giai điệu',
    viSummary: 'Nhấn Phát bất cứ lúc nào để nghe giai điệu nhẹ nhàng.',
    stickerNote: 'bấm là phát!',
    tone: 'mint',
  },
  {
    id: 'voices',
    title: 'Điều muốn nói',
    shortNavLabel: 'Điều muốn nói',
    viSummary: 'Góc góp ý riêng tư, chờ gắn liên kết Google Biểu mẫu.',
    stickerNote: 'nói nhỏ thôi',
    tone: 'butter',
  },
  {
    id: 'guestbook',
    title: 'Lưu lại một lời thương',
    shortNavLabel: 'Lời thương',
    viSummary: 'Gửi lời nhắn đáng yêu — sẽ được duyệt trước khi lên tường.',
    stickerNote: 'yêu thương!',
    tone: 'candy',
  },
];

export const WALL_SECTION_MAP: Record<WallSectionId, WallSectionMeta> = WALL_SECTIONS.reduce(
  (acc, section) => {
    acc[section.id] = section;
    return acc;
  },
  {} as Record<WallSectionId, WallSectionMeta>,
);
