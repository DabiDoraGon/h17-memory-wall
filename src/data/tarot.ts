import type { TarotCard, TarotInterpretation } from '../types/scrapbook';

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

type InterpretationText = readonly [meaning: string, teacherMessage: string];

const MAJOR_INTERPRETATIONS: readonly [
  upright: InterpretationText,
  reversed: InterpretationText,
][] = [
  [
    ['Một khởi đầu mới đang mời bạn bước ra khỏi điều quen thuộc với sự tò mò và cởi mở.', 'Cứ thử từng bước nhỏ; bạn không cần biết hết con đường mới có thể bắt đầu.'],
    ['Sự bốc đồng hoặc thiếu chuẩn bị có thể khiến cơ hội trôi qua.', 'Trước khi quyết định, hãy hỏi điều gì cần chuẩn bị để bạn thấy an tâm hơn.'],
  ],
  [
    ['Bạn có sẵn nguồn lực và khả năng biến ý tưởng thành hành động.', 'Chọn một việc cụ thể và dùng tốt những gì bạn đang có.'],
    ['Bạn có thể đang nghi ngờ năng lực hoặc phân tán sức vào quá nhiều việc.', 'Thu nhỏ mục tiêu, nhờ góp ý và hoàn thành từng phần một.'],
  ],
  [
    ['Trực giác và sự lắng nghe bên trong đang giúp bạn hiểu điều chưa được nói ra.', 'Cho mình khoảng lặng để suy nghĩ trước khi vội tìm câu trả lời bên ngoài.'],
    ['Thông tin chưa rõ ràng có thể khiến bạn hiểu sai cảm xúc của mình.', 'Đừng ép mình phải kết luận ngay; hãy tìm thêm dữ kiện và người đáng tin để tâm sự.'],
  ],
  [
    ['Sự chăm sóc, sáng tạo và phát triển đang có chỗ để nảy nở.', 'Nuôi dưỡng điều bạn yêu quý, đồng thời dành sự dịu dàng ấy cho chính mình.'],
    ['Bạn có thể đang chăm lo cho mọi người mà quên nhu cầu của bản thân.', 'Nghỉ ngơi và đặt giới hạn cũng là cách quan tâm lâu dài.'],
  ],
  [
    ['Kỷ luật và ranh giới rõ ràng có thể tạo nên một nền tảng vững chắc.', 'Lập kế hoạch thực tế, nhưng vẫn chừa chỗ cho linh hoạt và lắng nghe.'],
    ['Sự cứng nhắc hoặc nhu cầu kiểm soát có thể làm bạn thêm căng thẳng.', 'Thử trao đổi thay vì áp đặt, và cho phép mình điều chỉnh kế hoạch.'],
  ],
  [
    ['Một người hướng dẫn, truyền thống hoặc môi trường học tập có thể đem lại định hướng.', 'Hãy học điều hữu ích, rồi tự suy nghĩ xem điều đó phù hợp với mình ra sao.'],
    ['Bạn có thể thấy những quy tắc cũ không còn phù hợp hoặc đang bó buộc mình.', 'Đặt câu hỏi một cách tôn trọng và tìm cách học phù hợp hơn với bạn.'],
  ],
  [
    ['Sự đồng điệu và một lựa chọn chân thành đang cần được vun đắp.', 'Hãy nói thật lòng, tôn trọng ranh giới và chọn điều phù hợp với giá trị của bạn.'],
    ['Do dự hoặc khác biệt trong giao tiếp có thể làm mối quan hệ chệch nhịp.', 'Lắng nghe cả mong muốn của mình lẫn người kia trước khi quyết định.'],
  ],
  [
    ['Bạn đang có động lực tiến về mục tiêu nhờ tập trung và tự chủ.', 'Chọn hướng đi rõ ràng; tiến đều quan trọng hơn cố chạy nhanh.'],
    ['Nhiều áp lực hoặc mục tiêu trái chiều có thể làm bạn mất phương hướng.', 'Tạm dừng, sắp xếp lại ưu tiên và nhờ hỗ trợ nếu đang quá tải.'],
  ],
  [
    ['Lòng can đảm dịu dàng giúp bạn kiên nhẫn trước thử thách.', 'Kiên trì không có nghĩa là phải chịu đựng một mình; hãy tìm sự hỗ trợ phù hợp.'],
    ['Mệt mỏi hoặc tự nghi ngờ có thể khiến bạn quên mất những gì mình đã vượt qua.', 'Đối xử tử tế với bản thân và bắt đầu lại bằng một việc vừa sức.'],
  ],
  [
    ['Khoảng lặng và sự suy ngẫm giúp bạn tìm ra câu trả lời của riêng mình.', 'Tách một chút thời gian để nghĩ, nhưng đừng ngại tìm người đồng hành khi cần.'],
    ['Bạn có thể thu mình quá lâu hoặc cảm thấy lạc lõng giữa nhiều suy nghĩ.', 'Chia sẻ với một người đáng tin; kết nối cũng là một phần của hành trình.'],
  ],
  [
    ['Hoàn cảnh đang chuyển động, mở ra cơ hội thích nghi và thử một hướng mới.', 'Tập trung vào điều bạn kiểm soát được và sẵn sàng điều chỉnh kế hoạch.'],
    ['Thay đổi ngoài dự tính có thể khiến bạn cảm thấy mất nhịp.', 'Đừng tự trách vì mọi thứ không theo kế hoạch; hãy chọn bước tiếp theo khả thi.'],
  ],
  [
    ['Sự công bằng, cân nhắc và trách nhiệm đang giúp bạn nhìn rõ lựa chọn.', 'Xem xét đủ thông tin và đối xử với mình công bằng như với người khác.'],
    ['Bạn có thể đang tự phán xét quá nặng hoặc bỏ qua một góc nhìn quan trọng.', 'Kiểm tra lại sự việc bình tĩnh và cho phép mình sửa sai, không phải tự kết tội.'],
  ],
  [
    ['Một góc nhìn mới có thể đến khi bạn chậm lại và chấp nhận đổi cách tiếp cận.', 'Tạm nghỉ để nhìn vấn đề từ phía khác; chờ đợi có chủ đích cũng là hành động.'],
    ['Bạn có thể đang mắc kẹt trong sự trì hoãn hoặc hy sinh mà không rõ lý do.', 'Hỏi mình điều gì thật sự cần thay đổi và chọn một bước nhỏ để tháo gỡ.'],
  ],
  [
    ['Một giai đoạn cũ đang khép lại để nhường chỗ cho sự đổi thay cần thiết.', 'Hãy buồn nếu cần, nhưng đừng xem kết thúc là bằng chứng rằng bạn thất bại.'],
    ['Bạn có thể đang níu điều đã qua vì chưa sẵn sàng đối diện thay đổi.', 'Đi chậm thôi; bắt đầu bằng việc gọi tên điều mình muốn giữ và điều cần buông.'],
  ],
  [
    ['Sự điều độ và kết hợp hài hòa giúp bạn tìm lại nhịp cân bằng.', 'Chia sức hợp lý giữa học tập, nghỉ ngơi và những người quan trọng.'],
    ['Bạn có thể đang quá cực đoan hoặc khó tìm nhịp sinh hoạt ổn định.', 'Điều chỉnh từng thói quen nhỏ thay vì yêu cầu bản thân thay đổi tất cả ngay lập tức.'],
  ],
  [
    ['Bạn đang nhận ra một thói quen hoặc sức ép đang hạn chế tự do lựa chọn.', 'Nhìn thẳng vào điều khiến mình mắc kẹt và tìm người đáng tin để cùng tháo gỡ.'],
    ['Một ràng buộc đang yếu đi, nhưng cảm giác tội lỗi có thể níu bạn lại.', 'Hãy nhớ rằng đặt giới hạn lành mạnh không khiến bạn trở thành người xấu.'],
  ],
  [
    ['Một nhận thức bất ngờ có thể làm lung lay điều không còn vững chắc.', 'Nếu kế hoạch đổi hướng, ưu tiên an toàn và dựng lại từng phần một.'],
    ['Bạn có thể đang né tránh một vấn đề cần được nhìn nhận.', 'Đối diện sự thật từng chút một; nhờ hỗ trợ là lựa chọn can đảm.'],
  ],
  [
    ['Hy vọng, sự hồi phục và niềm tin vào bản thân đang dần trở lại.', 'Giữ một điều khiến bạn có hy vọng và chăm sóc nó bằng hành động nhỏ mỗi ngày.'],
    ['Bạn có thể thấy nản lòng hoặc khó nhận ra tiến bộ của mình.', 'Đừng đòi bản thân phải ổn ngay; ghi nhận một điều nhỏ bạn đã làm được hôm nay.'],
  ],
  [
    ['Cảm xúc và trí tưởng tượng đang nhắc bạn chú ý đến điều còn mơ hồ.', 'Kiểm chứng thông tin và cho cảm xúc được hiện diện mà không để chúng quyết định tất cả.'],
    ['Nỗi lo hoặc hiểu lầm có thể đang làm mọi thứ rối hơn thực tế.', 'Tìm sự thật rõ ràng, ngủ nghỉ đủ và nói chuyện với người bạn tin tưởng.'],
  ],
  [
    ['Sự ấm áp, niềm vui và cảm giác được là chính mình đang được nuôi dưỡng.', 'Tận hưởng điều tốt đẹp và chia sẻ niềm vui mà không cần mọi thứ phải hoàn hảo.'],
    ['Bạn có thể đang cố tỏ ra ổn hoặc thấy mình chưa được nhìn nhận.', 'Cho phép mình nói thật cảm xúc và tìm một niềm vui giản dị để hồi sức.'],
  ],
  [
    ['Bạn đang có cơ hội nhìn lại, nhận ra mình đã trưởng thành và chọn bước tiếp.', 'Ghi nhận tiến bộ của mình; quá khứ là điều để học, không phải để mắc kẹt.'],
    ['Sự tự nghi ngờ có thể khiến bạn bỏ qua những thay đổi tích cực đã có.', 'Đừng cần một quyết định thật lớn ngay lúc này; hãy chọn điều gần với giá trị của bạn.'],
  ],
  [
    ['Một chặng đường đang dần hoàn tất, đem lại cảm giác hòa hợp và trọn vẹn.', 'Tự hào về điều đã làm được rồi nghỉ ngơi trước khi bắt đầu mục tiêu mới.'],
    ['Bạn có thể cảm thấy dang dở vì một việc chưa kết thúc như mong đợi.', 'Chia phần còn lại thành bước nhỏ và nhớ rằng tiến độ riêng của bạn vẫn có giá trị.'],
  ],
];

