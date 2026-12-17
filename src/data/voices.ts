import type { VoicesConfig } from '../types/scrapbook';

export const VOICES_CONFIG: VoicesConfig = {
  embedUrl: '',
  formUrl: '',
  highlights: [
    {
      title: 'Gửi thật kín đáo',
      note: 'Chỉ để tụi mình lắng nghe góp ý, không hiện lên tường đâu nha.',
      tone: 'butter',
    },
    {
      title: 'Không cần đăng nhập',
      note: 'Thoải mái chia sẻ mà không cần tài khoản hay thông tin cá nhân.',
      tone: 'peach',
    },
  ],
  setupSteps: [
    'Mở Google Biểu mẫu (Google Forms) và tạo biểu mẫu góp ý (tắt thu thập email nếu muốn ẩn danh).',
    'Nhấn nút Gửi → chọn mục Nhúng (< >) và chép đường dẫn biểu mẫu.',
    'Dán đường dẫn vào phần cấu hình của mục Điều muốn nói để hiện biểu mẫu ngay tại đây.',
  ],
};
