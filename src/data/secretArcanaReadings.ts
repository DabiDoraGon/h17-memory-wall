import type { SecretArcanaId } from '../types/secretArcana';

export interface SecretArcanaReading {
  meaning: string;
  teacherMessage: string;
}

export const SECRET_ARCANA_READINGS: Readonly<Record<SecretArcanaId, SecretArcanaReading>> = {
  teacher: {
    meaning: 'Sự hướng dẫn, lòng kiên nhẫn và một người tin vào khả năng trưởng thành của bạn.',
    teacherMessage: 'Không cần phải có ngay mọi câu trả lời. Hãy mạnh dạn hỏi, học từ điều chưa biết và nhớ rằng nhờ giúp đỡ cũng là một cách tiến bộ.',
  },
  student: {
    meaning: 'Tinh thần học hỏi, sự tò mò và hành trình khám phá con đường của riêng mình.',
    teacherMessage: 'Bạn không cần đi nhanh hơn ai cả. Hãy giữ sự tò mò, thử điều mới và xem mỗi lần vấp váp là một phần bình thường của quá trình học.',
  },
  memories: {
    meaning: 'Ký ức, hoài niệm, tình bạn, những khoảnh khắc đáng trân trọng và sự kết nối với những người từng đồng hành.',
    teacherMessage: 'Có thể một ngày nào đó, các bạn sẽ chẳng còn nhớ rõ hôm nay mình đã học bài gì, đã làm bài kiểm tra được bao nhiêu điểm. Nhưng thầy mong các bạn vẫn nhớ những tiếng cười, những người bạn, những lần cùng nhau vui buồn và cả những điều tưởng chừng rất đỗi bình thường. Vì đôi khi, chính những điều bình thường ấy lại là những kỷ niệm đẹp nhất.',
  },
  parents: {
    meaning: 'Gia đình, tình yêu vô điều kiện, sự hy sinh, lòng biết ơn và cảm giác được chở che.',
    teacherMessage: 'Có thể đôi khi các bạn thấy bố mẹ thật khó hiểu, đôi khi những lời nhắc nhở khiến các bạn cảm thấy phiền lòng. Nhưng hãy nhớ rằng, có những người luôn âm thầm lo lắng cho bạn, mong bạn trưởng thành và hạnh phúc hơn mỗi ngày. Đừng ngại nói lời yêu thương, đừng đợi đến một dịp đặc biệt mới dành thời gian cho gia đình nhé. Bởi có một điều rất đáng quý: dù ngoài kia bạn có lớn lên, có đi xa đến đâu, vẫn luôn có một mái nhà mong bạn trở về.',
  },
  lesson: {
    meaning: 'Tri thức, trải nghiệm, sự nhận thức, trưởng thành và những bài học quý giá trong cuộc sống.',
    teacherMessage: 'Không phải lúc nào mọi chuyện cũng diễn ra như các bạn mong muốn. Sẽ có những lần các bạn mắc sai lầm, thất bại, thất vọng hay cảm thấy mình chưa đủ tốt. Nhưng đừng vì thế mà vội vàng phủ nhận bản thân nhé. Mỗi trải nghiệm đều có điều đáng để học hỏi, mỗi lần vấp ngã đều có thể giúp chúng ta trưởng thành hơn. Đừng chỉ cố gắng để trở thành người giỏi nhất, hãy cố gắng để trở thành người tốt hơn chính mình của ngày hôm qua. Và nhớ rằng, các bạn không cần phải biết hết mọi thứ ngay hôm nay đâu!',
  },
  growth: {
    meaning: 'Sự trưởng thành, phát triển bản thân, kiên trì, thay đổi và hành trình khám phá chính mình.',
    teacherMessage: 'Các bạn biết không, không phải cái cây nào cũng lớn lên với tốc độ giống nhau. Có cây nhanh chóng vươn cao, có cây cần rất nhiều thời gian để bén rễ và phát triển. Con người cũng vậy thôi. Đừng quá vội vàng so sánh bản thân với người khác, cũng đừng buồn vì mình chưa làm được điều gì đó. Hãy cứ học hỏi, trải nghiệm, sửa chữa những thiếu sót và cố gắng từng ngày. Chỉ cần hôm nay các bạn tốt hơn chính mình của ngày hôm qua một chút, vậy đã là một sự trưởng thành đáng quý rồi. Hãy cho bản thân thời gian để lớn lên nhé!',
  },
  bias: {
    meaning: 'Một ngoại lệ nhỏ trong tình cảm. Sự gắn bó, yêu thương và những dấu ấn đặc biệt mà một tập thể học trò để lại trong hành trình của người thầy.',
    teacherMessage: 'Thầy biết rằng một người giáo viên phải luôn công bằng với tất cả học sinh của mình. Thầy cũng hiểu rằng tình cảm không thể là lý do để đối xử khác biệt hay dành cho ai những đặc quyền không công bằng.\n\nNhưng nếu được phép giữ lại một chút thiên vị trong lòng, có lẽ thầy sẽ dành nó cho H17.\n\nKhông phải vì các bạn hoàn hảo, cũng chẳng phải vì các bạn luôn ngoan hay luôn giỏi, mà bởi các bạn đã xuất hiện trong một khoảng thời gian rất đặc biệt của thầy – những học sinh đầu tiên, những kỷ niệm đầu tiên và một phần thanh xuân đầu tiên trong hành trình làm giáo viên của thầy.\n\nCó thể sau này thầy sẽ gặp thêm rất nhiều lớp học, rất nhiều học sinh và có thêm nhiều kỷ niệm đẹp. Nhưng H17 vẫn sẽ có một vị trí rất riêng mà không lớp nào có thể thay thế.\n\nNếu đây là một sự thiên vị, thì có lẽ thầy xin giữ nó ở nơi này, trong một góc nhỏ của trái tim, chứ không bao giờ để nó ảnh hưởng đến sự công bằng mà các bạn xứng đáng được nhận.\n\nCảm ơn vì đã trở thành một phần rất đẹp trong hành trình của thầy.\n\nH17 – một ngoại lệ nhỏ mà thầy sẽ luôn trân trọng.\n\nThương các bạn,\n\nThầy Huy ♡',
  },
};