const MINOR_RANK_MEANINGS = [
  ['một khởi đầu hoặc cơ hội mới đang hé mở.', 'một lựa chọn cần được cân nhắc trước khi tiến xa.', 'những nỗ lực ban đầu bắt đầu hướng đến kết quả.', 'một nền tảng ổn định đang được hình thành.', 'va chạm lợi ích hoặc ý kiến khác nhau cần được xử lý.', 'sự sẻ chia và tiến bộ nhỏ đang được ghi nhận.', 'một thử thách đòi hỏi bạn giữ vững lập trường.', 'nhiều việc chuyển động nhanh và cần phối hợp.', 'sức bền đang được thử sau một chặng dài.', 'trách nhiệm dồn dập có thể làm bạn mệt.', 'sự tò mò mở ra một hướng khám phá mới.', 'năng lượng mạnh thúc đẩy bạn hành động nhanh.', 'sự tự tin và ấm áp giúp bạn tạo ảnh hưởng tích cực.', 'tầm nhìn cùng khả năng dẫn dắt đang trưởng thành.'],
  ['một cảm xúc hoặc kết nối mới đang có cơ hội nảy nở.', 'sự đồng điệu cần cả hai phía cùng vun đắp.', 'niềm vui được chia sẻ làm tình bạn thêm gắn bó.', 'một khoảng lặng giúp bạn nhận ra điều mình thật sự cần.', 'nỗi buồn hoặc hụt hẫng cần được thừa nhận.', 'một kỷ niệm đẹp gợi nhắc điều từng khiến bạn vui.', 'nhiều mong muốn cùng xuất hiện và cần phân biệt rõ.', 'một mối liên hệ hoặc thói quen cũ đang dần đổi khác.', 'sự hài lòng đến từ điều giản dị bạn đã kiên nhẫn xây dựng.', 'cảm giác đủ đầy có thể được tạo nên từ sự quan tâm chân thành.', 'sự nhạy cảm giúp bạn lắng nghe cảm xúc mới.', 'tình cảm nồng nhiệt khiến bạn muốn bày tỏ ngay.', 'lòng trắc ẩn giúp bạn ở bên người khác mà không phán xét.', 'sự chín chắn về cảm xúc giúp bạn giữ bình tĩnh khi quan tâm ai đó.'],
  ['một ý tưởng rõ ràng giúp bạn đặt mục tiêu hoặc nói điều cần nói.', 'cân nhắc hai hướng đi đang khiến bạn chưa thể quyết định.', 'trao đổi và phối hợp có thể giúp một kế hoạch tiến lên.', 'tạm dừng suy nghĩ giúp đầu óc hồi phục.', 'mâu thuẫn hoặc áp lực khiến bạn khó tập trung.', 'một giai đoạn khó khăn đang nhường chỗ cho góc nhìn sáng hơn.', 'quá nhiều thông tin làm bạn khó chọn điều đáng tin.', 'từng bước kiên trì có thể tháo nút thắt phức tạp.', 'lo lắng đang khuếch đại những điều chưa chắc xảy ra.', 'áp lực kéo dài cần được chia sẻ và giảm bớt.', 'ham học hỏi thôi thúc bạn đặt câu hỏi và tìm hiểu.', 'sự quyết liệt có thể giúp vượt chướng ngại nhưng cần suy xét.', 'sự sáng suốt kết hợp với lòng công bằng tạo nên quyết định tốt.', 'tư duy mạch lạc giúp bạn tổ chức một kế hoạch dài hạn.'],
  ['một nguồn lực hoặc cơ hội thực tế đang có thể bắt đầu.', 'một quyết định về tiền bạc, thời gian hay ưu tiên cần được cân nhắc.', 'hợp tác và chia sẻ kỹ năng có thể tạo kết quả bền vững.', 'sự an toàn khiến bạn muốn giữ chặt những gì đang có.', 'thiếu thốn hoặc so sánh đang làm bạn mất tự tin.', 'sự giúp đỡ và trao đổi công bằng có thể đem lại cân bằng.', 'một kết quả cần được bảo vệ bằng kế hoạch thực tế.', 'kiên trì rèn kỹ năng sẽ giúp bạn tiến bộ vững vàng.', 'nỗ lực đều đặn đang tích lũy thành thành quả đáng tin.', 'khối lượng công việc lớn cần được phân chia hợp lý.', 'một kỹ năng mới có thể trở thành nền móng hữu ích.', 'tham vọng thúc đẩy bạn theo đuổi mục tiêu dài hơi.', 'sự chăm chút và thực tế giúp bạn biến ý định thành kết quả.', 'trách nhiệm và tầm nhìn dài hạn đang được củng cố.'],
];

