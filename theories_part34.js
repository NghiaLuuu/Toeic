// Sổ tay thực chiến Part 3 & Part 4 — Thống kê trực tiếp trên 690 câu thi thật (10 bộ đề ETS 2026)
// Viết siêu dễ hiểu cho mục tiêu 450+ (tính cả lụi) — không cần nghe hiểu cả đoạn!

window.PART34_GUIDE_DATA = {
  stats: [
    { label: 'Đi đúng thứ tự Đầu → Giữa → Cuối', p3: '99.2%', p4: '100%' },
    { label: 'Đọc Y HỆT / gần y hệt từ khóa', p3: '61.5%', p4: '57.5%' },
    { label: 'Đổi từ đồng nghĩa (băng nói 1 từ → đề ghi từ khác cùng nghĩa)', p3: '18.5%', p4: '23.8%' },
    { label: 'Câu có Hình / Bảng biểu ("Look at the graphic")', p3: '3 câu/đề', p4: '2 câu/đề' },
    { label: 'Câu có dấu ngoặc kép "..." (hỏi "câu này có ý gì")', p3: '2 câu/đề', p4: '3 câu/đề' }
  ],
  skipRules: [
    {
      badge: 'BỎ #1 (100%)',
      title: 'Câu có DẤU NGOẶC KÉP "..." (hỏi "nói câu này có ý gì": mean / imply / Why ... say "...")',
      points: [
        'Cố định 5 câu/đề (2 câu Part 3 + 3 câu Part 4; không bao giờ xuất hiện ở các đoạn có bảng biểu).',
        'Đáp án dùng từ KHÁC HOÀN TOÀN lời băng (không dò theo từ nghe được)! Cố đọc sẽ mất sạch 6–8 giây nghỉ trước đoạn và làm hỏng luôn 2 câu dễ còn lại.',
        'Cách làm: Lướt thấy "..." → KHÔNG đọc câu hỏi & A/B/C/D → dồn toàn bộ 6–8 giây nghỉ để đọc kỹ 2 câu còn lại.',
        'Mẹo lụi: GẠCH đáp án nào lặp lại y chang chữ trong ngoặc kép "..." (VD: trong ngoặc kép có "budget" → gạch đáp án có chữ "budget").'
      ]
    },
    {
      badge: 'BỎ #2',
      title: 'Câu có 4 đáp án DÀI NGOẰNG (toàn chữ khó, không có đồ vật / số / nơi chốn)',
      points: [
        'Cả 4 đáp án đều là cả câu dài 7–10 chữ chung chung, rất khó nắm từ khóa trong vài giây.',
        'Ưu tiên đọc 2 câu ngắn kia trước; câu dài chỉ liếc bắt 1 từ lạ, nghe không ra thì lụi nhanh.'
      ]
    },
    {
      badge: 'LUẬT SỐNG CÒN',
      title: 'Nghe LỠ MẤT câu đang làm → Bỏ ngay, không cố đuổi!',
      points: [
        'Băng đã đọc sang giữa/cuối đoạn mà chưa khoanh được Câu 1 → lụi 1 chữ rồi nhảy mắt xuống Câu 2–3 ngay để không chết chùm cả đoạn!'
      ]
    }
  ],
  keepRules: [
    {
      badge: 'BẤT NGỜ #1',
      title: 'Đoạn 3 NGƯỜI NÓI ở Part 3 (2 đoạn/đề) — KHÔNG ĐƯỢC BỎ!',
      points: [
        'Tỷ lệ đọc Y HỆT từ khóa đạt 73.3% (44/60 câu) — CAO HƠN HẲN đoạn 2 người (~59%)!',
        'Không có câu ngoặc kép, không có bảng biểu! Đề thi sợ bạn rối 3 giọng nên bù bằng cách đọc thẳng nguyên văn đáp án.',
        'Lưu ý duy nhất: Nếu có 1 câu hỏi tên riêng (Minoru, Sakura...) mà nghe hụt tên thì lụi 1 câu đó, ăn chắc 2 câu còn lại.'
      ]
    },
    {
      badge: 'BẤT NGỜ #2',
      title: '5 câu BẢNG BIỂU / BẢN ĐỒ (3 câu Part 3 + 2 câu Part 4) — MỎ VÀNG!',
      points: [
        '100% (50/50 câu) băng KHÔNG đọc thẳng chữ ở A/B/C/D mà đọc CỘT BÊN CẠNH rồi bạn dò ngang sang! (VD: A/B/C/D ghi tên Phòng → băng đọc Giờ "2:00 PM" ở cột kế bên → dò ngang dòng 2:00 PM là ra tên Phòng!)',
        '95% câu Bảng biểu Part 4 & 73% Part 3 chỉ cần dò ngang 1 bước là khoanh.',
        'Cảnh giác 3 bẫy nhỏ: (1) Sửa ý sau "instead (thay vào đó) / wrong (nhầm) / replace (thay thế)"; (2) Làm thay người khác (VD: "covering for Amanda" = làm thay Amanda → dò dòng của Amanda); (3) Phủ định ("no longer free" = không còn miễn phí → gạch chữ Free) hoặc sửa lại số cũ trên phiếu.'
      ]
    }
  ],
  preReadSteps: [
    {
      time: 'Giây 1–2',
      title: 'Quét tìm dấu ngoặc kép "..." để BỎ',
      desc: 'Trong 6–8 giây nghỉ trước mỗi đoạn, liếc thấy "..." → gạch chéo trong đầu để lụi sau. Giờ chỉ còn 2 câu để đọc (rất thoải mái!).'
    },
    {
      time: 'Giây 3–4',
      title: 'Rút gọn Câu hỏi còn 2–3 chữ lõi',
      desc: 'Đừng đọc cả câu tiếng Anh! Chỉ bắt 3 thứ: Từ hỏi + Nam/Nữ (Man/Woman ở Part 3) + 1 từ chính dễ nhớ (tên người, giờ/ngày, hoặc tên đồ vật).'
    },
    {
      time: 'Giây 5–8',
      title: 'Lướt A/B/C/D chỉ chụp 1–2 TỪ KHÓA',
      desc: 'Bỏ mấy chữ mở đầu giống nhau (At a / To / By / Some) → chỉ giữ 1–2 chữ chính (Danh từ hoặc Động từ + Danh từ). Riêng câu Bảng biểu: KHÔNG đọc A/B/C/D, nhìn thẳng CỘT BÊN CẠNH trên hình!'
    }
  ],
  questionShortcuts: [
    { pattern: 'Where ... work / take place / speakers?', short: 'Ở ĐÂU?', pos: 'Đầu (0–10s)', who: '2 câu đầu tiên' },
    { pattern: 'Who is ... / job / industry / sell / make?', short: 'AI / NGÀNH / BÁN GÌ?', pos: 'Đầu (0–10s)', who: 'Nghe cả 2 (hay ở người kia)' },
    { pattern: 'Purpose / mainly about / discussing / event?', short: 'MỤC ĐÍCH / SỰ KIỆN?', pos: 'Đầu (0–10s)', who: '2 câu đầu tiên' },
    { pattern: 'Problem / complaint / concerned / changed?', short: 'VẤN ĐỀ / ĐỔI GÌ?', pos: 'Giữa (10–22s)', who: 'Chính Nam / Nữ' },
    { pattern: 'Ask / request / need ... to do / for?', short: 'NAM/NỮ NHỜ / HỎI GÌ?', pos: 'Giữa–Cuối', who: 'Chính Nam / Nữ' },
    { pattern: 'Suggest / recommend / offer / remind?', short: 'NAM/NỮ GỢI Ý / NHẮC GÌ?', pos: 'Giữa–Cuối', who: 'Chính Nam / Nữ' },
    { pattern: 'Why ...? (KHÔNG có ngoặc kép)', short: 'TẠI SAO + [từ chính]?', pos: 'Đầu / Giữa–Cuối', who: 'Hỏi ai thì nghe người đó' },
    { pattern: 'Will do next / happen next / plan / check?', short: 'LÀM GÌ TIẾP?', pos: 'Cuối (22–35s)', who: 'Chính Nam / Nữ' },
    { pattern: 'Look at the graphic. Which / Where / When?', short: 'BẢNG → NHÌN CỘT BÊN CẠNH!', pos: 'Giữa–Cuối', who: 'Không cần đọc A/B/C/D' },
    { pattern: 'Why say "..." / mean / imply when "..."?', short: 'NGOẶC KÉP → BỎ!', pos: 'Lụi nhanh', who: 'Không đọc' }
  ],
  signposts: [
    {
      stage: 'ĐẦU (Câu 1)',
      phrases: 'Welcome to (Chào mừng đến) • You\'ve reached (Bạn đã gọi tới) • This is [Tên] calling about (Tôi là... gọi về) • Thank you for (Cảm ơn vì)',
      audio: 'Welcome to the conference. This is Lisa calling about your order. Thank you for attending.',
      meaning: 'Chốt thẳng Câu 1: Ở đâu / Ai nói / Mục đích / Chủ đề (95–100% trúng!).',
      part: 'Part 3 & 4'
    },
    {
      stage: 'GIỮA (Câu 2)',
      phrases: 'Please note that / Please be aware / advised (Xin lưu ý rằng...)',
      audio: 'Please note that the room has changed. Please be advised that parking is closed.',
      meaning: 'SIÊU CÒI BÁO #1 PART 4 (100% đi thẳng vào đáp án!): Thay đổi / Lưu ý / Yêu cầu.',
      part: 'Part 4'
    },
    {
      stage: 'GIỮA (Câu 2)',
      phrases: 'However / But (Tuy nhiên / Nhưng) • Unfortunately (Tiếc là) • The only problem is (Vấn đề duy nhất là) • Worried / Actually (Lo lắng / Thực ra)',
      audio: 'However, the flight is delayed. Unfortunately, the only problem is the budget. Actually, I\'m worried about the deadline.',
      meaning: 'Báo Vấn đề / Sự cố / Đổi ý (bỏ ý nói trước, lấy ý nói sau).',
      part: 'Part 3 & 4'
    },
    {
      stage: 'GIỮA (Câu 2)',
      phrases: 'Due to / Because / Since (Do / Bởi vì) • Unlike... (Khác với...)',
      audio: 'Due to the rain, the event is canceled. Unlike our competitors, we offer free delivery.',
      meaning: 'Due to / Because → Lý do (Why). Riêng "Unlike" → 100% chốt câu "Khác đối thủ / Điểm đặc biệt"!',
      part: 'Part 3 & 4'
    },
    {
      stage: 'GIỮA–CUỐI',
      phrases: 'Could you / Can you (Bạn có thể...) • Why don\'t we / How about / Let\'s / I\'d suggest (Hay là mình / Tôi gợi ý...)',
      audio: 'Could you send the file? Why don\'t we try this? Let\'s check the schedule.',
      meaning: 'Could/Can you → Câu Nhờ vả (ask). Why don\'t / Let\'s / suggest → Câu Đề xuất (suggest/recommend).',
      part: 'Part 3 & 4'
    },
    {
      stage: 'CUỐI (Câu 3)',
      phrases: 'I\'ll... (Tôi sẽ) • Let me... (Để tôi) • I\'m going to... (Tôi định) • Here\'s... (Đây là...)',
      audio: 'I\'ll send you a link. Let me check the price. I\'m going to update it now.',
      meaning: 'Còi báo vàng cho Câu cuối Part 3 (hỏi "Nam/Nữ sẽ làm gì tiếp theo?") — xuất hiện gần 100 lần / 10 đề!',
      part: 'Part 3'
    },
    {
      stage: 'CUỐI (Câu 3)',
      phrases: 'Also / By the way / One more thing (Ngoài ra / Thêm 1 việc) • Remember / Don\'t forget (Đừng quên) • Finally / Visit our Web site (Cuối cùng / Vào trang web) • Just call / click... (Chỉ cần...)',
      audio: 'By the way, one more thing. Remember to bring your badge. Don\'t forget to visit our website.',
      meaning: 'Báo sắp sang Câu 3 (phao cứu sinh khi bị lạc nhịp!) + chốt Nhắc nhở / Vào Web / Cách làm.',
      part: 'Part 3 & 4'
    }
  ],
  traps: [
    {
      title: '1. Bẫy PHỦ ĐỊNH / NGƯỢC NGHĨA',
      example: 'Nghe "we DON\'T provide supplies" (KHÔNG cấp đồ dùng) → bẫy (C) Some supplies! Nghe "AVOID scripts" (TRÁNH kịch bản) → bẫy (A) Memorize scripts (học thuộc kịch bản)!',
      fix: 'Nghe don\'t / not / no longer (không còn) / avoid (tránh) / leave blank (để trống) trước từ nào → GẠCH NGAY đáp án chứa từ đó!'
    },
    {
      title: '2. Bẫy GHÉP SAI NỬA CỤM',
      example: 'Nghe "children\'s book section" (gian sách thiếu nhi) → bẫy (D) book fair (hội chợ sách)! Nghe "equipment in conference room" (thiết bị trong phòng họp) → bẫy (A) Reserve a conference room (đặt phòng họp)!',
      fix: 'Không bắt 1 chữ lẻ! Luôn nghe CẶP 2 CHỮ (Động từ + Danh từ, hoặc 2 danh từ đi liền nhau).'
    },
    {
      title: '3. Bẫy LỆCH VỊ TRÍ / LỆCH NGƯỜI',
      example: 'Câu 1 hỏi nơi làm việc (ở đầu bài), băng đọc "shipment" (lô hàng) ở giữa bài → bẫy shipping company! Hỏi Nam kiểm tra gì, Nữ nhắc "tickets" (vé) → bẫy Tickets!',
      fix: 'Câu 1 chỉ tin 2 câu đầu, Câu 3 chỉ tin 2 câu cuối. Ở Part 3, câu hỏi hành động chỉ tin đúng giọng Nam hoặc Nữ!'
    },
    {
      title: '4. Bẫy ĐỌC TRƯỚC – SỬA SAU',
      example: 'Nói "Springdale" trước → sửa "Centerton INSTEAD" (thay vào đó). Hỏi "refund" (hoàn tiền) trước → đổi sang "I\'ll EXCHANGE" (đổi hàng).',
      fix: 'Nghe but (nhưng) / instead (thay vào đó) / wrong (nhầm) / replace (thay) / actually (thực ra) nối ngay sau → bỏ cái nói trước, lấy cái nói sau!'
    }
  ],
  paraphrases: [
    { vi: 'Thiết bị / Máy móc', audio: 'electric panel / machines / gear / camera', answer: 'equipment', speakA: 'machines, camera, gear', speakB: 'equipment' },
    { vi: 'Xe cộ', audio: 'car / truck / van / tractor / automobile', answer: 'vehicle(s)', speakA: 'car, truck, van', speakB: 'vehicle' },
    { vi: 'Xe công cộng', audio: 'city bus / train / shuttle', answer: 'public / alternate transportation', speakA: 'city bus, train', speakB: 'public transportation' },
    { vi: 'Giảm giá / Ưu đãi', audio: '25% off / half off / save money', answer: 'discount / promotional offer / reduce cost', speakA: 'twenty-five percent off, save money', speakB: 'discount, promotional offer' },
    { vi: 'Miễn phí', audio: 'tuition-free / no charge / complimentary', answer: 'free of charge', speakA: 'tuition-free, complimentary', speakB: 'free of charge' },
    { vi: 'Báo giá / Chi phí', audio: 'how much it would cost / estimate', answer: 'price quote / prices / cost', speakA: 'how much it would cost', speakB: 'price quote' },
    { vi: 'Liên hệ / Gửi', audio: 'get in touch with / call / e-mail', answer: 'contact / send', speakA: 'get in touch with', speakB: 'contact' },
    { vi: 'Thông tin liên hệ', audio: 'name and phone number / e-mail', answer: 'contact information', speakA: 'name and phone number', speakB: 'contact information' },
    { vi: 'Địa chỉ', audio: 'where you\'re located', answer: 'street address', speakA: 'where you are located', speakB: 'street address' },
    { vi: 'Làm mẫu / Trình diễn', audio: 'show you how it works / demonstrating', answer: 'give / view a demonstration', speakA: 'show you how it works', speakB: 'give a demonstration' },
    { vi: 'Xem xét / Kiểm tra', audio: 'take a look at / look into / make sure', answer: 'examine / research / confirm / review', speakA: 'take a look at, look into', speakB: 'examine, research, confirm' },
    { vi: 'Hỏi thông tin', audio: 'ask / have a few questions', answer: 'inquire', speakA: 'have a few questions', speakB: 'inquire' },
    { vi: 'Lấy / Mang đi / Giao', audio: 'grab / carry / bring', answer: 'pick up / retrieve / move / deliver', speakA: 'grab, carry, bring', speakB: 'pick up, retrieve, deliver' },
    { vi: 'Đổi / Sửa chữa', audio: 'swap / switch / update / fix / restore', answer: 'change / replace / revised / repair', speakA: 'swap, switch, fix', speakB: 'change, replace, repair' },
    { vi: 'Nhân viên / Người mới', audio: 'staff / crew / joining our team / first week', answer: 'employees / new employee / staff change', speakA: 'staff, joining our team', speakB: 'employees, new employee' },
    { vi: 'Đồng nghiệp', audio: '[Tên đồng nghiệp] / other employees', answer: 'colleague / coworker', speakA: 'other employees', speakB: 'colleague, coworker' },
    { vi: 'Cơ quan / Quan chức', audio: 'city council / municipal / mayor / county', answer: 'city / government official or facility', speakA: 'city council, municipal, mayor', speakB: 'government official' },
    { vi: 'Trực tuyến / Vé điện tử', audio: 'Web site / social media / e-ticket', answer: 'online / digital ticket', speakA: 'website, e-ticket', speakB: 'online, digital ticket' },
    { vi: 'Đồ nội thất', audio: 'desks and chairs / sofa', answer: 'furniture', speakA: 'desks and chairs, sofa', speakB: 'furniture' },
    { vi: 'Bữa ăn', audio: 'light lunch / snacks', answer: 'a meal / refreshments', speakA: 'light lunch', speakB: 'a meal' },
    { vi: 'Nhà máy', audio: 'assembly line / production', answer: 'factory', speakA: 'assembly line, production', speakB: 'factory' },
    { vi: 'Thợ sửa chữa', audio: 'technician', answer: 'repair person', speakA: 'technician', speakB: 'repair person' },
    { vi: 'Bản vẽ / Minh họa', audio: 'sketches', answer: 'drawings / illustrations', speakA: 'sketches', speakB: 'drawings, illustrations' },
    { vi: 'Bận / Hết chỗ', audio: 'can\'t make it / already reserved', answer: 'unavailable / not available', speakA: 'can\'t make it, already reserved', speakB: 'unavailable' },
    { vi: 'Bị hỏng / Lỗi', audio: 'isn\'t working / broken', answer: 'malfunctioning / faulty', speakA: 'isn\'t working, broken', speakB: 'malfunctioning, faulty' },
    { vi: 'Thời tiết xấu', audio: 'snow / storm / heavy rain', answer: 'weather conditions', speakA: 'snowstorm, heavy rain', speakB: 'weather conditions' }
  ]
};
