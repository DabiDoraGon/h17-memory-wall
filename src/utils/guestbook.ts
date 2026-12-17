import { GUESTBOOK_LIMITS } from '../data/guestbook';
import type { GuestbookDraft, GuestbookValidationResult } from '../types/scrapbook';

export function validateGuestbookDraft(draft: GuestbookDraft): GuestbookValidationResult {
  const trimmedName = draft.senderName.trim();
  const trimmedMessage = draft.message.trim();

  let nameError: string | undefined;
  let messageError: string | undefined;

  if (trimmedName.length > GUESTBOOK_LIMITS.maxNameLength) {
    nameError = `Tên hoặc biệt danh tối đa ${GUESTBOOK_LIMITS.maxNameLength} ký tự.`;
  }

  if (trimmedMessage.length === 0) {
    messageError = 'Vui lòng nhập lời nhắn trước khi kiểm tra biểu mẫu.';
  } else if (trimmedMessage.length > GUESTBOOK_LIMITS.maxMessageLength) {
    messageError = `Lời nhắn tối đa ${GUESTBOOK_LIMITS.maxMessageLength} ký tự.`;
  }

  return {
    isValid: !nameError && !messageError,
    nameError,
    messageError,
  };
}