const MINOR_RANK_REVERSED_MEANINGS = [
  ['do dự đang làm một khởi đầu tốt bị trì hoãn.', 'thiếu kế hoạch khiến lựa chọn trở nên rối rắm.', 'nỗ lực chưa đồng đều làm tiến độ chậm lại.', 'sự thiếu ổn định khiến bạn khó cảm thấy yên tâm.', 'bất đồng dễ biến thành tranh cãi không cần thiết.', 'khó đón nhận sự giúp đỡ hoặc niềm vui từ người khác.', 'phòng thủ quá mức khiến bạn kiệt sức.', 'vội vàng dễ làm thông tin hoặc công việc bị bỏ sót.', 'căng thẳng kéo dài khiến bạn khó hồi phục.', 'ôm quá nhiều việc đang vượt quá sức của bạn.', 'ý tưởng nhiều nhưng thiếu tập trung để bắt đầu.', 'hấp tấp có thể dẫn đến quyết định thiếu cân nhắc.', 'thiếu tự tin làm bạn ngại thể hiện thế mạnh.', 'kiểm soát quá chặt khiến tập thể khó hợp tác.'],
  ['cảm xúc bị nén lại khiến kết nối mới khó thành hình.', 'lệch nhịp hoặc thiếu chia sẻ làm quan hệ mất cân bằng.', 'hiểu lầm nhỏ có thể làm niềm vui chung giảm đi.', 'thu mình quá lâu khiến cảm xúc bị trì trệ.', 'nỗi buồn cũ chưa được chăm sóc đang quay lại.', 'hoài niệm khiến bạn khó sống với hiện tại.', 'mơ mộng nhiều làm bạn khó nhận ra mong muốn thật.', 'chia xa hoặc thay đổi khiến bạn cần thời gian thích nghi.', 'so sánh khiến bạn không nhận ra điều mình đang có.', 'kỳ vọng hoàn hảo làm niềm vui trở nên xa vời.', 'nhạy cảm quá mức khiến bạn dễ hiểu sai tín hiệu.', 'cảm xúc bốc đồng có thể làm lời nói đi quá xa.', 'mệt mỏi khiến bạn khó đặt ranh giới khi quan tâm người khác.', 'lý trí bị bỏ qua khiến cảm xúc tích tụ và bùng lên.'],
  ['sự bối rối làm thông điệp hoặc mục tiêu thiếu rõ ràng.', 'né quyết định khiến bạn mắc kẹt giữa hai lựa chọn.', 'phối hợp chưa tốt đang khiến kế hoạch mất đà.', 'suy nghĩ liên tục mà không nghỉ làm bạn thêm mệt.', 'xung đột có thể để lại lời nói khiến đôi bên tổn thương.', 'bám vào chuyện cũ khiến bạn khó bước tiếp.', 'ngờ vực hoặc tin sai làm bạn khó nhìn đúng vấn đề.', 'cảm giác bất lực có thể đến từ việc chưa chia nhỏ vấn đề.', 'lo âu làm giấc ngủ và sự tập trung bị ảnh hưởng.', 'kiệt sức là lời nhắc cần giảm tải, không phải cố thêm.', 'thiếu kinh nghiệm khiến bạn dễ kết luận vội.', 'tranh đấu bằng lời nói có thể khiến vấn đề lớn hơn.', 'sự lạnh lùng hoặc xét nét làm người khác khó mở lòng.', 'cứng nhắc trong suy nghĩ cản trở phương án mới.'],
  ['chậm trễ khiến cơ hội thực tế chưa thể phát triển.', 'thiếu cân nhắc khiến thời gian hoặc tiền bạc bị phân tán.', 'làm việc một mình khiến kỹ năng khó được phát huy.', 'sợ thiếu thốn khiến bạn giữ lại cả điều không còn cần.', 'lo lắng về nguồn lực làm bạn ngại nhờ giúp đỡ.', 'cho đi hoặc nhận lại thiếu cân bằng khiến bạn hụt sức.', 'kết quả chưa như mong muốn khiến bạn muốn bỏ cuộc.', 'thiếu kiên nhẫn làm quá trình rèn luyện đứt quãng.', 'làm quá sức khiến thành quả không còn đem lại niềm vui.', 'trách nhiệm vượt khả năng đang cần được sắp xếp lại.', 'xao nhãng khiến một kỹ năng mới chưa kịp thành thói quen.', 'tham vọng thiếu nghỉ ngơi làm bạn dễ mất động lực.', 'cầu toàn khiến việc chăm chút trở thành áp lực.', 'nguyên tắc quá cứng làm kế hoạch khó thích ứng.'],
];

