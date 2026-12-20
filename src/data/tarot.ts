import type { TarotCard, TarotInterpretation } from '../types/scrapbook';

const PENDING_INTERPRETATION: TarotInterpretation = {
  meaning: 'Chưa hoàn thiện — chờ chủ dự án duyệt.',
  teacherMessage: 'Chưa hoàn thiện — chờ chủ dự án duyệt.',
  complete: false,
};

const MAJOR_ARCANA: ReadonlyArray<readonly [string, string]> = [
  ['The Fool', 'Kẻ Khờ'],
  ['The Magician', 'Nhà Ảo Thuật'],
  ['The High Priestess', 'Nữ Tư Tế Tối Cao'],
  ['The Empress', 'Hoàng Hậu'],
  ['The Emperor', 'Hoàng Đế'],
  ['The Hierophant', 'Giáo Hoàng'],
  ['The Lovers', 'Những Người Yêu Nhau'],
  ['The Chariot', 'Cỗ Xe'],
  ['Strength', 'Sức Mạnh'],
  ['The Hermit', 'Ẩn Sĩ'],
  ['Wheel of Fortune', 'Bánh Xe Số Phận'],
  ['Justice', 'Công Lý'],
  ['The Hanged Man', 'Người Treo Ngược'],
  ['Death', 'Cái Chết'],
  ['Temperance', 'Tiết Chế'],
  ['The Devil', 'Ác Quỷ'],
  ['The Tower', 'Tòa Tháp'],
  ['The Star', 'Ngôi Sao'],
  ['The Moon', 'Mặt Trăng'],
  ['The Sun', 'Mặt Trời'],
  ['Judgement', 'Phán Xét'],
  ['The World', 'Thế Giới'],
];

const MINOR_SUITS: ReadonlyArray<readonly [string, string]> = [
  ['Wands', 'Gậy'],
  ['Cups', 'Cốc'],
  ['Swords', 'Kiếm'],
  ['Pentacles', 'Tiền'],
];

const MINOR_RANKS: ReadonlyArray<readonly [string, string]> = [
  ['Ace', 'Át'],
  ['Two', 'Hai'],
  ['Three', 'Ba'],
  ['Four', 'Bốn'],
  ['Five', 'Năm'],
  ['Six', 'Sáu'],
  ['Seven', 'Bảy'],
  ['Eight', 'Tám'],
  ['Nine', 'Chín'],
  ['Ten', 'Mười'],
  ['Page', 'Tiểu Đồng'],
  ['Knight', 'Kỵ Sĩ'],
  ['Queen', 'Hoàng Hậu'],
  ['King', 'Vua'],
];

function createCard(
  id: string,
  nameEn: string,
  nameVi: string,
  arcana: TarotCard['arcana'],
  group: string,
): TarotCard {
  return {
    id,
    nameEn,
    nameVi,
    arcana,
    group,
    upright: PENDING_INTERPRETATION,
    reversed: PENDING_INTERPRETATION,
  };
}

export const TAROT_CARDS: TarotCard[] = [
  ...MAJOR_ARCANA.map(([nameEn, nameVi], index) =>
    createCard(`major-${index}`, nameEn, nameVi, 'major', 'Major Arcana'),
  ),
  ...MINOR_SUITS.flatMap(([suitEn, suitVi], suitIndex) =>
    MINOR_RANKS.map(([rankEn, rankVi], rankIndex) =>
      createCard(
        `minor-${suitIndex}-${rankIndex}`,
        `${rankEn} of ${suitEn}`,
        `${rankVi} ${suitVi}`,
        'minor',
        suitEn,
      ),
    ),
  ),
];

export const TAROT_DECK_SPECS = {
  totalCards: TAROT_CARDS.length,
  majorArcana: TAROT_CARDS.filter((card) => card.arcana === 'major').length,
  minorArcana: TAROT_CARDS.filter((card) => card.arcana === 'minor').length,
  totalInterpretations: TAROT_CARDS.length * 2,
  completedInterpretations: TAROT_CARDS.filter(
    (card) => card.upright.complete && card.reversed.complete,
  ).length,
} as const;

export const TAROT_STRUCTURE_GROUPS = [
  { name: 'Ẩn Chính', sub: 'Major Arcana', countLabel: `${TAROT_DECK_SPECS.majorArcana} lá` },
  { name: 'Ẩn Phụ', sub: 'Minor Arcana', countLabel: `${TAROT_DECK_SPECS.minorArcana} lá` },
] as const;
