import type { ApprovedGuestbookEntry } from '../types/scrapbook';

export const GUESTBOOK_LIMITS = {
  maxNameLength: 60,
  maxMessageLength: 400,
} as const;

export const GUESTBOOK_POLICY = {
  intro: 'Lời nhắn gửi về sẽ được xem xét trước khi hiện lên bảng để giữ không gian 10H17 luôn ấm áp.',
  prototypeWarning: 'Biểu mẫu minh họa — chưa gửi đi và không lưu nội dung bạn nhập.',
} as const;

/**
 * Danh sách lời nhắn đã duyệt (rỗng ở bản phác thảo đầu tiên).
 */
export const APPROVED_GUESTBOOK_ENTRIES: ApprovedGuestbookEntry[] = [];