const MINOR_RANK_ADVICE = [
  ['Hãy thử bắt đầu bằng một hành động vừa sức.', 'Liệt kê điều quan trọng và chọn một ưu tiên trước.', 'Chia mục tiêu thành mốc nhỏ để thấy tiến triển.', 'Tạo thói quen đơn giản giúp bạn giữ nhịp.', 'Tập trung giải quyết vấn đề thay vì thắng cuộc tranh luận.', 'Ghi nhận sự tiến bộ và chia sẻ niềm vui.', 'Giữ vững điều quan trọng nhưng vẫn tiếp nhận góp ý.', 'Sắp xếp thứ tự và kiểm tra thông tin trước khi làm.', 'Nghỉ ngơi đúng lúc để sức bền không thành kiệt sức.', 'Chia sẻ trách nhiệm thay vì cố gánh tất cả.', 'Cho ý tưởng mới một cơ hội bằng bước thử nhỏ.', 'Dừng lại một nhịp để kiểm tra hậu quả trước khi hành động.', 'Tin vào khả năng của mình mà không cần lấn át ai.', 'Dẫn dắt bằng sự rõ ràng và tôn trọng người cùng làm.'],
  ['Thử gọi tên cảm xúc và đón nhận kết nối lành mạnh.', 'Nói rõ mong muốn của mình và lắng nghe người kia.', 'Tạo một kỷ niệm nhỏ bằng sự hiện diện chân thành.', 'Dành thời gian yên tĩnh để chăm sóc cảm xúc.', 'Tâm sự với người tin cậy, không cần vội vui lên.', 'Trân trọng kỷ niệm nhưng vẫn dành chỗ cho hôm nay.', 'Viết ra điều mình mong muốn để phân biệt thật-ảo.', 'Cho mình thời gian làm quen với thay đổi.', 'Nhận ra điều đang tốt đẹp thay vì chỉ nhìn điều thiếu.', 'Chọn niềm vui có ý nghĩa thay vì cố đạt hình mẫu hoàn hảo.', 'Lắng nghe cảm xúc nhưng hãy hỏi lại trước khi kết luận.', 'Bày tỏ sự quan tâm bằng lời nói bình tĩnh và đúng lúc.', 'Giúp đỡ trong giới hạn khiến bạn vẫn được nghỉ ngơi.', 'Chia sẻ điều mình cảm thấy trước khi nó tích tụ.'],
  ['Diễn đạt điều bạn muốn một cách ngắn gọn và cụ thể.', 'Thu thập đủ thông tin rồi đặt thời hạn cho lựa chọn.', 'Trao đổi vai trò để mọi người cùng hiểu kế hoạch.', 'Cho đầu óc một quãng nghỉ không màn hình.', 'Giữ bình tĩnh và tách sự việc khỏi cảm xúc lúc nóng.', 'Nhìn về bước tiếp theo thay vì chỉ nghĩ về chuyện cũ.', 'Kiểm chứng nguồn tin trước khi tin hoặc chia sẻ.', 'Tách vấn đề thành phần nhỏ có thể xử lý.', 'Đưa nỗi lo ra giấy và phân biệt điều chắc với điều đoán.', 'Nhờ người tin cậy cùng xem lại khối lượng công việc.', 'Đặt câu hỏi và tìm nguồn học đáng tin cậy.', 'Chọn cách giải quyết không làm tổn thương người khác.', 'Dùng sự thật rõ ràng nhưng giữ lời nói tử tế.', 'Để kế hoạch có khoảng linh hoạt khi dữ kiện thay đổi.'],
  ['Chăm một cơ hội thực tế bằng lịch trình khả thi.', 'So sánh lựa chọn theo nhu cầu thật, không theo áp lực.', 'Hỏi ý kiến người có kinh nghiệm và phân công rõ ràng.', 'Giữ một khoản thời gian hoặc nguồn lực cho điều cần thiết.', 'Đừng ngại nhờ giúp đỡ khi đang thiếu nguồn lực.', 'Thỏa thuận rõ điều mình có thể cho và nhận.', 'Đánh giá lại cách làm trước khi quyết định từ bỏ.', 'Luyện đều đặn một kỹ năng thay vì học dồn.', 'Tự thưởng cho nỗ lực, không chỉ chờ kết quả cuối.', 'Viết danh sách việc cần làm và chia bớt phần có thể.', 'Luyện một kỹ năng nền tảng bằng bài tập ngắn mỗi ngày.', 'Theo đuổi mục tiêu dài hạn với nhịp nghỉ hợp lý.', 'Làm tốt điều quan trọng nhất trước khi trau chuốt chi tiết.', 'Lập kế hoạch bền vững và cập nhật khi hoàn cảnh đổi khác.'],
];

