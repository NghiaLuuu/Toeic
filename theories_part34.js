// Sổ tay thực chiến Part 3 & Part 4 — Kiểm toán trực tiếp trên 690 câu thật (10 bộ đề ETS 2026)
// Tối ưu riêng cho mục tiêu 450+ (tính cả lụi) — không cần nghe hiểu cả đoạn!

window.PART34_GUIDE_DATA = {
  stats: [
    { label: 'Đúng thứ tự Đầu → Giữa → Cuối', p3: '99.2%', p4: '100%', note: 'Băng đọc tới đâu mắt chạy tới đó' },
    { label: 'Đọc Y HỆT / gần y hệt từ khóa', p3: '61.5%', p4: '57.5%', note: 'Nghe trúng từ là khoanh ngay' },
    { label: 'Đổi nhẹ 1 từ (1-đổi-1)', p3: '18.5%', p4: '23.8%', note: 'Thuộc bảng 20 cặp bên dưới là ăn' },
    { label: 'Bảng biểu (Look at the graphic)', p3: '3 câu/đề', p4: '2 câu/đề', note: '100% đọc CỘT ĐỐI DIỆN — cực dễ!' },
    { label: 'Câu ngoặc kép "..." (Hỏi ngụ ý)', p3: '2 câu/đề', p4: '3 câu/đề', note: '0% trùng từ → BỎ & LỤI 100%!' }
  ],
  skipRules: [
    {
      badge: 'BỎ #1 (100%)',
      title: 'Câu có DẤU NGOẶC KÉP "..." (mean / imply / Why say "...")',
      points: [
        'Cố định 5 câu/đề (2 câu Part 3 + 3 câu Part 4; 0% xuất hiện ở các đoạn có bảng biểu).',
        '0% trùng từ khóa với băng! Cố đọc sẽ đốt sạch 6–8 giây và làm mất luôn 2 câu dễ cùng đoạn.',
        'Cách làm: Lướt thấy "..." → KHÔNG đọc câu hỏi & A/B/C/D → dồn 6–8 giây đọc kỹ 2 câu còn lại.',
        'Mẹo lụi: GẠCH đáp án nào lặp lại y chang từ nằm trong ngoặc kép "..." (bẫy lặp từ của ETS!).'
      ]
    },
    {
      badge: 'BỎ #2',
      title: 'Câu có 4 đáp án đều là 4 CÂU DÀI TRỪU TƯỢNG',
      points: [
        'Cả 4 đáp án dài 7–10 chữ, không có đồ vật / địa điểm / nghề nghiệp / con số cụ thể.',
        'Ưu tiên đọc 2 câu ngắn trước; câu dài chỉ liếc bắt 1 từ lạ, nghe không ra thì lụi nhanh.'
      ]
    },
    {
      badge: 'LUẬT SỐNG CÒN',
      title: 'Câu ĐÃ TRÔI QUA NHỊP → Bỏ ngay, không đuổi!',
      points: [
        'Băng đã sang giữa/cuối đoạn mà chưa khoanh được Câu 1 → lụi 1 chữ rồi nhảy mắt xuống Câu 2–3 ngay để không chết chùm cả đoạn!'
      ]
    }
  ],
  keepRules: [
    {
      badge: 'BẤT NGỜ #1',
      title: 'Đoạn 3 NGƯỜI NÓI ở Part 3 (2 đoạn/đề) — KHÔNG ĐƯỢC BỎ!',
      points: [
        'Tỷ lệ đọc Y HỆT từ khóa đạt 73.3% (44/60 câu) — CAO HƠN HẲN đoạn 2 người (~59%)!',
        '0% câu ngoặc kép, 0% bảng biểu! ETS bù độ khó 3 giọng bằng cách đọc thẳng nguyên văn đáp án.',
        'Lưu ý duy nhất: Nếu có 1 câu hỏi tên riêng (Minoru, Sakura...) nghe hụt tên thì lụi 1 câu đó, ăn chắc 2 câu còn lại.'
      ]
    },
    {
      badge: 'BẤT NGỜ #2',
      title: '5 câu BẢNG BIỂU / ĐỒ HỌA (3 câu P3 + 2 câu P4) — MỎ VÀNG!',
      points: [
        '100% (50/50 câu) băng KHÔNG đọc chữ ở A/B/C/D mà đọc CỘT ĐỐI DIỆN (hoặc 1 mốc địa danh trên bản đồ) để dò ngang sang!',
        '95% câu Graphic Part 4 & 73% câu Graphic Part 3 chỉ cần dò thẳng 1 bước là khoanh.',
        'Cảnh giác 3 bẫy nhỏ: (1) Sửa ý sau "instead / wrong / replace"; (2) Đổi người/ngày ("covering for Amanda" → dò dòng Amanda); (3) Phủ định ("no longer free" → gạch Free) hoặc sửa số cũ trên phiếu.'
      ]
    }
  ],
  preReadSteps: [
    {
      time: 'Giây 1–2',
      title: 'Quét tìm dấu ngoặc kép "..." để BỎ',
      desc: 'Thấy "..." → gạch chéo trong đầu để lụi sau. Giờ chỉ còn 2 câu để đọc trong 6 giây (rất thoải mái!).'
    },
    {
      time: 'Giây 3–4',
      title: 'Rút gọn Câu hỏi còn 2–3 chữ lõi',
      desc: 'Đừng đọc cả câu tiếng Anh! Chỉ bắt Từ hỏi + M/W (ở Part 3) + 1 Từ neo (tên riêng, mốc thời gian, hoặc danh từ cụ thể).'
    },
    {
      time: 'Giây 5–8',
      title: 'Lướt A/B/C/D chỉ chụp 1–2 TỪ KHÓA',
      desc: 'Bỏ phần vỏ (At a / To / By / Some) → chỉ giữ DANH TỪ chính (hoặc ĐỘNG TỪ + DANH TỪ). Riêng câu Bảng biểu: KHÔNG đọc A/B/C/D, nhìn thẳng CỘT ĐỐI DIỆN trên hình!'
    }
  ],
  questionShortcuts: [
    { pattern: 'Where ... work / take place / speakers?', short: 'Ở ĐÂU?', pos: 'Đầu (0–10s)', who: 'Lượt 1–2' },
    { pattern: 'Who is ... / job / industry / sell / make?', short: 'AI / NGÀNH / BÁN GÌ?', pos: 'Đầu (0–10s)', who: 'Cả 2 người*' },
    { pattern: 'Purpose / mainly about / discussing / event?', short: 'MỤC ĐÍCH / SỰ KIỆN?', pos: 'Đầu (0–10s)', who: 'Lượt 1–2' },
    { pattern: 'Problem / complaint / concerned / changed?', short: 'VẤN ĐỀ / ĐỔI GÌ?', pos: 'Giữa (10–22s)', who: 'Chính M / W' },
    { pattern: 'Ask / request / need ... to do / for?', short: 'M/W NHỜ / HỎI GÌ?', pos: 'Giữa–Cuối', who: 'Chính M / W' },
    { pattern: 'Suggest / recommend / offer / remind?', short: 'M/W GỢI Ý / NHẮC GÌ?', pos: 'Giữa–Cuối', who: 'Chính M / W' },
    { pattern: 'Why ...? (KHÔNG có ngoặc kép)', short: 'TẠI SAO + [Từ neo]?', pos: 'Đầu / Giữa–Cuối', who: 'Theo chủ ngữ' },
    { pattern: 'Will do next / happen next / plan / check?', short: 'LÀM GÌ TIẾP?', pos: 'Cuối (22–35s)', who: 'Chính M / W' },
    { pattern: 'Look at the graphic. Which / Where / When?', short: 'BẢNG → NHÌN CỘT KIA!', pos: 'Giữa–Cuối', who: 'Bỏ đọc A/B/C/D' },
    { pattern: 'Why say "..." / mean / imply when "..."?', short: 'NGOẶC KÉP → BỎ!', pos: 'Lụi nhanh', who: 'Không đọc' }
  ],
  signposts: [
    {
      stage: 'ĐẦU (Câu 1)',
      phrases: 'Welcome to... / You\'ve reached... / This is [Name] calling from / about... / Thank you for... / Attention...',
      audio: 'Welcome to the conference. This is calling about your order. Thank you for attending.',
      meaning: 'Chốt thẳng Câu 1: Ở đâu / Ai nói / Mục đích / Chủ đề (95–100% trúng!).',
      part: 'Part 3 & 4'
    },
    {
      stage: 'GIỮA (Câu 2)',
      phrases: 'Please note (that)... / Please be aware / advised...',
      audio: 'Please note that the room has changed. Please be advised.',
      meaning: 'SIÊU CÒI BÁO #1 PART 4 (100% đi thẳng vào đáp án!): Thay đổi / Lưu ý / Yêu cầu.',
      part: 'Part 4'
    },
    {
      stage: 'GIỮA (Câu 2)',
      phrases: 'However... / But... / Unfortunately... / The only problem is... / I\'m worried / concerned... / Actually...',
      audio: 'However, unfortunately, the only problem is we are worried.',
      meaning: 'Báo Vấn đề / Sự cố / Đổi kế hoạch / Bác bỏ mồi nhử.',
      part: 'Part 3 & 4'
    },
    {
      stage: 'GIỮA (Câu 2)',
      phrases: 'Due to... / Because... / Since... | Unlike...',
      audio: 'Due to the delay. Unlike our competitors.',
      meaning: 'Due to / Because → Lý do (Why). Riêng "Unlike" → 100% chốt câu "Khác đối thủ / Điểm đặc biệt"!',
      part: 'Part 3 & 4'
    },
    {
      stage: 'GIỮA–CUỐI',
      phrases: 'Could you... / Can you... / Would you... | Why don\'t... / How about... / Let\'s... / I\'d suggest...',
      audio: 'Could you send the file? Why don\'t we try this? Let\'s check.',
      meaning: 'Could/Can you → Câu Nhờ vả (ask). Why don\'t / Let\'s / suggest → Câu Đề xuất (suggest/recommend).',
      part: 'Part 3 & 4'
    },
    {
      stage: 'CUỐI (Câu 3)',
      phrases: 'I\'ll... / Let me... / I\'m going to... / Here\'s...',
      audio: 'I\'ll send you a link. Let me check the price. I\'m going to update it.',
      meaning: 'Còi báo vàng cho Câu cuối Part 3 ("What will M/W do next?") — xuất hiện gần 100 lần / 10 đề!',
      part: 'Part 3'
    },
    {
      stage: 'CUỐI (Câu 3)',
      phrases: 'Also... / By the way... / One more thing... / Remember... / Don\'t forget... / Now / Next / Finally / Just + V / Visit our Web site',
      audio: 'Also, by the way, one more thing. Don\'t forget to visit our website.',
      meaning: 'Chuyển ý sang Câu 3 (phao cứu sinh khi lạc nhịp!) + chốt Nhắc nhở / Vào Web / Cách làm.',
      part: 'Part 3 & 4'
    }
  ],
  traps: [
    {
      title: '1. Bẫy PHỦ ĐỊNH / NGƯỢC NGHĨA',
      example: 'Nghe "we DON\'T provide supplies" → bẫy (C) Some supplies! Nghe "AVOID scripts" → bẫy (A) Memorize scripts!',
      fix: 'Nghe don\'t / not / no longer / avoid / leave blank trước từ nào → GẠCH NGAY đáp án chứa từ đó!'
    },
    {
      title: '2. Bẫy GHÉP SAI NỬA CỤM',
      example: 'Nghe "children\'s book section" → bẫy (D) children\'s book fair! Nghe "equipment in conference room" → bẫy (A) Reserve a conference room!',
      fix: 'Không bắt 1 chữ lẻ! Luôn nghe CẶP 2 CHỮ (Động từ + Danh từ hoặc 2 danh từ đi liền nhau).'
    },
    {
      title: '3. Bẫy LỆCH VỊ TRÍ / LỆCH NGƯỜI',
      example: 'Câu 1 hỏi nơi làm việc, băng đọc "shipment" ở giữa bài → bẫy shipping company! Hỏi Nam check gì, Nữ nhắc "tickets" → bẫy Tickets!',
      fix: 'Câu 1 chỉ tin 2 câu đầu, Câu 3 chỉ tin 2 câu cuối. Ở Part 3, câu hành động chỉ tin đúng giọng Nam/Nữ!'
    },
    {
      title: '4. Bẫy ĐỌC TRƯỚC – SỬA SAU',
      example: 'Nói "Springdale" trước → sửa "Centerton INSTEAD". Hỏi "refund" trước → đổi sang "I\'ll EXCHANGE".',
      fix: 'Nghe but / instead / wrong / replace / actually nối sau → bỏ cái nói trước, lấy cái nói sau!'
    }
  ],
  paraphrases: [
    { audio: 'electric panel / machines / gear / camera', answer: 'equipment', speakA: 'machines, camera, gear', speakB: 'equipment' },
    { audio: 'car / truck / van / tractor / automobile', answer: 'vehicle(s)', speakA: 'car, truck, van', speakB: 'vehicle' },
    { audio: 'city bus / train / shuttle', answer: 'public / alternate transportation', speakA: 'city bus, train', speakB: 'public transportation' },
    { audio: '25% off / half off / save money', answer: 'discount / promotional offer / reduce cost', speakA: 'twenty-five percent off, save money', speakB: 'discount, promotional offer' },
    { audio: 'tuition-free / no charge / complimentary', answer: 'free of charge', speakA: 'tuition-free, complimentary', speakB: 'free of charge' },
    { audio: 'how much it would cost / estimate', answer: 'price quote / prices / cost', speakA: 'how much it would cost', speakB: 'price quote' },
    { audio: 'get in touch with / call / e-mail', answer: 'contact / send', speakA: 'get in touch with', speakB: 'contact' },
    { audio: 'name & phone / e-mail / where you\'re located', answer: 'contact information / street address', speakA: 'name and phone number', speakB: 'contact information' },
    { audio: 'show you how it works / demonstrating', answer: 'give / view a demonstration', speakA: 'show you how it works', speakB: 'give a demonstration' },
    { audio: 'take a look at / look into / make sure', answer: 'examine / research / confirm / review', speakA: 'take a look at, look into', speakB: 'examine, research, confirm' },
    { audio: 'ask / have a few questions', answer: 'inquire', speakA: 'have a few questions', speakB: 'inquire' },
    { audio: 'grab / carry / bring', answer: 'pick up / retrieve / move / deliver', speakA: 'grab, carry, bring', speakB: 'pick up, retrieve, deliver' },
    { audio: 'swap / switch / update / fix / restore', answer: 'change / replace / revised / repair', speakA: 'swap, switch, fix', speakB: 'change, replace, repair' },
    { audio: 'staff / crew / joining our team / first week', answer: 'employees / new employee / staff change', speakA: 'staff, joining our team', speakB: 'employees, new employee' },
    { audio: '[Tên đồng nghiệp] / other employees', answer: 'colleague / coworker', speakA: 'other employees', speakB: 'colleague, coworker' },
    { audio: 'city council / municipal / mayor / county', answer: 'city / government official or facility', speakA: 'city council, municipal, mayor', speakB: 'government official' },
    { audio: 'Web site / social media / e-ticket', answer: 'online / digital ticket', speakA: 'website, e-ticket', speakB: 'online, digital ticket' },
    { audio: 'desks & chairs / sofa · shoes / books · light lunch', answer: 'furniture · item(s) / merchandise · a meal', speakA: 'desks and chairs, light lunch', speakB: 'furniture, a meal' },
    { audio: 'assembly line · technician · sketches', answer: 'factory · repair person · drawings / illustrations', speakA: 'assembly line, technician, sketches', speakB: 'factory, repair person, drawings' },
    { audio: 'can\'t make it / reserved · isn\'t working · snow', answer: 'unavailable · malfunctioning · weather conditions', speakA: 'can\'t make it, isn\'t working', speakB: 'unavailable, malfunctioning' }
  ]
};