const MINOR_REVERSED_ADVICE = [
  ['Bạn có thể chuẩn bị thêm rồi bắt đầu khi đã sẵn sàng hơn.', 'Đặt giới hạn cho lựa chọn để tránh mắc kẹt trong phân vân.', 'Điều chỉnh nhịp độ và nhờ người khác cùng rà soát.', 'Tìm một điểm tựa ổn định thay vì đòi mọi thứ hoàn hảo.', 'Tạm dừng tranh luận và quay lại mục tiêu chung.', 'Cho mình cơ hội nhận sự hỗ trợ mà bạn cũng dành cho người khác.', 'Không phải mọi lời góp ý đều là tấn công; hãy chọn điều hữu ích.', 'Làm chậm lại và kiểm tra từng bước đang bị bỏ sót.', 'Giảm bớt lịch trình và cho cơ thể thời gian hồi phục.', 'Chọn việc cần thiết nhất rồi nói rõ phần bạn chưa thể nhận.', 'Ghi lại ý tưởng và chỉ chọn một điều để thử trước.', 'Hoãn quyết định lớn nếu bạn đang quá kích động.', 'Tìm một người hỗ trợ để bạn bớt tự nghi ngờ.', 'Thử lắng nghe ý kiến khác trước khi chốt kế hoạch.'],
  ['Nói ra cảm xúc bằng cách an toàn, không cần ép mình mở lòng ngay.', 'Hỏi thẳng điều chưa rõ thay vì tự đoán ý nhau.', 'Chủ động kết nối và để mỗi người được góp tiếng nói.', 'Ra ngoài hoặc trò chuyện với người thân để bớt khép kín.', 'Cho nỗi buồn thời gian, rồi chọn một việc chăm sóc mình.', 'Tạo một trải nghiệm mới để hiện tại không bị quá khứ che khuất.', 'Chọn một mong muốn thật sự quan trọng thay vì chạy theo mọi lựa chọn.', 'Tôn trọng khoảng cách cần thiết nhưng giữ một cách kết nối nhẹ nhàng.', 'Thử ghi ra điều bạn biết ơn và điều muốn cải thiện.', 'Để niềm vui giản dị đủ tốt, không cần biến nó thành mục tiêu.', 'Hỏi lại người kia trước khi diễn giải sự im lặng.', 'Chờ cảm xúc dịu xuống rồi mới gửi tin nhắn quan trọng.', 'Tập nói “không” với yêu cầu vượt quá sức của mình.', 'Nói rõ nhu cầu trước khi mong người khác tự nhận ra.'],
  ['Viết lại điều bạn muốn nói và nhờ người khác đọc giúp.', 'Chọn phương án tạm thời có thể điều chỉnh thay vì né mãi.', 'Trao đổi thẳng về vướng mắc và thống nhất một bước tiếp.', 'Ngắt quãng suy nghĩ bằng vận động nhẹ hoặc giấc ngủ đủ.', 'Không đáp trả khi đang nóng; ưu tiên hòa giải an toàn.', 'Ghi nhận bài học rồi tự cho phép mình rời khỏi chuyện cũ.', 'Đối chiếu sự thật từ nguồn đáng tin thay vì suy diễn.', 'Tìm sự trợ giúp phù hợp nếu tự xoay xở chưa hiệu quả.', 'Chia sẻ nỗi lo với người lớn hoặc bạn bè bạn tin cậy.', 'Báo sớm khi quá tải và cùng tìm cách giảm áp lực.', 'Hỏi điều mình chưa biết thay vì ngại bị đánh giá.', 'Dùng sự quyết đoán để đặt ranh giới, không để công kích.', 'Nêu quan điểm bằng sự tôn trọng, không cần lạnh lùng.', 'Thử một cách làm khác và xem kết quả trước khi kết luận.'],
  ['Kiểm tra điều kiện thực tế và tìm phương án thay thế.', 'Đặt ngân sách hoặc giới hạn thời gian trước khi cam kết.', 'Chia sẻ việc học với nhóm có mục tiêu và trách nhiệm rõ.', 'Tập buông một món đồ hoặc việc không còn phục vụ bạn.', 'Nói ra nhu cầu cụ thể để người khác có thể hỗ trợ.', 'Điều chỉnh sự giúp đỡ sao cho cả hai bên đều thoải mái.', 'Xin góp ý về cách làm và đặt một mốc thử lại.', 'Chọn giờ luyện tập ngắn, cố định để dễ duy trì.', 'Cho phép mình nghỉ mà không xem đó là lười biếng.', 'Trao đổi lại thời hạn và phân chia việc vừa sức.', 'Giảm xao nhãng bằng cách chuẩn bị góc học tập đơn giản.', 'Đặt lịch nghỉ xen kẽ để giữ động lực dài lâu.', 'Hoàn thành bản nháp trước rồi mới quay lại sửa chi tiết.', 'Giữ nguyên tắc cốt lõi nhưng linh hoạt về phương pháp.'],
];

const MINOR_SUIT_CONTEXTS = [
  { upright: 'Với đam mê và hành động,', reversed: 'Trong những dự định và nguồn cảm hứng,', message: 'Với năng lượng của Gậy, thầy nhắn bạn:', reversedMessage: 'Khi định hướng hành động còn vướng, thầy nhắn bạn:', },
  { upright: 'Trong cảm xúc và các mối quan hệ,', reversed: 'Ở những kết nối và cảm nhận bên trong,', message: 'Với sự nhạy cảm của Cốc, thầy nhắn bạn:', reversedMessage: 'Khi cảm xúc đang rối, thầy nhắn bạn:', },
  { upright: 'Về suy nghĩ và cách giao tiếp,', reversed: 'Trong các quyết định và trao đổi,', message: 'Với sự sáng rõ của Kiếm, thầy nhắn bạn:', reversedMessage: 'Khi suy nghĩ chưa thông, thầy nhắn bạn:', },
  { upright: 'Trong việc học kỹ năng và quản lý nguồn lực,', reversed: 'Ở những kế hoạch thực tế và nguồn lực,', message: 'Với sự bền bỉ của Tiền, thầy nhắn bạn:', reversedMessage: 'Khi nền tảng thực tế chưa vững, thầy nhắn bạn:', },
];

function createInterpretation(nameEn: string, [meaning, teacherMessage]: InterpretationText): TarotInterpretation {
  return { nameEn, meaning, teacherMessage, complete: true };
}

function createMinorInterpretation(
  nameEn: string,
  suitIndex: number,
  rankIndex: number,
  reversed: boolean,
): TarotInterpretation {
  const suit = MINOR_SUIT_CONTEXTS[suitIndex];
  const meanings = reversed ? MINOR_RANK_REVERSED_MEANINGS : MINOR_RANK_MEANINGS;
  const advice = reversed ? MINOR_REVERSED_ADVICE : MINOR_RANK_ADVICE;
  const meaningLead = reversed ? suit.reversed : suit.upright;
  const adviceLead = reversed ? suit.reversedMessage : suit.message;

  return {
    nameEn,
    meaning: `${meaningLead} ${meanings[suitIndex][rankIndex]}`,
    teacherMessage: `${adviceLead} ${advice[suitIndex][rankIndex]}`,
    complete: true,
  };
}

function createCard(
  id: string,
  nameEn: string,
  nameVi: string,
  arcana: TarotCard['arcana'],
  group: string,
  upright: TarotInterpretation,
  reversed: TarotInterpretation,
): TarotCard {
  return {
    id,
    nameEn,
    nameVi,
    arcana,
    group,
    upright,
    reversed,
  };
}

export const TAROT_CARDS: TarotCard[] = [
  ...MAJOR_ARCANA.map(([nameEn, nameVi], index) =>
    createCard(
      `major-${index}`,
      nameEn,
      nameVi,
      'major',
      'Major Arcana',
      createInterpretation(nameEn, MAJOR_INTERPRETATIONS[index][0]),
      createInterpretation(nameEn, MAJOR_INTERPRETATIONS[index][1]),
    ),
  ),
  ...MINOR_SUITS.flatMap(([suitEn, suitVi], suitIndex) =>
    MINOR_RANKS.map(([rankEn, rankVi], rankIndex) =>
      {
        const nameEn = `${rankEn} of ${suitEn}`;
        return createCard(
          `minor-${suitIndex}-${rankIndex}`,
          nameEn,
          `${rankVi} ${suitVi}`,
          'minor',
          suitEn,
          createMinorInterpretation(nameEn, suitIndex, rankIndex, false),
          createMinorInterpretation(nameEn, suitIndex, rankIndex, true),
        );
      },
    ),
  ),
];

export const TAROT_DECK_SPECS = {
  totalCards: TAROT_CARDS.length,
  majorArcana: TAROT_CARDS.filter((card) => card.arcana === 'major').length,
  minorArcana: TAROT_CARDS.filter((card) => card.arcana === 'minor').length,
  totalInterpretations: TAROT_CARDS.length * 2,
  completedInterpretations: TAROT_CARDS.reduce(
    (count, card) => count + Number(card.upright.complete) + Number(card.reversed.complete),
    0,
  ),
} as const;

export const TAROT_STRUCTURE_GROUPS = [
  { name: 'Ẩn Chính', sub: 'Major Arcana', countLabel: `${TAROT_DECK_SPECS.majorArcana} lá` },
  { name: 'Ẩn Phụ', sub: 'Minor Arcana', countLabel: `${TAROT_DECK_SPECS.minorArcana} lá` },
] as const;
