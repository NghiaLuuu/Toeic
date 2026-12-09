// Dữ liệu Luyện nghe & Cẩm nang TOEIC Part 2 (Mục tiêu 450+ — Chuẩn format ETS)
// Gồm: 4 quy tắc sống còn, 5 nhóm công thức, 16 câu trả lời vạn năng, Bẫy đa nghĩa & gần âm, và 60 câu hỏi-đáp A/B/C thực chiến.

const PART2_RULES = [
  {
    badge: "🎯 MẸO #1",
    type: "tip",
    title: "Bắt dính 2 chữ đầu tiên (Từ để hỏi)",
    body: "Đừng cố dịch cả câu! Chỉ cần nghe 2 chữ đầu để bật ra-đa: Where (in/on/at), When (thời gian), Who (tên/phòng ban), Why (Because/To+V), How long (for/about), How often (every/once)."
  },
  {
    badge: "🚫 VŨ KHÍ #2",
    type: "trap",
    title: "Quy tắc Yes/No — Gạch sai trong 1 giây",
    body: "Câu hỏi Wh- (Who/Where/When/Why/What/Which/How) hoặc Lựa chọn (A or B?) → GẠCH NGAY đáp án có Yes / No / Sure / Of course (100% sai). Câu Trợ động từ (Do/Did/Has/Will/Can/Isn't...) → ưu tiên Yes/No."
  },
  {
    badge: "⚠️ BẪY #3",
    type: "trap",
    title: "Lặp từ, Đa nghĩa & Gần âm = 85% Bẫy",
    body: "Đáp án lặp y hệt từ nổi bật trong câu hỏi (floor plan ↔ this floor, change đồ ↔ change tiền lẻ, panel pin ↔ panel hội đồng) hoặc phát âm na ná (work/walk, copy/coffee, hire/higher) → mạnh dạn gạch bỏ!"
  },
  {
    badge: "🖐️ KỸ THUẬT #4",
    type: "info",
    title: "Kỹ thuật 3 ngón tay & Câu trả lời Vạn năng",
    body: "Nghe A/B/C bấm nút ✕ gạch ngay phương án bẫy để khỏi quên câu A. Bí quá không nghe rõ → ưu tiên câu Vạn năng: 'I haven't heard yet', 'Ask [tên]', 'It hasn't been decided', 'It depends on...' (tỷ lệ đúng 70–80%)."
  }
];

const PART2_GROUPS = [
  { id: "p2_wh",     name: "Nhóm 1: Wh- cơ bản (Who, Where, When, Why, What, Which)", short: "1. Wh- cơ bản" },
  { id: "p2_how",    name: "Nhóm 2: Biến thể HOW (How, How long/often/much/soon/come/about)", short: "2. Biến thể HOW" },
  { id: "p2_choice", name: "Nhóm 3: Câu hỏi Lựa chọn (A or B?)", short: "3. Lựa chọn A or B" },
  { id: "p2_yesno",  name: "Nhóm 4: Yes/No, Câu hỏi đuôi & Phủ định", short: "4. Yes/No & Phủ định" },
  { id: "p2_stmt",   name: "Nhóm 5: Câu Trần thuật (Statement) & Yêu cầu/Đề nghị", short: "5. Trần thuật & Đề nghị" }
];

const PART2_FORMULAS = [
  {
    group: "p2_wh",
    title: "1. Câu hỏi Wh- cơ bản (Who, Where, When, Why, What, Which)",
    rule: "GẠCH NGAY mọi đáp án mở đầu bằng Yes / No / Sure / Of course!",
    rows: [
      { cue: "WHO (Ai)", direct: "Tên riêng (Ms. Park), chức danh (the manager), phòng ban (HR, accounting), đại từ (I did, nobody)", indirect: "Chỉ nơi chứa thông tin (Check the schedule) / Chưa phân công (It hasn't been assigned yet)", sampleQ: "Who's leading the workshop?", sampleA: "Ms. Chen from Marketing." },
      { cue: "WHERE (Ở đâu)", direct: "Giới từ nơi chốn (in, on, at, next to, by, across from, upstairs), tên phòng/khu vực (lobby, top drawer)", indirect: "Chỉ người đang giữ vật (Ask Mark, he had it last) / Không cần tìm nữa", sampleQ: "Where did you put the invoices?", sampleA: "In the top drawer." },
      { cue: "WHEN (Khi nào)", direct: "Giới từ thời gian (at, on, in, by, until, before, after), trạng từ (tomorrow, next week, right after...)", indirect: "Báo điều kiện/đang sửa (They're still replacing the tiles) / Đã hoãn (It's been postponed)", sampleQ: "When will the pool reopen?", sampleA: "They're still replacing the tile around the edge." },
      { cue: "WHY (Tại sao)", direct: "Because..., Since..., Due to..., To + V (để làm gì), For + Danh từ", indirect: "Nêu thẳng sự cố/nguyên nhân (bỏ luôn chữ Because) / Không biết lý do", sampleQ: "Why was the flight delayed?", sampleA: "Because of the heavy fog." },
      { cue: "WHAT (Cái gì)", direct: "Bắt danh từ ngay sau What: What time (giờ), What kind (loại), What color/size (màu/cỡ)", indirect: "What do you think of...? → khen/chê (It's impressive) / What happened? → kể sự cố", sampleQ: "What did you think of the keynote speech?", sampleA: "It was really inspiring." },
      { cue: "WHICH (Cái nào)", direct: "The + Danh từ (The blue one, the ballad), Either / Neither / Both", indirect: "Nhường lựa chọn (Whichever is cheaper) / Đang cân nhắc (I'm still comparing them)", sampleQ: "Which song did you want me to mix first?", sampleA: "The ballad we recorded yesterday." }
    ]
  },
  {
    group: "p2_how",
    title: "2. Các biến thể của HOW (Bắt buộc nghe dính 2 chữ đầu!)",
    rule: "Bỏ lỡ chữ ngay sau 'How' là dính bẫy ngay (VD: How long ≠ When). Vẫn GẠCH Yes/No!",
    rows: [
      { cue: "HOW (Cách làm / Cảm nhận)", direct: "By + V-ing / By train / You'll need to... (hướng dẫn) • Hoặc khen/chê (Pretty good, I skipped it)", indirect: "Chỉ người hỗ trợ (The information desk can help with that)", sampleQ: "How do I print my boarding pass?", sampleA: "You'll need to scan your passport first." },
      { cue: "HOW LONG (Bao lâu)", direct: "Khoảng thời gian: For + (3 days), About/Around + (20 minutes), Since Monday, Until Friday", indirect: "CẢNH GIÁC BẪY: Đáp án ghi mốc giờ cố định (At 3 PM) → SAI (đó là When)!", sampleQ: "How long will the inspection take?", sampleA: "About forty-five minutes." },
      { cue: "HOW OFTEN (Tần suất)", direct: "Once / Twice a week, Every Friday, Every other month, Daily, Weekly, Rarely", indirect: "Báo tùy tình huống (Only when we get a big shipment)", sampleQ: "How often do you back up the files?", sampleA: "Every evening before I leave." },
      { cue: "HOW MUCH / MANY (Giá / Số lượng)", direct: "Con số, tiền tệ ($50, free of charge), ước lượng (About a dozen, roughly half, at least twenty)", indirect: "Chưa kiểm đếm (Let me check the invoice)", sampleQ: "How much is the registration fee?", sampleA: "Fifty dollars per person." },
      { cue: "HOW SOON (Bao lâu nữa xong)", direct: "In + khoảng thời gian (in ten minutes), By Friday, Right away, As soon as possible", indirect: "Chờ yếu tố khác (As soon as the manager signs off)", sampleQ: "How soon can you finish the layout?", sampleA: "I should have it ready by noon." },
      { cue: "HOW FAR (Bao xa)", direct: "Khoảng cách (two miles, three blocks away) hoặc thời gian đi bộ/lái xe (a ten-minute walk)", indirect: "Ngay gần đây (Just across the street)", sampleQ: "How far is the train station from here?", sampleA: "It's about a ten-minute walk." },
      { cue: "HOW COME (= WHY)", direct: "Hỏi lý do kiểu thân mật! Đáp án nêu nguyên nhân/sự cố giống hệt Why", indirect: "Không có chữ Because nhưng nêu trực tiếp tình huống", sampleQ: "How come the lights are still on?", sampleA: "The cleaning crew is still working." },
      { cue: "HOW ABOUT / WHAT ABOUT", direct: "Lời gợi ý rủ rê → Đồng ý (That sounds great / Good idea) hoặc Từ chối kèm lý do", indirect: "Đề xuất phương án khác (Let's try Thursday instead)", sampleQ: "How about grabbing lunch after the meeting?", sampleA: "Sounds great, I'm starving." }
    ]
  },
  {
    group: "p2_choice",
    title: "3. Câu hỏi Lựa chọn (Có chữ OR ở giữa: A or B?)",
    rule: "GẠCH NGAY đáp án có Yes / No! Giọng đọc hay lên ở A và xuống ở B.",
    rows: [
      { cue: "Chọn 1 (Dùng đồng nghĩa)", direct: "Không lặp nguyên từ A/B mà dùng từ đồng nghĩa hoặc tính chất (train → rail, window → view)", indirect: "Nêu lý do ngầm chọn 1 bên", sampleQ: "Should we take the train or drive?", sampleA: "Let's go by rail." },
      { cue: "Chọn cả 2 / Không chọn", direct: "Both of them / Neither one / Either one is fine with me", indirect: "Tùy người kia quyết định", sampleQ: "Would you like coffee or tea?", sampleA: "Either one is fine, thanks." },
      { cue: "Nhường quyền quyết định", direct: "It's up to you / I don't mind / Whichever you prefer / I have no preference", indirect: "Hỏi ý người thứ 3", sampleQ: "Should we hold the seminar in Room A or Room B?", sampleA: "Whichever has more chairs." },
      { cue: "Phương án thứ 3 (Nâng cao)", direct: "Từ chối cả A và B, đưa ra phương án C (Actually, I'm only free after lunch)", indirect: "Báo cả 2 đều không ổn", sampleQ: "Should we meet at nine or ten?", sampleA: "Actually, I'm only free after lunch." }
    ]
  },
  {
    group: "p2_yesno",
    title: "4. Câu hỏi Yes/No, Câu hỏi đuôi (..., isn't it?) & Phủ định (Isn't...?)",
    rule: "Ưu tiên Yes/No/Sure/Actually. Ở câu phủ định: BỎ CHỮ 'NOT' RA KHỎI ĐẦU — Đã làm = YES, Chưa làm = NO!",
    rows: [
      { cue: "Yes/No chuẩn (Do/Did/Has/Will/Can)", direct: "Có Yes / No / Sure / Of course / Definitely / Not yet / I'm afraid not", indirect: "Không có Yes/No → nêu bằng chứng ngầm đồng ý hoặc từ chối", sampleQ: "Has tonight's performance been postponed?", sampleA: "No, it's still starting at seven thirty." },
      { cue: "Phủ định (Isn't/Didn't/Haven't...)", direct: "Ngược tiếng Việt! Sự thật ĐÚNG/ĐÃ LÀM → YES; sự thật SAI/CHƯA LÀM → NO", indirect: "Trả lời thẳng sự thật (Actually, I sent it an hour ago)", sampleQ: "Didn't you email the client yet?", sampleA: "No, I'll send it right after lunch." },
      { cue: "Câu hỏi đuôi (..., isn't it?)", direct: "Xác nhận thông tin hoặc nêu cảm nhận / lý do đồng tình", indirect: "Giải thích nguyên nhân (They're trying out a new sound system)", sampleQ: "The music in here is really loud today, isn't it?", sampleA: "They're trying out a new sound system." },
      { cue: "Would you mind + V-ing?", direct: "Bẫy kinh điển! Muốn ĐỒNG Ý làm giúp → nói 'No / Not at all / Of course not' (Không phiền đâu!)", indirect: "Sure, go right ahead", sampleQ: "Would you mind closing the window?", sampleA: "Not at all, it is getting chilly." }
    ]
  },
  {
    group: "p2_stmt",
    title: "5. Câu Trần thuật (Statement) & Yêu cầu / Đề nghị",
    rule: "Không có từ để hỏi → GẠCH NGAY câu lặp từ/đa nghĩa; bắt Giải pháp, Đồng tình hoặc Từ chối kèm lý do!",
    rows: [
      { cue: "Nêu sự cố / Than phiền", direct: "Đưa ra giải pháp ngay (I'll call a technician / There's a restroom past the elevators)", indirect: "Trấn an (Don't worry, it's already fixed)", sampleQ: "The self-checkout machine is jammed again.", sampleA: "I'll go find a technician right now." },
      { cue: "Thông báo tin tức / Kế hoạch", direct: "Nhận xét cảm xúc (He'll be hard to replace / We won't pay as much) hoặc liên hệ bản thân", indirect: "Hỏi thêm chi tiết thực tế", sampleQ: "Our copy editor is leaving next month.", sampleA: "He'll be hard to replace." },
      { cue: "Đề nghị / Gợi ý (We should / Why don't we)", direct: "Đồng tình (I was going to suggest the same thing / Good idea) hoặc Từ chối khéo kèm lý do", indirect: "Đề xuất thời điểm hoặc phương án khác", sampleQ: "Why don't we take a short break?", sampleA: "Good idea—I could use some coffee." }
    ]
  }
];

const PART2_UNIVERSAL = [
  {
    group: "1. Chưa biết / Chưa quyết định",
    items: [
      { en: "I haven't heard yet.", vi: "Tôi vẫn chưa nghe nói gì." },
      { en: "It hasn't been decided yet.", vi: "Việc đó vẫn chưa được quyết định." },
      { en: "I'm not sure, let me check my calendar.", vi: "Tôi không chắc, để tôi xem lại lịch." },
      { en: "I have no idea.", vi: "Tôi hoàn toàn không biết." }
    ]
  },
  {
    group: "2. Đẩy sang người khác / Nguồn tin",
    items: [
      { en: "You'd better check with the manager.", vi: "Bạn nên hỏi lại quản lý thì hơn." },
      { en: "Ms. Park is in charge of that.", vi: "Cô Park phụ trách việc đó." },
      { en: "It's posted on the company website.", vi: "Thông tin đã đăng trên web công ty rồi." },
      { en: "Check the email I sent earlier.", vi: "Xem lại email tôi gửi lúc nãy nhé." }
    ]
  },
  {
    group: "3. Tùy thuộc vào điều kiện",
    items: [
      { en: "It depends on the weather.", vi: "Còn tùy thuộc vào thời tiết." },
      { en: "It depends on the client's schedule.", vi: "Còn tùy lịch trình của khách hàng." },
      { en: "It depends on our budget.", vi: "Còn tùy vào ngân sách của chúng ta." },
      { en: "We'll have to see how the meeting goes.", vi: "Phải xem cuộc họp diễn ra thế nào đã." }
    ]
  },
  {
    group: "4. Hỏi ngược lại để xác nhận (Rất hay ra đề mới)",
    items: [
      { en: "Which one do you mean?", vi: "Ý bạn là cái nào cơ?" },
      { en: "Are you sure about that?", vi: "Bạn có chắc về chuyện đó không?" },
      { en: "Didn't you get my memo?", vi: "Bạn chưa nhận được thông báo của tôi à?" },
      { en: "Isn't that scheduled for tomorrow?", vi: "Chẳng phải việc đó xếp lịch vào ngày mai sao?" }
    ]
  }
];

const PART2_POLYSEMY = [
  { word: "floor",  m1: "Mặt bằng (floor plan)", m2: "Tầng lầu (come up to this floor)" },
  { word: "change", m1: "Thay đồ / Thay đổi", m2: "Tiền lẻ / Tiền thừa (got change)" },
  { word: "panel",  m1: "Tấm pin (solar panel)", m2: "Hội đồng / Ban giám khảo (the panel meets)" },
  { word: "book",   m1: "Đặt chỗ (book a flight/room)", m2: "Quyển sách (read a book)" },
  { word: "check",  m1: "Kiểm tra (check the report)", m2: "Tờ séc / Hóa đơn (pay by check)" },
  { word: "charge", m1: "Phụ trách (in charge of)", m2: "Sạc pin / Tính phí (charge the battery)" },
  { word: "order",  m1: "Đơn đặt hàng (place an order)", m2: "Hư hỏng / Trật tự (out of order)" },
  { word: "board",  m1: "Lên máy bay (boarding pass)", m2: "Ban giám đốc (board of directors)" },
  { word: "sign",   m1: "Ký tên (sign the contract)", m2: "Biển báo (a road sign)" }
];

const PART2_SIMILAR_SOUNDS = [
  { words: "work ↔ walk", speak: "work, walk", vi: "làm việc ↔ đi bộ" },
  { words: "copy ↔ coffee", speak: "copy, coffee", vi: "bản sao ↔ cà phê" },
  { words: "right ↔ write", speak: "right, write", vi: "đúng / bên phải ↔ viết" },
  { words: "late ↔ later", speak: "late, later", vi: "trễ ↔ sau đó" },
  { words: "hire ↔ higher", speak: "hire, higher", vi: "tuyển dụng ↔ cao hơn" },
  { words: "sign ↔ design ↔ assign", speak: "sign, design, assign", vi: "ký tên ↔ thiết kế ↔ giao việc" },
  { words: "leave ↔ live ↔ leaf", speak: "leave, live, leaf", vi: "rời đi ↔ sống ↔ chiếc lá" },
  { words: "store ↔ story ↔ storage", speak: "store, story, storage", vi: "cửa hàng ↔ tầng/chuyện ↔ kho" },
  { words: "file ↔ flight ↔ find", speak: "file, flight, find", vi: "hồ sơ ↔ chuyến bay ↔ tìm thấy" },
  { words: "price ↔ prize", speak: "price, prize", vi: "giá cả ↔ giải thưởng" },
  { words: "ship ↔ shift ↔ sheet", speak: "ship, shift, sheet", vi: "giao hàng/tàu ↔ ca làm ↔ tờ giấy" },
  { words: "plan ↔ plant ↔ plane", speak: "plan, plant, plane", vi: "kế hoạch ↔ nhà máy/cây ↔ máy bay" }
];

// 60 câu luyện nghe Part 2 chuẩn ETS (50 Lõi 450+ / 10 Mở rộng 550+)
// cueKey dùng cho Mode "Phản xạ 2 chữ đầu": 'wh_place' | 'wh_time' | 'wh_person' | 'wh_reason' | 'wh_how_info' | 'choice' | 'yesno' | 'stmt'
const PART2_QUESTIONS = [
  // ==================== NHÓM 1: WH- CƠ BẢN (14 CÂU) ====================
  {
    id: "p2_1", group: "p2_wh", core: true, tag: "Where (Ở đâu)", cueKey: "wh_place",
    firstWords: "Where did Bridget...",
    question: "Where did Bridget put the floor plans for the client meeting?",
    questionVi: "Bridget đã để các bản vẽ mặt bằng cho cuộc họp khách hàng ở đâu?",
    options: [
      { key: "A", text: "She stacked them on the drafting table.", vi: "Cô ấy xếp chúng trên bàn vẽ.", trapTag: "✅ Trả lời thẳng bằng giới từ nơi chốn 'on the drafting table'" },
      { key: "B", text: "So the client could review the layout.", vi: "Để khách hàng có thể xem bố cục.", trapTag: "🚫 Nhầm từ hỏi: 'So...' trả lời cho Why (tại sao) + lặp 'client'" },
      { key: "C", text: "A long line at the print room.", vi: "Một hàng dài ở phòng in.", trapTag: "🚫 Bẫy ngữ cảnh văn phòng (print room), không trả lời vị trí đặt bản vẽ" }
    ],
    answer: "A",
    tip: "Nghe 'Where' → bật ra-đa săn giới từ nơi chốn ('on the drafting table'). Loại B vì trả lời mục đích (Why)."
  },
  {
    id: "p2_2", group: "p2_wh", core: true, tag: "Where (Ở đâu)", cueKey: "wh_place",
    firstWords: "Where do we leave...",
    question: "Where do we leave the outgoing packages for pickup?",
    questionVi: "Chúng ta để các gói hàng chờ gửi đi ở đâu?",
    options: [
      { key: "A", text: "The courier picks up at four.", vi: "Nhân viên giao nhận lấy hàng lúc bốn giờ.", trapTag: "🚫 Bẫy lặp từ 'picks up' + nhầm sang thời gian (When)" },
      { key: "B", text: "On the shelf by the loading door.", vi: "Trên kệ bên cạnh cửa bốc hàng.", trapTag: "✅ Chuẩn 100%: giới từ nơi chốn 'On the shelf by...'" },
      { key: "C", text: "Yes, I've packed them already.", vi: "Vâng, tôi đã đóng gói chúng rồi.", trapTag: "🚫 Gạch ngay 1 giây: Câu hỏi Where không bao giờ trả lời Yes!" }
    ],
    answer: "B",
    tip: "Nghe 'Where' → gạch ngay C (có 'Yes') và A (lặp 'picks up' + nói giờ). Chốt ngay B ('On the shelf')."
  },
  {
    id: "p2_3", group: "p2_wh", core: true, tag: "Where (Gián tiếp)", cueKey: "wh_place",
    firstWords: "Where did you put...",
    question: "Where did you put the quarterly invoices?",
    questionVi: "Bạn đã để các hóa đơn theo quý ở đâu rồi?",
    options: [
      { key: "A", text: "About two hundred dollars.", vi: "Khoảng hai trăm đô la.", trapTag: "🚫 Nhầm từ hỏi: trả lời giá tiền (How much)" },
      { key: "B", text: "I handed them to Sarah.", vi: "Tôi đã đưa chúng cho Sarah rồi.", trapTag: "✅ Đáp án gián tiếp chuẩn ETS: chỉ người đang giữ đồ vật" },
      { key: "C", text: "No, they aren't due until Friday.", vi: "Không, đến thứ Sáu mới đến hạn.", trapTag: "🚫 Gạch ngay: Câu hỏi Where không trả lời 'No'!" }
    ],
    answer: "B",
    tip: "Where không có giới từ in/on/at? Loại C ('No') và A (tiền) → chốt B (đưa cho người khác giữ)."
  },
  {
    id: "p2_4", group: "p2_wh", core: true, tag: "Who (Ai)", cueKey: "wh_person",
    firstWords: "Who's in charge of...",
    question: "Who's in charge of booking the guest interviews?",
    questionVi: "Ai phụ trách việc đặt lịch phỏng vấn khách mời?",
    options: [
      { key: "A", text: "Ms. Ferreira takes care of that.", vi: "Bà Ferreira lo việc đó.", trapTag: "✅ Chuẩn 100%: Tên riêng (Ms. Ferreira) + 'takes care of' = 'in charge of'" },
      { key: "B", text: "Usually right before the morning show.", vi: "Thường ngay trước chương trình buổi sáng.", trapTag: "🚫 Nhầm từ hỏi: trả lời thời gian (When)" },
      { key: "C", text: "The studio's booked all afternoon.", vi: "Phòng thu đã được đặt kín cả chiều.", trapTag: "🚫 Bẫy lặp từ 'booked' (booking ↔ booked)" }
    ],
    answer: "A",
    tip: "Nghe 'Who' → bắt ngay tên riêng 'Ms. Ferreira'. Loại C vì lặp từ 'booked', loại B vì trả lời giờ."
  },
  {
    id: "p2_5", group: "p2_wh", core: true, tag: "Who (Phòng ban)", cueKey: "wh_person",
    firstWords: "Who should I contact...",
    question: "Who should I contact about repairing the office printer?",
    questionVi: "Tôi nên liên hệ với ai về việc sửa máy in văn phòng?",
    options: [
      { key: "A", text: "Yes, we need more paper.", vi: "Vâng, chúng ta cần thêm giấy.", trapTag: "🚫 Gạch ngay 1 giây: Câu hỏi Who không trả lời Yes!" },
      { key: "B", text: "On the second floor near the stairs.", vi: "Ở tầng hai gần cầu thang.", trapTag: "🚫 Nhầm từ hỏi: trả lời vị trí (Where)" },
      { key: "C", text: "Try calling the IT department.", vi: "Hãy thử gọi cho phòng công nghệ thông tin.", trapTag: "✅ Chuẩn Who: tên phòng ban (the IT department)" }
    ],
    answer: "C",
    tip: "Đáp án cho 'Who' ngoài tên riêng còn hay là chức danh hoặc phòng ban (IT, HR, Accounting)."
  },
  {
    id: "p2_6", group: "p2_wh", core: false, tag: "Who (Gián tiếp / Vạn năng)", cueKey: "wh_person",
    firstWords: "Who's leading tomorrow's...",
    question: "Who's leading tomorrow's safety training?",
    questionVi: "Ai sẽ chủ trì buổi tập huấn an toàn ngày mai?",
    options: [
      { key: "A", text: "In the main conference room.", vi: "Ở phòng hội nghị chính.", trapTag: "🚫 Nhầm từ hỏi: trả lời nơi chốn (Where)" },
      { key: "B", text: "It hasn't been decided yet.", vi: "Việc đó vẫn chưa được quyết định.", trapTag: "✅ Câu trả lời Vạn năng ('It hasn't been decided yet')!" },
      { key: "C", text: "Sure, I'll attend the session.", vi: "Chắc rồi, tôi sẽ tham gia buổi đó.", trapTag: "🚫 Gạch ngay: Câu hỏi Who không mở đầu bằng 'Sure'!" }
    ],
    answer: "B",
    tip: "Hỏi 'Who' mà không nghe thấy tên người → câu Vạn năng 'It hasn't been decided yet' là đáp án chuẩn!"
  },
  {
    id: "p2_7", group: "p2_wh", core: true, tag: "When (Khi nào)", cueKey: "wh_time",
    firstWords: "When is tomorrow's...",
    question: "When is tomorrow's town-hall meeting supposed to start?",
    questionVi: "Cuộc họp thị trấn ngày mai dự kiến bắt đầu khi nào?",
    options: [
      { key: "A", text: "The deputy mayor will be leading it.", vi: "Phó thị trưởng sẽ chủ trì cuộc họp.", trapTag: "🚫 Nhầm từ hỏi: trả lời người (Who)" },
      { key: "B", text: "I met the organizers yesterday.", vi: "Tôi đã gặp ban tổ chức hôm qua.", trapTag: "🚫 Bẫy gần âm/cùng gốc 'meeting ↔ met' + lệch thì quá khứ" },
      { key: "C", text: "It's actually been rescheduled for next week.", vi: "Thực ra nó đã được dời sang tuần sau rồi.", trapTag: "✅ Chuẩn When: mốc thời gian 'next week' + báo dời lịch" }
    ],
    answer: "C",
    tip: "Nghe 'When' → săn mốc thời gian tương lai ('next week'). Loại A (người) và B (quá khứ 'yesterday')."
  },
  {
    id: "p2_8", group: "p2_wh", core: false, tag: "When (Gián tiếp — Bẫy giờ)", cueKey: "wh_time",
    firstWords: "When will the...",
    question: "When will the swimming pool reopen?",
    questionVi: "Khi nào hồ bơi sẽ mở cửa trở lại?",
    options: [
      { key: "A", text: "They're still replacing the tile around the edge.", vi: "Họ vẫn đang thay gạch xung quanh thành bể.", trapTag: "✅ Trả lời gián tiếp chuẩn ETS: báo vẫn đang sửa nên chưa mở lại được" },
      { key: "B", text: "Would you like a schedule of our fitness classes?", vi: "Bạn có muốn lịch các lớp thể dục không?", trapTag: "🚫 Lạc đề sang lớp thể dục" },
      { key: "C", text: "The main doors open at six each morning.", vi: "Cửa chính mở lúc sáu giờ mỗi sáng.", trapTag: "🚫 Bẫy lặp từ 'reopen ↔ open' + nói giờ mở cửa hàng ngày (each morning)" }
    ],
    answer: "A",
    tip: "Cảnh giác bẫy When kiểu mới: Câu C bẫy chữ 'open at six each morning' (lịch cố định hàng ngày ≠ ngày mở cửa lại sau sửa chữa)."
  },
  {
    id: "p2_9", group: "p2_wh", core: true, tag: "Why (Tại sao — Because)", cueKey: "wh_reason",
    firstWords: "Why did Ramona...",
    question: "Why did Ramona move up the start time for today's delivery shift?",
    questionVi: "Tại sao Ramona dời sớm giờ bắt đầu ca giao hàng hôm nay?",
    options: [
      { key: "A", text: "Because a big client needs an early drop-off.", vi: "Vì một khách hàng lớn cần giao hàng sớm.", trapTag: "✅ Ăn chắc 100%: 'Because...' trả lời thẳng cho Why" },
      { key: "B", text: "She shifted the boxes to the back.", vi: "Cô ấy đã chuyển các hộp ra phía sau.", trapTag: "🚫 Bẫy đa nghĩa/lặp từ 'shift (ca làm) ↔ shifted (chuyển)'" },
      { key: "C", text: "The van wouldn't start this morning.", vi: "Xe van không nổ máy sáng nay.", trapTag: "🚫 Bẫy lặp từ 'start (bắt đầu ca) ↔ start (nổ máy)' + trái logic dời sớm" }
    ],
    answer: "A",
    tip: "Nghe 'Why' → bắt ngay 'Because...'. Loại B (lặp 'shift') và C (lặp 'start')."
  },
  {
    id: "p2_10", group: "p2_wh", core: true, tag: "Why (Tại sao — To + V)", cueKey: "wh_reason",
    firstWords: "Why are you staying...",
    question: "Why are you staying late at the office tonight?",
    questionVi: "Tại sao tối nay bạn ở lại văn phòng muộn thế?",
    options: [
      { key: "A", text: "Around eight o'clock.", vi: "Khoảng tám giờ.", trapTag: "🚫 Nhầm từ hỏi: trả lời giờ (When / What time)" },
      { key: "B", text: "Yes, I'll see you later.", vi: "Vâng, hẹn gặp bạn sau.", trapTag: "🚫 Gạch ngay: Why không trả lời 'Yes' + bẫy gần âm 'late ↔ later'" },
      { key: "C", text: "To finish the budget report.", vi: "Để hoàn thành báo cáo ngân sách.", trapTag: "✅ Chuẩn Why: 'To + V' (để làm gì)" }
    ],
    answer: "C",
    tip: "Ngoài 'Because', mẫu 'To + V' (Để làm gì) là đáp án chuẩn kinh điển cho câu hỏi 'Why'!"
  },
  {
    id: "p2_11", group: "p2_wh", core: true, tag: "Which (Cái nào)", cueKey: "wh_how_info",
    firstWords: "Which song did...",
    question: "Which song did you want me to mix first?",
    questionVi: "Bạn muốn tôi hòa âm bài hát nào trước?",
    options: [
      { key: "A", text: "Thanks, I appreciate the update.", vi: "Cảm ơn, tôi đánh giá cao thông tin cập nhật.", trapTag: "🚫 Câu xã giao lạc quẻ" },
      { key: "B", text: "With the studio microphone.", vi: "Bằng micro phòng thu.", trapTag: "🚫 Nhầm từ hỏi: trả lời công cụ/cách thức (How)" },
      { key: "C", text: "The ballad we recorded yesterday.", vi: "Bản ballad chúng ta đã thu hôm qua.", trapTag: "✅ Chuẩn Which: 'The + danh từ cụ thể' (ballad = 1 bài hát)" }
    ],
    answer: "C",
    tip: "Nghe 'Which + danh từ (song)' → săn 'The + tên cụ thể' (The ballad...). Loại B vì 'With...' trả lời cho How."
  },
  {
    id: "p2_12", group: "p2_wh", core: true, tag: "Which (Lựa chọn/Nhường)", cueKey: "wh_how_info",
    firstWords: "Which printer should...",
    question: "Which printer should I use for these color brochures?",
    questionVi: "Tôi nên dùng máy in nào cho mấy tờ rơi màu này?",
    options: [
      { key: "A", text: "About five hundred copies.", vi: "Khoảng năm trăm bản.", trapTag: "🚫 Nhầm từ hỏi: trả lời số lượng (How many)" },
      { key: "B", text: "The one by the reception desk.", vi: "Cái ở cạnh quầy lễ tân ấy.", trapTag: "✅ Chuẩn Which: 'The one...' chỉ đích danh 1 máy in" },
      { key: "C", text: "No, it's in black and white.", vi: "Không, nó là bản đen trắng.", trapTag: "🚫 Gạch ngay: Which không trả lời 'No'!" }
    ],
    answer: "B",
    tip: "Cụm 'The one...' (Cái mà...) xuất hiện cực đều làm đáp án đúng cho câu hỏi 'Which'!"
  },
  {
    id: "p2_13", group: "p2_wh", core: true, tag: "What time (Mấy giờ)", cueKey: "wh_time",
    firstWords: "What time does...",
    question: "What time does the shuttle bus to the airport leave?",
    questionVi: "Xe buýt trung chuyển ra sân bay rời bến lúc mấy giờ?",
    options: [
      { key: "A", text: "Right outside the north entrance.", vi: "Ngay bên ngoài lối vào phía bắc.", trapTag: "🚫 Nhầm từ hỏi: trả lời địa điểm (Where)" },
      { key: "B", text: "Every thirty minutes, starting at six.", vi: "Cứ ba mươi phút một chuyến, bắt đầu từ sáu giờ.", trapTag: "✅ Chuẩn What time: nêu giờ giấc/lịch chạy xe" },
      { key: "C", text: "No, I took a taxi instead.", vi: "Không, tôi đi taxi thay thế rồi.", trapTag: "🚫 Gạch ngay: What time không trả lời 'No'!" }
    ],
    answer: "B",
    tip: "Nghe 'What time' → săn giờ giấc hoặc tần suất lịch chạy; gạch ngay C ('No') và A (địa điểm)."
  },
  {
    id: "p2_14", group: "p2_wh", core: true, tag: "What do you think (Ý kiến)", cueKey: "wh_how_info",
    firstWords: "What did you think...",
    question: "What did you think of the new website design?",
    questionVi: "Bạn thấy thiết kế trang web mới thế nào?",
    options: [
      { key: "A", text: "It's much easier to navigate now.", vi: "Bây giờ dễ điều hướng hơn nhiều.", trapTag: "✅ Chuẩn hỏi ý kiến: nhận xét/khen tính chất trang web" },
      { key: "B", text: "Please sign at the bottom.", vi: "Vui lòng ký ở phía dưới.", trapTag: "🚫 Bẫy gần âm 'design ↔ sign'" },
      { key: "C", text: "Yes, I updated it yesterday.", vi: "Vâng, tôi đã cập nhật hôm qua.", trapTag: "🚫 Gạch ngay: What không trả lời 'Yes'!" }
    ],
    answer: "A",
    tip: "Nghe 'What did you think of...' (hỏi ý kiến) → chọn câu khen/chê. Gạch C ('Yes') và B (bẫy âm design/sign)."
  },

  // ==================== NHÓM 2: BIẾN THỂ CỦA HOW (12 CÂU) ====================
  {
    id: "p2_15", group: "p2_how", core: true, tag: "How do I... (Cách làm)", cueKey: "wh_how_info",
    firstWords: "How do I print...",
    question: "How do I print my boarding pass at this kiosk?",
    questionVi: "Làm thế nào để tôi in thẻ lên máy bay tại ki-ốt này?",
    options: [
      { key: "A", text: "You'll need to scan your passport first.", vi: "Bạn sẽ cần quét hộ chiếu trước.", trapTag: "✅ Chuẩn 'How do I...': câu hướng dẫn thao tác 'You'll need to...'" },
      { key: "B", text: "Boarding begins at gate fourteen.", vi: "Việc lên máy bay bắt đầu ở cổng 14.", trapTag: "🚫 Bẫy lặp từ 'boarding' + trả lời Where/When" },
      { key: "C", text: "I printed mine at home this morning.", vi: "Tôi đã in thẻ của tôi ở nhà sáng nay.", trapTag: "🚫 Bẫy lặp từ 'print ↔ printed'" }
    ],
    answer: "A",
    tip: "Nghe 'How do I...' (hỏi cách làm) → săn mẫu hướng dẫn 'You'll need to... / First...'. Loại B, C vì lặp từ."
  },
  {
    id: "p2_16", group: "p2_how", core: true, tag: "How do I... (Cách làm)", cueKey: "wh_how_info",
    firstWords: "How do I submit...",
    question: "How do I submit my monthly expense report?",
    questionVi: "Làm thế nào để tôi nộp báo cáo chi phí hàng tháng?",
    options: [
      { key: "A", text: "Anything over fifty dollars counts.", vi: "Bất cứ khoản nào trên 50 đô đều được tính.", trapTag: "🚫 Nói về điều kiện số tiền, không chỉ cách nộp" },
      { key: "B", text: "Before the fifth of each month.", vi: "Trước ngày mùng năm hàng tháng.", trapTag: "🚫 Nhầm từ hỏi: trả lời thời hạn (When)" },
      { key: "C", text: "You'll need to email the receipts to accounting.", vi: "Bạn cần gửi email hóa đơn cho phòng kế toán.", trapTag: "✅ Chuẩn 'How do I...': hướng dẫn cách nộp 'You'll need to email...'" }
    ],
    answer: "C",
    tip: "Phân biệt rõ: 'Before the fifth' trả lời cho When; 'You'll need to email...' trả lời cho How!"
  },
  {
    id: "p2_17", group: "p2_how", core: true, tag: "How do I get to... (Đẩy trách nhiệm)", cueKey: "wh_how_info",
    firstWords: "How do I get to...",
    question: "How do I get to the cardiology ward?",
    questionVi: "Làm thế nào để tôi đi đến khoa tim mạch?",
    options: [
      { key: "A", text: "To visit my grandfather.", vi: "Để thăm ông tôi.", trapTag: "🚫 Nhầm từ hỏi: 'To + V' trả lời cho Why (tại sao đến)" },
      { key: "B", text: "Yes, the heart tests came back fine.", vi: "Vâng, kết quả xét nghiệm tim đều ổn.", trapTag: "🚫 Gạch ngay: How không trả lời 'Yes'!" },
      { key: "C", text: "The information desk can help with that.", vi: "Quầy thông tin có thể giúp bạn việc đó.", trapTag: "✅ Câu trả lời Vạn năng kiểu đẩy nguồn hỗ trợ!" }
    ],
    answer: "C",
    tip: "Loại B trong 1 giây vì có 'Yes', loại A vì 'To visit...' là câu trả lời cho Why → chốt ngay C!"
  },
  {
    id: "p2_18", group: "p2_how", core: true, tag: "How did you like... (Cảm nhận)", cueKey: "wh_how_info",
    firstWords: "How did you like...",
    question: "How did you like yesterday's yoga class?",
    questionVi: "Bạn thấy lớp yoga hôm qua thế nào?",
    options: [
      { key: "A", text: "A yoga mat, please.", vi: "Cho tôi một tấm thảm yoga nhé.", trapTag: "🚫 Bẫy lặp từ 'yoga'" },
      { key: "B", text: "I ended up skipping it.", vi: "Cuối cùng tôi đã bỏ buổi học đó.", trapTag: "✅ Trả lời gián tiếp chuẩn ETS cho câu hỏi cảm nhận" },
      { key: "C", text: "Yes, I signed up.", vi: "Vâng, tôi đã đăng ký.", trapTag: "🚫 Gạch ngay 1 giây: How không bao giờ trả lời 'Yes'!" }
    ],
    answer: "B",
    tip: "Không cần hiểu chữ 'ended up skipping'! Chỉ cần gạch C ('Yes') và gạch A (lặp 'yoga') là ăn chắc B!"
  },
  {
    id: "p2_19", group: "p2_how", core: true, tag: "How long (Bao lâu — Bẫy giờ)", cueKey: "wh_time",
    firstWords: "How long will the...",
    question: "How long will the system maintenance take?",
    questionVi: "Việc bảo trì hệ thống sẽ kéo dài bao lâu?",
    options: [
      { key: "A", text: "At three o'clock sharp.", vi: "Đúng ba giờ.", trapTag: "🚫 BẪY KINH ĐIỂN: Mốc giờ 'At 3:00' trả lời cho When, KHÔNG phải How long!" },
      { key: "B", text: "Roughly two hours.", vi: "Khoảng hai tiếng đồng hồ.", trapTag: "✅ Chuẩn How long: khoảng thời gian ('Roughly two hours')" },
      { key: "C", text: "Two meters wide.", vi: "Rộng hai mét.", trapTag: "🚫 Bẫy nghĩa đen của 'long' (chiều dài vật lý ≠ khoảng thời gian)" }
    ],
    answer: "B",
    tip: "Nghe 'How long' → bắt khoảng thời gian (for / about / roughly + hours/days). Cấm chọn mốc giờ 'At 3:00'!"
  },
  {
    id: "p2_20", group: "p2_how", core: true, tag: "How often (Tần suất)", cueKey: "wh_time",
    firstWords: "How often do we...",
    question: "How often do we receive inventory deliveries?",
    questionVi: "Bao lâu một lần chúng ta nhận hàng nhập kho?",
    options: [
      { key: "A", text: "By freight truck.", vi: "Bằng xe tải chở hàng.", trapTag: "🚫 Nhầm từ hỏi: trả lời phương tiện (How)" },
      { key: "B", text: "At the back loading dock.", vi: "Tại khu bốc hàng phía sau.", trapTag: "🚫 Nhầm từ hỏi: trả lời nơi chốn (Where)" },
      { key: "C", text: "Twice a week, on Mondays and Thursdays.", vi: "Hai lần một tuần, vào thứ Hai và thứ Năm.", trapTag: "✅ Chuẩn How often: từ chỉ tần suất 'Twice a week'" }
    ],
    answer: "C",
    tip: "Nghe 'How often' → bật ra-đa tìm 'once / twice / every / weekly / daily'."
  },
  {
    id: "p2_21", group: "p2_how", core: true, tag: "How much (Giá tiền)", cueKey: "wh_how_info",
    firstWords: "How much does it...",
    question: "How much does it cost to park in the garage?",
    questionVi: "Đỗ xe trong nhà để xe tốn bao nhiêu tiền?",
    options: [
      { key: "A", text: "It's free for employees.", vi: "Miễn phí cho nhân viên.", trapTag: "✅ Chuẩn How much: giá cả = miễn phí ('free')" },
      { key: "B", text: "In the central park.", vi: "Trong công viên trung tâm.", trapTag: "🚫 Bẫy đa nghĩa 'park (đỗ xe) ↔ park (công viên)'" },
      { key: "C", text: "For about three hours.", vi: "Khoảng ba tiếng.", trapTag: "🚫 Nhầm từ hỏi: trả lời khoảng thời gian (How long)" }
    ],
    answer: "A",
    tip: "'How much' ngoài con số tiền tệ ($10, $50) còn cực hay có đáp án 'It's free / complimentary'!"
  },
  {
    id: "p2_22", group: "p2_how", core: true, tag: "How many (Số lượng)", cueKey: "wh_how_info",
    firstWords: "How many people...",
    question: "How many people signed up for the workshop?",
    questionVi: "Có bao nhiêu người đã đăng ký tham gia buổi hội thảo?",
    options: [
      { key: "A", text: "Next Tuesday afternoon.", vi: "Chiều thứ Ba tuần tới.", trapTag: "🚫 Nhầm từ hỏi: trả lời thời gian (When)" },
      { key: "B", text: "At least thirty so far.", vi: "Ít nhất ba mươi người tính đến giờ.", trapTag: "✅ Chuẩn How many: con số ước lượng ('At least thirty')" },
      { key: "C", text: "Please put your signature here.", vi: "Vui lòng ký tên của bạn ở đây.", trapTag: "🚫 Bẫy gần âm/cùng gốc 'signed up ↔ signature'" }
    ],
    answer: "B",
    tip: "Nghe 'How many' → săn con số (thirty, a dozen, around twenty...). Loại C vì bẫy âm 'sign'."
  },
  {
    id: "p2_23", group: "p2_how", core: true, tag: "How soon (Bao lâu nữa)", cueKey: "wh_time",
    firstWords: "How soon can you...",
    question: "How soon can you send over the revised contract?",
    questionVi: "Bao lâu nữa bạn có thể gửi bản hợp đồng đã chỉnh sửa?",
    options: [
      { key: "A", text: "Yes, I reviewed the terms.", vi: "Vâng, tôi đã xem các điều khoản.", trapTag: "🚫 Gạch ngay 1 giây: How soon không trả lời 'Yes'!" },
      { key: "B", text: "It's four pages long.", vi: "Nó dài bốn trang.", trapTag: "🚫 Nói độ dài tài liệu, không nói thời gian hoàn thành" },
      { key: "C", text: "Within the next twenty minutes.", vi: "Trong vòng hai mươi phút nữa.", trapTag: "✅ Chuẩn How soon: 'Within / In + khoảng thời gian tương lai gần'" }
    ],
    answer: "C",
    tip: "Nghe 'How soon' → săn 'In / Within + phút/giờ', 'By Friday', hoặc 'Right away'."
  },
  {
    id: "p2_24", group: "p2_how", core: true, tag: "How far (Bao xa)", cueKey: "wh_how_info",
    firstWords: "How far is the...",
    question: "How far is the convention center from our hotel?",
    questionVi: "Trung tâm hội nghị cách khách sạn chúng ta bao xa?",
    options: [
      { key: "A", text: "Only about a ten-minute walk.", vi: "Chỉ khoảng mười phút đi bộ thôi.", trapTag: "✅ Chuẩn How far: khoảng cách bằng thời gian đi bộ" },
      { key: "B", text: "We booked three rooms.", vi: "Chúng tôi đã đặt ba phòng.", trapTag: "🚫 Lạc đề sang số phòng khách sạn" },
      { key: "C", text: "No, it's too expensive.", vi: "Không, nó đắt quá.", trapTag: "🚫 Gạch ngay: How far không trả lời 'No'!" }
    ],
    answer: "A",
    tip: "Hỏi 'How far' rất hay trả lời bằng 'a ten-minute walk / drive' hoặc 'two blocks / three miles away'."
  },
  {
    id: "p2_25", group: "p2_how", core: true, tag: "How come (= Why)", cueKey: "wh_reason",
    firstWords: "How come the...",
    question: "How come the conference room lights are still on?",
    questionVi: "Sao đèn trong phòng họp vẫn còn bật thế?",
    options: [
      { key: "A", text: "By subway.", vi: "Bằng tàu điện ngầm.", trapTag: "🚫 BẪY KINH ĐIỂN: nhầm 'How come' với 'How (phương tiện)'!" },
      { key: "B", text: "The cleaning crew is still working in there.", vi: "Đội dọn vệ sinh vẫn đang làm việc trong đó.", trapTag: "✅ Chuẩn 'How come = Why': nêu trực tiếp nguyên nhân" },
      { key: "C", text: "Yes, it's very bright.", vi: "Vâng, rất sáng.", trapTag: "🚫 Gạch ngay: How come không trả lời 'Yes'!" }
    ],
    answer: "B",
    tip: "NHỚ KỸ: 'How come' = 'Why' (Tại sao), KHÔNG phải hỏi phương tiện ('By subway' là bẫy 100%)!"
  },
  {
    id: "p2_26", group: "p2_how", core: true, tag: "How about (Gợi ý)", cueKey: "stmt",
    firstWords: "How about taking...",
    question: "How about taking the client to the new Italian restaurant?",
    questionVi: "Hay là mình đưa khách hàng đến nhà hàng Ý mới mở nhé?",
    options: [
      { key: "A", text: "That sounds like a great idea.", vi: "Nghe có vẻ là một ý tưởng tuyệt vời đấy.", trapTag: "✅ Chuẩn lời gợi ý 'How about': đồng ý ('That sounds great')" },
      { key: "B", text: "About forty minutes ago.", vi: "Khoảng bốn mươi phút trước.", trapTag: "🚫 Bẫy lặp từ 'about' + trả lời thời gian quá khứ" },
      { key: "C", text: "She's from Italy.", vi: "Cô ấy đến từ Ý.", trapTag: "🚫 Bẫy cùng gốc từ 'Italian ↔ Italy'" }
    ],
    answer: "A",
    tip: "'How about / What about' là lời gợi ý → săn câu đồng ý ('Sounds great / Good idea') hoặc từ chối kèm lý do."
  },

  // ==================== NHÓM 3: CÂU HỎI LỰA CHỌN A OR B? (10 CÂU) ====================
  {
    id: "p2_27", group: "p2_choice", core: true, tag: "A or B? (Đồng nghĩa)", cueKey: "choice",
    firstWords: "Should we take the train or drive...?",
    question: "Should we take the train or drive to the regional office?",
    questionVi: "Chúng ta nên đi tàu hỏa hay lái xe đến văn phòng khu vực?",
    options: [
      { key: "A", text: "Yes, we should leave early.", vi: "Vâng, chúng ta nên đi sớm.", trapTag: "🚫 Gạch ngay 1 giây: Câu lựa chọn 'or' không trả lời Yes!" },
      { key: "B", text: "Let's go by rail—traffic is terrible today.", vi: "Đi bằng đường sắt đi — hôm nay kẹt xe kinh khủng.", trapTag: "✅ Chọn 1 trong 2 bằng từ đồng nghĩa: 'rail' = 'train'" },
      { key: "C", text: "The training session starts at nine.", vi: "Buổi tập huấn bắt đầu lúc chín giờ.", trapTag: "🚫 Bẫy gần âm/cùng gốc 'train (tàu) ↔ training (tập huấn)'" }
    ],
    answer: "B",
    tip: "Nghe thấy 'or' → gạch ngay A ('Yes') và C (bẫy 'train/training'). 'rail' là đồng nghĩa của 'train'!"
  },
  {
    id: "p2_28", group: "p2_choice", core: true, tag: "A or B? (Either)", cueKey: "choice",
    firstWords: "Would you prefer ... Tuesday or Wednesday?",
    question: "Would you prefer to meet on Tuesday or Wednesday?",
    questionVi: "Bạn thích họp vào thứ Ba hay thứ Tư hơn?",
    options: [
      { key: "A", text: "Yes, I prefer morning meetings.", vi: "Vâng, tôi thích họp buổi sáng.", trapTag: "🚫 Gạch ngay: A or B không trả lời 'Yes' + lặp 'prefer'" },
      { key: "B", text: "At the main branch.", vi: "Tại chi nhánh chính.", trapTag: "🚫 Nhầm sang địa điểm (Where)" },
      { key: "C", text: "Either day works for me.", vi: "Ngày nào cũng tiện cho tôi cả.", trapTag: "✅ Mẫu kinh điển cho A or B: 'Either one / Either day works for me'" }
    ],
    answer: "C",
    tip: "Cụm 'Either one / Neither / Both' xuất hiện ở câu hỏi có 'or' → tỷ lệ đúng cực cao!"
  },
  {
    id: "p2_29", group: "p2_choice", core: true, tag: "A or B? (Nhường quyết định)", cueKey: "choice",
    firstWords: "Do you want ... black or blue?",
    question: "Do you want the black folders or the blue ones?",
    questionVi: "Bạn muốn bìa hồ sơ màu đen hay màu xanh dương?",
    options: [
      { key: "A", text: "No, I folded them already.", vi: "Không, tôi đã gấp chúng rồi.", trapTag: "🚫 Gạch ngay: có 'No' + bẫy gần âm 'folders ↔ folded'" },
      { key: "B", text: "Whichever is cheaper.", vi: "Cái nào rẻ hơn thì lấy.", trapTag: "✅ Mẫu kinh điển: nhường quyền chọn ('Whichever...')" },
      { key: "C", text: "In the supply closet.", vi: "Trong tủ văn phòng phẩm.", trapTag: "🚫 Nhầm sang vị trí (Where)" }
    ],
    answer: "B",
    tip: "Câu có 'or' → loại A ('No' + 'folded'). 'Whichever / It's up to you / I don't mind' là chân ái!"
  },
  {
    id: "p2_30", group: "p2_choice", core: true, tag: "A or B? (Chọn ngầm qua tính chất)", cueKey: "choice",
    firstWords: "Would you like ... window or aisle?",
    question: "Would you like a window seat or an aisle seat?",
    questionVi: "Bạn muốn ghế cạnh cửa sổ hay ghế cạnh lối đi?",
    options: [
      { key: "A", text: "I like looking at the view.", vi: "Tôi thích ngắm cảnh bên ngoài.", trapTag: "✅ Chọn ngầm ghế cửa sổ qua tính chất ('looking at the view')" },
      { key: "B", text: "Yes, please sit down.", vi: "Vâng, mời ngồi.", trapTag: "🚫 Gạch ngay: có 'Yes' + bẫy âm 'seat ↔ sit'" },
      { key: "C", text: "The windows were just cleaned.", vi: "Cửa sổ mới được lau xong.", trapTag: "🚫 Bẫy lặp từ 'window'" }
    ],
    answer: "A",
    tip: "Gạch B ('Yes') và gạch C (lặp 'window') → ăn chắc A dù câu trả lời nói bóng gió!"
  },
  {
    id: "p2_31", group: "p2_choice", core: true, tag: "A or B? (Neither)", cueKey: "choice",
    firstWords: "Are you paying ... cash or credit card?",
    question: "Are you paying by cash or by credit card?",
    questionVi: "Bạn thanh toán bằng tiền mặt hay thẻ tín dụng?",
    options: [
      { key: "A", text: "No, it's not too pricey.", vi: "Không, nó không quá đắt.", trapTag: "🚫 Gạch ngay: câu lựa chọn 'or' không trả lời 'No'" },
      { key: "B", text: "Here's my business card.", vi: "Đây là danh thiếp của tôi.", trapTag: "🚫 Bẫy lặp từ 'card (credit card ↔ business card)'" },
      { key: "C", text: "Neither—I'll use a mobile payment app.", vi: "Không cái nào — tôi sẽ dùng ứng dụng thanh toán điện thoại.", trapTag: "✅ Chuẩn A or B: 'Neither' + đưa phương án thứ 3" }
    ],
    answer: "C",
    tip: "Gạch A ('No') và B (lặp 'card'). Chốt C ('Neither') — nhớ học thuộc cụm Neither / Either / Both!"
  },
  {
    id: "p2_32", group: "p2_choice", core: true, tag: "A or B? (Chọn thẳng 1 bên)", cueKey: "choice",
    firstWords: "Did you email ... or send it by courier?",
    question: "Did you email the contract or send it by courier?",
    questionVi: "Bạn đã gửi hợp đồng qua email hay gửi chuyển phát nhanh?",
    options: [
      { key: "A", text: "I sent a digital copy this morning.", vi: "Tôi đã gửi bản kỹ thuật số sáng nay.", trapTag: "✅ Chọn vế 'email' bằng từ đồng nghĩa ('digital copy')" },
      { key: "B", text: "Yes, I signed the contract.", vi: "Vâng, tôi đã ký hợp đồng.", trapTag: "🚫 Gạch ngay: câu 'or' không trả lời 'Yes' + lặp 'contract'" },
      { key: "C", text: "He's a new employee.", vi: "Anh ấy là nhân viên mới.", trapTag: "🚫 Lạc đề hoàn toàn" }
    ],
    answer: "A",
    tip: "ETS ít lặp chữ 'email' mà hay đổi thành 'digital copy / online / electronically'."
  },
  {
    id: "p2_33", group: "p2_choice", core: true, tag: "A or B? (Both)", cueKey: "choice",
    firstWords: "Should I order ... coffee or tea?",
    question: "Should I order more coffee or tea for the break room?",
    questionVi: "Tôi nên đặt thêm cà phê hay trà cho phòng nghỉ?",
    options: [
      { key: "A", text: "Both—we're running low on everything.", vi: "Cả hai đi — chúng ta đang sắp hết sạch mọi thứ.", trapTag: "✅ Chuẩn A or B: chọn cả hai ('Both')" },
      { key: "B", text: "Please make ten copies.", vi: "Vui lòng photo mười bản.", trapTag: "🚫 Bẫy gần âm kinh điển: 'coffee ↔ copies'" },
      { key: "C", text: "The elevator is out of order.", vi: "Thang máy bị hỏng rồi.", trapTag: "🚫 Bẫy đa nghĩa: 'order (đặt hàng) ↔ out of order (hỏng)'" }
    ],
    answer: "A",
    tip: "1 câu chứa cả 2 bẫy kinh điển: 'coffee ↔ copies' (gần âm) và 'order ↔ out of order' (đa nghĩa)!"
  },
  {
    id: "p2_34", group: "p2_choice", core: false, tag: "A or B? (Phương án thứ 3)", cueKey: "choice",
    firstWords: "Should we schedule ... nine or ten?",
    question: "Should we schedule the interview for nine or ten?",
    questionVi: "Chúng ta nên xếp lịch phỏng vấn lúc chín giờ hay mười giờ?",
    options: [
      { key: "A", text: "Actually, I'm only free after lunch.", vi: "Thực ra tôi chỉ rảnh sau bữa trưa thôi.", trapTag: "✅ Đáp án phương án thứ 3 (từ chối cả 9h & 10h, gợi ý sau trưa)" },
      { key: "B", text: "Yes, nine o'clock is fine.", vi: "Vâng, chín giờ cũng ổn.", trapTag: "🚫 Gạch ngay: A or B không bắt đầu bằng 'Yes'!" },
      { key: "C", text: "There are ten applicants.", vi: "Có mười ứng viên.", trapTag: "🚫 Bẫy lặp số 'ten' nhưng đổi ngữ cảnh" }
    ],
    answer: "A",
    tip: "Dù không biết từ vựng, gạch B (có 'Yes' cho câu 'or') và gạch C (lặp chữ 'ten') là vẫn chọn đúng A!"
  },
  {
    id: "p2_35", group: "p2_choice", core: true, tag: "A or B? (It's up to you)", cueKey: "choice",
    firstWords: "Do you want ... now or after the break?",
    question: "Do you want to review the slides now or after the break?",
    questionVi: "Bạn muốn xem lại các trang trình chiếu ngay bây giờ hay sau giờ giải lao?",
    options: [
      { key: "A", text: "No, nothing is broken.", vi: "Không, chẳng có gì bị hỏng cả.", trapTag: "🚫 Gạch ngay: có 'No' + bẫy gần âm 'break ↔ broken'" },
      { key: "B", text: "A very positive review.", vi: "Một bài đánh giá rất tích cực.", trapTag: "🚫 Bẫy lặp từ 'review'" },
      { key: "C", text: "It's up to you—I'm flexible.", vi: "Tùy bạn thôi — tôi linh hoạt được.", trapTag: "✅ Mẫu nhường quyền quyết định: 'It's up to you'" }
    ],
    answer: "C",
    tip: "Gặp 'or' + thấy 'It's up to you / I don't mind' → chốt nhanh, gạch ngay A ('No') và B (lặp 'review')."
  },
  {
    id: "p2_36", group: "p2_choice", core: false, tag: "A or B? (Đẩy trách nhiệm)", cueKey: "choice",
    firstWords: "Is the shipment ... by air or by sea?",
    question: "Is the shipment arriving by air or by sea?",
    questionVi: "Lô hàng đến bằng đường hàng không hay đường biển?",
    options: [
      { key: "A", text: "I didn't see the report.", vi: "Tôi không thấy bản báo cáo.", trapTag: "🚫 Bẫy đồng âm 100%: 'sea (biển) ↔ see (nhìn thấy)'" },
      { key: "B", text: "Ask David—he arranged the shipping.", vi: "Hỏi David ấy — anh ấy thu xếp việc vận chuyển.", trapTag: "✅ Câu Vạn năng đẩy trách nhiệm ('Ask David...')" },
      { key: "C", text: "Yes, it arrived yesterday.", vi: "Vâng, nó đến hôm qua rồi.", trapTag: "🚫 Gạch ngay: câu lựa chọn 'or' không trả lời 'Yes'!" }
    ],
    answer: "B",
    tip: "Cảnh giác bẫy đồng âm 'sea ↔ see' và bẫy 'Yes' cho câu hỏi 'or' → câu Vạn năng 'Ask David' thắng tuyệt đối!"
  },

  // ==================== NHÓM 4: YES/NO, CÂU HỎI ĐUÔI & PHỦ ĐỊNH (12 CÂU) ====================
  {
    id: "p2_37", group: "p2_yesno", core: true, tag: "Yes/No (Has...)", cueKey: "yesno",
    firstWords: "Has tonight's performance...",
    question: "Has tonight's performance been postponed till tomorrow?",
    questionVi: "Buổi biểu diễn tối nay có bị hoãn sang ngày mai không?",
    options: [
      { key: "A", text: "Around two hundred tickets have sold.", vi: "Khoảng hai trăm vé đã được bán.", trapTag: "🚫 Trả lời số lượng (How many), không trả lời có hoãn hay không" },
      { key: "B", text: "No, it's still starting at seven thirty.", vi: "Không, nó vẫn bắt đầu lúc bảy giờ rưỡi.", trapTag: "✅ Ăn chắc 100%: 'No' + xác nhận vẫn diễn bình thường" },
      { key: "C", text: "It's a comedy about two neighbors.", vi: "Đó là vở hài kịch về hai người hàng xóm.", trapTag: "🚫 Trả lời thể loại/nội dung (What kind)" }
    ],
    answer: "B",
    tip: "Nghe trợ động từ 'Has...' ở đầu → ưu tiên ngay câu có 'Yes / No' khớp nghĩa ('No, it's still starting...')."
  },
  {
    id: "p2_38", group: "p2_yesno", core: true, tag: "Yes/No (Will you...)", cueKey: "yesno",
    firstWords: "Will you be at...",
    question: "Will you be at Saturday's park cleanup?",
    questionVi: "Bạn sẽ có mặt tại buổi dọn dẹp công viên thứ Bảy chứ?",
    options: [
      { key: "A", text: "Sure, it was last Saturday.", vi: "Chắc rồi, nó diễn ra thứ Bảy tuần trước.", trapTag: "🚫 BẪY LỆCH THÌ: Hỏi tương lai (Will) nhưng đáp án nói quá khứ (was last Saturday)!" },
      { key: "B", text: "Yes, I'll see you there.", vi: "Có, tôi sẽ gặp bạn ở đó.", trapTag: "✅ Chuẩn 100%: 'Yes' + đúng thì tương lai ('I'll see you there')" },
      { key: "C", text: "It's parked out front.", vi: "Nó đang đỗ ở phía trước.", trapTag: "🚫 Bẫy đa nghĩa 'park (công viên) ↔ parked (đỗ xe)'" }
    ],
    answer: "B",
    tip: "Đề gài cả 2 câu A ('Sure') và B ('Yes') → soi thì ngay: 'Will' (tương lai) loại 'was last Saturday' (quá khứ)!"
  },
  {
    id: "p2_39", group: "p2_yesno", core: true, tag: "Phủ định (Isn't...)", cueKey: "yesno",
    firstWords: "Isn't Jonas going...",
    question: "Isn't Jonas going to handle the outdoor shoot this afternoon?",
    questionVi: "Chẳng phải Jonas sẽ phụ trách buổi chụp ngoài trời chiều nay sao?",
    options: [
      { key: "A", text: "The tripod handle came loose.", vi: "Tay cầm chân máy bị lỏng.", trapTag: "🚫 Bẫy đa nghĩa 'handle (phụ trách) ↔ handle (tay cầm)'" },
      { key: "B", text: "Yes, right around three.", vi: "Vâng, khoảng ba giờ.", trapTag: "✅ Đúng sự thật (Jonas CÓ làm) → luôn trả lời 'Yes'!" },
      { key: "C", text: "Two reflectors and a backdrop.", vi: "Hai tấm phản quang và một phông nền.", trapTag: "🚫 Liệt kê thiết bị (What)" }
    ],
    answer: "B",
    tip: "Gặp câu phủ định 'Isn't...' → bỏ 'not' ra khỏi đầu, chọn 'Yes' vì Jonas có phụ trách. Loại A vì lặp 'handle'!"
  },
  {
    id: "p2_40", group: "p2_yesno", core: true, tag: "Phủ định (Didn't you... — Bẫy tư duy Việt)", cueKey: "yesno",
    firstWords: "Didn't you submit...",
    question: "Didn't you submit your travel receipt yesterday?",
    questionVi: "Hôm qua bạn chưa nộp hóa đơn công tác à?",
    options: [
      { key: "A", text: "No, I'll turn it in right after lunch.", vi: "Chưa, tôi sẽ nộp ngay sau bữa trưa.", trapTag: "✅ Chuẩn: Sự thật là CHƯA nộp → bắt buộc dùng 'No' + báo lát nữa nộp!" },
      { key: "B", text: "Yes, I haven't finished it yet.", vi: "Có, tôi vẫn chưa làm xong.", trapTag: "🚫 Bẫy ngược tư duy tiếng Việt: 'Yes' không thể đi với 'chưa xong'!" },
      { key: "C", text: "To the airport terminal.", vi: "Đến nhà ga sân bay.", trapTag: "🚫 Nhầm sang nơi chốn (Where)" }
    ],
    answer: "A",
    tip: "Quy tắc vàng câu hỏi phủ định: CHƯA LÀM = NO (No, I'll do it later). Ngoại lệ lệch thì quá khứ→tương lai này là ĐÚNG!"
  },
  {
    id: "p2_41", group: "p2_yesno", core: true, tag: "Câu hỏi đuôi (..., isn't it?)", cueKey: "yesno",
    firstWords: "The music in here ..., isn't it?",
    question: "The music in here is really loud today, isn't it?",
    questionVi: "Nhạc ở đây hôm nay to thật đấy, phải không?",
    options: [
      { key: "A", text: "Around three in the afternoon.", vi: "Khoảng ba giờ chiều.", trapTag: "🚫 Nhầm sang giờ giấc (When)" },
      { key: "B", text: "They're trying out a new sound system.", vi: "Họ đang thử hệ thống âm thanh mới.", trapTag: "✅ Trả lời gián tiếp chuẩn ETS: giải thích nguyên nhân nhạc to" },
      { key: "C", text: "The playlist changes every hour.", vi: "Danh sách phát đổi mỗi giờ.", trapTag: "🚫 Nói về tần suất đổi nhạc, không giải thích độ to" }
    ],
    answer: "B",
    tip: "Câu hỏi đuôi (..., isn't it?) mà cả 3 câu không có Yes/No → tìm câu đồng tình hoặc giải thích nguyên nhân."
  },
  {
    id: "p2_42", group: "p2_yesno", core: true, tag: "Yes/No (Would you mind...?)", cueKey: "yesno",
    firstWords: "Would you mind...",
    question: "Would you mind turning down the air conditioner?",
    questionVi: "Bạn có phiền giảm điều hòa xuống một chút không?",
    options: [
      { key: "A", text: "Turn left at the corner.", vi: "Rẽ trái ở góc đường.", trapTag: "🚫 Bẫy lặp từ 'turning down (giảm) ↔ Turn left (rẽ trái)'" },
      { key: "B", text: "In good condition.", vi: "Trong tình trạng tốt.", trapTag: "🚫 Bẫy gần âm/cùng gốc 'conditioner ↔ condition'" },
      { key: "C", text: "Not at all, I'll adjust it now.", vi: "Không phiền chút nào, tôi chỉnh ngay đây.", trapTag: "✅ Chuẩn 'Would you mind': đồng ý giúp = 'Not at all / No'!" }
    ],
    answer: "C",
    tip: "Gặp 'Would you mind + V-ing?' → 'Not at all / Of course not' nghĩa là ĐỒNG Ý giúp ngay! Loại A, B vì lặp từ."
  },
  {
    id: "p2_43", group: "p2_yesno", core: true, tag: "Yes/No (Gián tiếp — Không có Yes/No)", cueKey: "yesno",
    firstWords: "Are you coming to...",
    question: "Are you coming to the client dinner tonight?",
    questionVi: "Tối nay bạn có đi ăn tối cùng khách hàng không?",
    options: [
      { key: "A", text: "The restaurant is on Oak Street.", vi: "Nhà hàng nằm trên đường Oak.", trapTag: "🚫 Trả lời địa điểm (Where)" },
      { key: "B", text: "They ordered pasta.", vi: "Họ đã gọi mì Ý.", trapTag: "🚫 Lệch thì quá khứ ('ordered') + lạc đề" },
      { key: "C", text: "I have to catch an early flight tomorrow.", vi: "Tôi phải bắt chuyến bay sớm vào ngày mai.", trapTag: "✅ Trả lời gián tiếp (ngầm hiểu là Không đi vì phải dậy sớm)" }
    ],
    answer: "C",
    tip: "Cả 3 đáp án không có Yes/No? Tìm câu nêu lý do bận / kẹt lịch — đây là kiểu từ chối gián tiếp ETS ra như cơm bữa!"
  },
  {
    id: "p2_44", group: "p2_yesno", core: true, tag: "Yes/No (Could you — Từ chối khéo)", cueKey: "yesno",
    firstWords: "Could you print...",
    question: "Could you print the agenda copies before the meeting starts?",
    questionVi: "Bạn có thể in các bản chương trình họp trước khi cuộc họp bắt đầu không?",
    options: [
      { key: "A", text: "About fifteen attendees so far.", vi: "Khoảng mười lăm người tham dự tính đến lúc này.", trapTag: "🚫 Trả lời số lượng (How many)" },
      { key: "B", text: "The printer's out of toner.", vi: "Máy in hết mực rồi.", trapTag: "✅ Từ chối gián tiếp kinh điển: báo máy hỏng / hết mực!" },
      { key: "C", text: "You should submit it by Friday.", vi: "Bạn nên nộp nó trước thứ Sáu.", trapTag: "🚫 Trả lời hạn nộp (When)" }
    ],
    answer: "B",
    tip: "Khi nhờ làm gì ('Could you print...') mà đáp án báo sự cố thiết bị ('out of toner / out of order') → chốt ngay!"
  },
  {
    id: "p2_45", group: "p2_yesno", core: true, tag: "Yes/No (Can I... — Đồng ý)", cueKey: "yesno",
    firstWords: "Can I borrow...",
    question: "Can I borrow your laptop charger for an hour?",
    questionVi: "Tôi có thể mượn bộ sạc laptop của bạn một tiếng được không?",
    options: [
      { key: "A", text: "Sure, it's plugged in under my desk.", vi: "Chắc rồi, nó đang cắm dưới bàn tôi ấy.", trapTag: "✅ Đồng ý ('Sure') + chỉ chỗ lấy luôn" },
      { key: "B", text: "There is no extra charge.", vi: "Không có phụ phí nào đâu.", trapTag: "🚫 Bẫy đa nghĩa: 'charger (cục sạc) ↔ charge (phí)'" },
      { key: "C", text: "For about two hours.", vi: "Khoảng hai tiếng.", trapTag: "🚫 Nhầm sang câu hỏi How long" }
    ],
    answer: "A",
    tip: "Nghe 'Can I...' → ưu tiên 'Sure / Of course'. Gạch B ngay vì bẫy đa nghĩa 'charger ↔ charge'!"
  },
  {
    id: "p2_46", group: "p2_yesno", core: true, tag: "Yes/No (Did you... — Bẫy gần âm)", cueKey: "yesno",
    firstWords: "Did you hire...",
    question: "Did you hire a new assistant for the sales team?",
    questionVi: "Bạn đã tuyển trợ lý mới cho đội kinh doanh chưa?",
    options: [
      { key: "A", text: "On a much higher shelf.", vi: "Trên một cái kệ cao hơn nhiều.", trapTag: "🚫 Bẫy đồng âm 100%: 'hire (tuyển) ↔ higher (cao hơn)'!" },
      { key: "B", text: "Not yet—we're still interviewing candidates.", vi: "Vẫn chưa — chúng tôi vẫn đang phỏng vấn ứng viên.", trapTag: "✅ Chuẩn thay thế cho No: 'Not yet' + giải thích đang phỏng vấn" },
      { key: "C", text: "The sale ends on Sunday.", vi: "Đợt giảm giá kết thúc vào Chủ Nhật.", trapTag: "🚫 Bẫy đa nghĩa 'sales team (kinh doanh) ↔ sale (giảm giá)'" }
    ],
    answer: "B",
    tip: "Học thuộc cụm 'Not yet' (= Chưa, thay cho No). Gạch thẳng A ('hire/higher') và C ('sales/sale')!"
  },
  {
    id: "p2_47", group: "p2_yesno", core: false, tag: "Yes/No (Have you... — Bẫy sai đại từ)", cueKey: "yesno",
    firstWords: "Have you spoken...",
    question: "Have you spoken with Mr. Kim about the new lease?",
    questionVi: "Bạn đã nói chuyện với ông Kim về hợp đồng thuê mới chưa?",
    options: [
      { key: "A", text: "Yes, she approved it this morning.", vi: "Vâng, cô ấy đã duyệt nó sáng nay.", trapTag: "🚫 BẪY SAI ĐẠI TỪ: Câu hỏi là 'Mr. Kim' (nam) nhưng đáp án dùng 'she' (nữ)!" },
      { key: "B", text: "At least three months.", vi: "Ít nhất ba tháng.", trapTag: "🚫 Bẫy gần âm 'lease (hợp đồng thuê) ↔ at least (ít nhất)'" },
      { key: "C", text: "I'm meeting with him at two.", vi: "Tôi sẽ gặp ông ấy lúc hai giờ.", trapTag: "✅ Đúng đại từ 'him' + trả lời gián tiếp (chưa gặp, 2h mới gặp)" }
    ],
    answer: "C",
    tip: "Bẫy siêu hiểm ở câu A: Có 'Yes' rất thơm nhưng sai giới tính đại từ ('Mr. Kim' ≠ 'she')! Luôn soi đại từ he/she!"
  },
  {
    id: "p2_48", group: "p2_yesno", core: false, tag: "Phủ định + Hỏi ngược xác nhận", cueKey: "yesno",
    firstWords: "Aren't we supposed...",
    question: "Aren't we supposed to submit the quarterly report today?",
    questionVi: "Chẳng phải hôm nay chúng ta phải nộp báo cáo quý sao?",
    options: [
      { key: "A", text: "Didn't you get my memo? The deadline moved to Friday.", vi: "Bạn chưa nhận thông báo của tôi à? Hạn chót dời sang thứ Sáu rồi.", trapTag: "✅ Mẫu Hỏi ngược xác nhận siêu hay ra trong đề ETS mới!" },
      { key: "B", text: "A quarter to four.", vi: "Bốn giờ kém mười lăm.", trapTag: "🚫 Bẫy đa nghĩa 'quarterly (theo quý) ↔ quarter (15 phút)'" },
      { key: "C", text: "In the filing cabinet.", vi: "Trong tủ hồ sơ.", trapTag: "🚫 Nhầm sang nơi chốn (Where)" }
    ],
    answer: "A",
    tip: "Khi thấy câu đáp hỏi ngược lại kiểu 'Didn't you get my memo / email?' → tỷ lệ đúng cực cao (75–80%)!"
  },

  // ==================== NHÓM 5: CÂU TRẦN THUẬT & ĐỀ NGHỊ (12 CÂU) ====================
  {
    id: "p2_49", group: "p2_stmt", core: true, tag: "Đề nghị (We should...)", cueKey: "stmt",
    firstWords: "We should reorganize...",
    question: "We should reorganize the children's section this week.",
    questionVi: "Chúng ta nên sắp xếp lại khu vực sách thiếu nhi trong tuần này.",
    options: [
      { key: "A", text: "No, put them on the bottom shelf.", vi: "Không, đặt chúng lên kệ dưới cùng đi.", trapTag: "🚫 Phản hồi lạc quẻ (người kia chưa hỏi đặt ở đâu)" },
      { key: "B", text: "The picture books just came in.", vi: "Sách tranh vừa mới về.", trapTag: "🚫 Đánh lạc hướng bằng từ liên quan 'children's section ↔ picture books'" },
      { key: "C", text: "I was actually going to suggest the same thing.", vi: "Thực ra tôi cũng định đề xuất điều y hệt.", trapTag: "✅ Chuẩn câu đề nghị: bày tỏ sự đồng tình!" }
    ],
    answer: "C",
    tip: "Nghe 'We should... / Let's... / Why don't we...' → săn câu đồng tình ('I was going to suggest the same thing / Good idea')."
  },
  {
    id: "p2_50", group: "p2_stmt", core: true, tag: "Trần thuật (Sự cố — Giải pháp)", cueKey: "stmt",
    firstWords: "The self-checkout machine...",
    question: "The self-checkout machine is jammed again.",
    questionVi: "Máy thanh toán tự động lại bị kẹt nữa rồi.",
    options: [
      { key: "A", text: "Traffic is jammed near the entrance.", vi: "Giao thông bị ùn tắc gần lối vào.", trapTag: "🚫 Bẫy đa nghĩa/lặp từ: 'jammed (kẹt máy) ↔ jammed (tắc đường)'!" },
      { key: "B", text: "Just three books and a DVD.", vi: "Chỉ có ba cuốn sách và một đĩa DVD.", trapTag: "🚫 Lạc đề sang đồ khách mua" },
      { key: "C", text: "I'll go find a technician right now.", vi: "Tôi sẽ đi tìm kỹ thuật viên ngay bây giờ.", trapTag: "✅ Chuẩn trần thuật sự cố: đưa ra giải pháp ngay lập tức!" }
    ],
    answer: "C",
    tip: "Câu trần thuật báo hỏng/kẹt → gạch ngay A (lặp 'jammed'), chọn câu đưa ra giải pháp ('find a technician')."
  },
  {
    id: "p2_51", group: "p2_stmt", core: true, tag: "Trần thuật (Than phiền — Giải pháp)", cueKey: "stmt",
    firstWords: "I don't think we'll...",
    question: "I don't think we'll have time to change before our dinner reservation.",
    questionVi: "Tôi không nghĩ chúng ta kịp thay đồ trước giờ đặt bàn ăn tối đâu.",
    options: [
      { key: "A", text: "Yes, I've already got change from the front desk.", vi: "Vâng, tôi đã đổi tiền lẻ ở lễ tân rồi.", trapTag: "🚫 Bẫy đa nghĩa kinh điển: 'change (thay đồ) ↔ change (tiền lẻ)'!" },
      { key: "B", text: "Your room key is ready at the front desk.", vi: "Chìa khóa phòng của bạn sẵn sàng ở lễ tân.", trapTag: "🚫 Câu bối cảnh khách sạn lạc đề" },
      { key: "C", text: "There's a restroom with mirrors just past the elevators.", vi: "Có nhà vệ sinh có gương ngay sau thang máy đấy.", trapTag: "✅ Đưa ra giải pháp thực tế: chỗ thay đồ nhanh ngay gần đó!" }
    ],
    answer: "C",
    tip: "Gạch ngay A vì bẫy đa nghĩa 'change' (thay đồ ≠ tiền lẻ). Thấy câu trần thuật kêu khó khăn → chọn giải pháp!"
  },
  {
    id: "p2_52", group: "p2_stmt", core: true, tag: "Trần thuật (Đa nghĩa 'floor')", cueKey: "stmt",
    firstWords: "I liked the old...",
    question: "I liked the old floor plan much better.",
    questionVi: "Tôi thích bố trí mặt bằng cũ hơn nhiều.",
    options: [
      { key: "A", text: "The new one gets much more natural light.", vi: "Bố trí mới đón được nhiều ánh sáng tự nhiên hơn hẳn.", trapTag: "✅ Phản biện nhẹ đúng chủ đề ('old ↔ new one')" },
      { key: "B", text: "My chair is right next to the window.", vi: "Ghế của tôi ngay cạnh cửa sổ.", trapTag: "🚫 Nói vị trí chỗ ngồi cá nhân, không phản hồi ý kiến mặt bằng" },
      { key: "C", text: "Actually, I rarely come up to this floor.", vi: "Thực ra tôi hiếm khi lên tầng này.", trapTag: "🚫 Bẫy đa nghĩa: 'floor plan (mặt bằng) ↔ this floor (tầng lầu)'!" }
    ],
    answer: "A",
    tip: "Thấy từ đối lập 'old ↔ new one' là tín hiệu cực tốt; gạch ngay C vì bẫy đa nghĩa 'floor'!"
  },
  {
    id: "p2_53", group: "p2_stmt", core: false, tag: "Trần thuật (Đa nghĩa 'panel')", cueKey: "stmt",
    firstWords: "The rooftop solar...",
    question: "The rooftop solar panels are almost fully installed.",
    questionVi: "Các tấm pin mặt trời trên mái nhà gần như đã lắp đặt xong hết rồi.",
    options: [
      { key: "A", text: "The panel meets again on Thursday morning.", vi: "Hội đồng sẽ họp lại vào sáng thứ Năm.", trapTag: "🚫 Bẫy đa nghĩa kinh điển: 'solar panel (tấm pin) ↔ panel (hội đồng)'!" },
      { key: "B", text: "You'd better check with the electrician.", vi: "Bạn nên hỏi lại thợ điện đi.", trapTag: "🚫 Bẫy 'câu vạn năng giả' khi câu hỏi chỉ đang báo tin vui, không hỏi thông tin" },
      { key: "C", text: "We won't be paying nearly as much for power.", vi: "Chúng ta sẽ đỡ tốn tiền điện đi nhiều lắm.", trapTag: "✅ Nhận xét hệ quả tích cực trực tiếp của pin mặt trời (tiết kiệm điện)!" }
    ],
    answer: "C",
    tip: "Gạch ngay A vì đa nghĩa 'panel' (tấm pin ≠ hội đồng). Pin mặt trời → tiết kiệm tiền điện ('power')!"
  },
  {
    id: "p2_54", group: "p2_stmt", core: true, tag: "Trần thuật (Thông báo tuyển dụng)", cueKey: "stmt",
    firstWords: "We're hiring a...",
    question: "We're hiring a few more line cooks for the summer.",
    questionVi: "Chúng tôi đang tuyển thêm vài đầu bếp cho mùa hè.",
    options: [
      { key: "A", text: "My cousin's been looking for kitchen work.", vi: "Anh họ tôi đang tìm việc trong bếp đấy.", trapTag: "✅ Phản hồi liên hệ thực tế: 'line cooks' ↔ 'kitchen work'" },
      { key: "B", text: "The stew's been simmering since noon.", vi: "Món hầm đã ninh liu riu từ trưa.", trapTag: "🚫 Đánh lạc hướng bằng từ liên quan nấu ăn" },
      { key: "C", text: "They hired a new dishwasher last month.", vi: "Họ đã thuê người rửa bát mới tháng trước.", trapTag: "🚫 Bẫy lặp từ 'hiring ↔ hired' + lệch thì quá khứ" }
    ],
    answer: "A",
    tip: "Gạch C ngay vì lặp từ 'hiring ↔ hired'. Câu A dùng từ cùng trường nghĩa rất tự nhiên ('cooks ↔ kitchen work')."
  },
  {
    id: "p2_55", group: "p2_stmt", core: true, tag: "Trần thuật (Đồng nghiệp nghỉ việc)", cueKey: "stmt",
    firstWords: "Our copy editor...",
    question: "Our copy editor is leaving for another publisher next month.",
    questionVi: "Biên tập viên bản thảo của chúng tôi sẽ chuyển sang nhà xuất bản khác vào tháng tới.",
    options: [
      { key: "A", text: "We can push the deadline back.", vi: "Chúng ta có thể lùi hạn chót lại.", trapTag: "🚫 Lạc đề (chưa ai nói về trễ deadline)" },
      { key: "B", text: "A permanent position, I believe.", vi: "Một vị trí cố định, tôi tin vậy.", trapTag: "🚫 Lạc đề sang câu hỏi về loại hợp đồng" },
      { key: "C", text: "He'll be hard to replace.", vi: "Anh ấy sẽ khó mà thay thế được đấy.", trapTag: "✅ Nhận xét cảm xúc cực tự nhiên khi nghe tin đồng nghiệp giỏi sắp nghỉ!" }
    ],
    answer: "C",
    tip: "Tin đồng nghiệp nghỉ việc / thăng chức → đáp án rất hay là nhận xét cảm xúc ('He'll be hard to replace / She deserves it')."
  },
  {
    id: "p2_56", group: "p2_stmt", core: false, tag: "Trần thuật (Lặp từ 'applications')", cueKey: "stmt",
    firstWords: "We've gotten a...",
    question: "We've gotten a lot of applications for the summer program this year.",
    questionVi: "Năm nay chúng ta nhận được rất nhiều đơn đăng ký cho chương trình mùa hè.",
    options: [
      { key: "A", text: "The deadline is posted on our website.", vi: "Hạn chót được đăng trên trang web.", trapTag: "🚫 Câu thông báo hạn chót không ăn khớp lời than nhiều đơn" },
      { key: "B", text: "I know—scheduling the placement interviews will take weeks.", vi: "Tôi biết — xếp lịch phỏng vấn xếp chỗ chắc mất cả mấy tuần.", trapTag: "✅ Đồng tình ('I know') + nêu hệ quả trực tiếp của việc nhiều đơn!" },
      { key: "C", text: "Applicants can pay the fee online.", vi: "Ứng viên có thể đóng phí trực tuyến.", trapTag: "🚫 Bẫy cùng gốc từ 'applications ↔ Applicants'" }
    ],
    answer: "B",
    tip: "Gạch C vì lặp gốc 'applications ↔ Applicants'. Cụm mở đầu 'I know—...' cực kỳ đặc trưng của câu trần thuật!"
  },
  {
    id: "p2_57", group: "p2_stmt", core: true, tag: "Đề nghị (Why don't we...)", cueKey: "stmt",
    firstWords: "Why don't we...",
    question: "Why don't we take a short break before finishing the presentation?",
    questionVi: "Sao chúng ta không nghỉ giải lao một chút trước khi hoàn thiện bài thuyết trình nhỉ?",
    options: [
      { key: "A", text: "Because the projector broke.", vi: "Bởi vì máy chiếu bị hỏng.", trapTag: "🚫 BẪY KINH ĐIỂN: 'Why don't we...' là GỢI Ý (không phải hỏi lý do 'Because') + bẫy 'break ↔ broke'!" },
      { key: "B", text: "Good idea—I could use some coffee.", vi: "Ý hay đấy — tôi cũng cần chút cà phê.", trapTag: "✅ Chuẩn lời gợi ý: đồng ý ('Good idea')" },
      { key: "C", text: "In Conference Room B.", vi: "Ở phòng họp B.", trapTag: "🚫 Trả lời địa điểm (Where)" }
    ],
    answer: "B",
    tip: "BẪY QUỐC DÂN: 'Why don't we / Why don't you...' = Lời gợi ý → CẤM chọn 'Because...'! Chọn 'Good idea / Sounds great'."
  },
  {
    id: "p2_58", group: "p2_stmt", core: true, tag: "Trần thuật (Bẫy đồng âm 'file/flight')", cueKey: "stmt",
    firstWords: "I can't seem to...",
    question: "I can't seem to find the client's tax file anywhere.",
    questionVi: "Tôi tìm mãi không thấy hồ sơ thuế của khách hàng đâu cả.",
    options: [
      { key: "A", text: "The flight was delayed by an hour.", vi: "Chuyến bay bị trễ một tiếng.", trapTag: "🚫 Bẫy gần âm: 'file (hồ sơ) ↔ flight (chuyến bay)'!" },
      { key: "B", text: "Have you checked the shared drive?", vi: "Bạn đã kiểm tra ổ đĩa dùng chung chưa?", trapTag: "✅ Đưa ra giải pháp gợi ý nơi tìm ('checked the shared drive')" },
      { key: "C", text: "Yes, the taxi is waiting outside.", vi: "Vâng, xe taxi đang đợi bên ngoài.", trapTag: "🚫 Bẫy gần âm: 'tax (thuế) ↔ taxi'!" }
    ],
    answer: "B",
    tip: "Gạch sạch bẫy âm 'file ↔ flight' và 'tax ↔ taxi' → chốt ngay câu hỏi gợi ý giải pháp B!"
  },
  {
    id: "p2_59", group: "p2_stmt", core: false, tag: "Trần thuật (Bẫy đa nghĩa 'book')", cueKey: "stmt",
    firstWords: "I need to book...",
    question: "I need to book a flight to Chicago for next Wednesday.",
    questionVi: "Tôi cần đặt vé máy bay đi Chicago vào thứ Tư tới.",
    options: [
      { key: "A", text: "I'm reading a great book right now.", vi: "Tôi đang đọc một cuốn sách hay lắm.", trapTag: "🚫 Bẫy đa nghĩa: 'book (đặt vé) ↔ book (quyển sách)'!" },
      { key: "B", text: "Let me send you the travel agency's number.", vi: "Để tôi gửi cho bạn số đại lý du lịch nhé.", trapTag: "✅ Đề nghị hỗ trợ trực tiếp đúng ngữ cảnh đặt vé máy bay!" },
      { key: "C", text: "Chicago is usually windy.", vi: "Chicago thường có gió.", trapTag: "🚫 Bẫy lặp tên thành phố 'Chicago' nhưng lạc đề" }
    ],
    answer: "B",
    tip: "Gạch ngay A (đa nghĩa 'book') và C (lặp 'Chicago'). Câu đề nghị giúp đỡ ('Let me...') rất hay là đáp án đúng!"
  },
  {
    id: "p2_60", group: "p2_stmt", core: false, tag: "Trần thuật (Bẫy đồng âm 'work/walk')", cueKey: "stmt",
    firstWords: "The air conditioning...",
    question: "The air conditioning in my office stopped working this morning.",
    questionVi: "Điều hòa trong văn phòng tôi ngừng chạy sáng nay rồi.",
    options: [
      { key: "A", text: "I usually walk to the office.", vi: "Tôi thường đi bộ đến văn phòng.", trapTag: "🚫 Bẫy gần âm kinh điển: 'working ↔ walk' + lặp 'office'!" },
      { key: "B", text: "It's a morning shift.", vi: "Đó là ca sáng.", trapTag: "🚫 Bẫy lặp từ 'morning'" },
      { key: "C", text: "You can use the empty desk near mine until it's fixed.", vi: "Bạn có thể dùng tạm bàn trống cạnh tôi cho đến khi sửa xong.", trapTag: "✅ Đưa ra giải pháp thực tế cực tự nhiên cho sự cố văn phòng!" }
    ],
    answer: "C",
    tip: "Gạch A ('working ↔ walk') và B (lặp 'morning') → chốt ngay C đưa giải pháp đổi chỗ ngồi tạm!"
  }
];

// Nhãn nút cho Mode "Phản xạ 2 chữ đầu"
const PART2_CUE_CHOICES = [
  { key: "wh_place",    label: "📍 Săn Nơi chốn (in/on/at/by)", sub: "GẠCH NGAY Yes/No!" },
  { key: "wh_time",     label: "⏰ Săn Thời gian / Khoảng thời gian / Tần suất", sub: "GẠCH NGAY Yes/No!" },
  { key: "wh_person",   label: "👤 Săn Người / Chức danh / Phòng ban", sub: "GẠCH NGAY Yes/No!" },
  { key: "wh_reason",   label: "❓ Săn Lý do (Because / To+V / Sự cố)", sub: "GẠCH NGAY Yes/No!" },
  { key: "wh_how_info", label: "🔧 Săn Cách làm / Số lượng / Vật cụ thể", sub: "GẠCH NGAY Yes/No!" },
  { key: "choice",      label: "🔀 Chọn 1 trong 2 / Either / Neither / Up to you", sub: "Câu có OR → GẠCH Yes/No!" },
  { key: "yesno",       label: "✅ Ưu tiên Yes / No / Sure / Từ chối gián tiếp", sub: "Trợ động từ / Phủ định / Đuôi" },
  { key: "stmt",        label: "💬 Trần thuật / Gợi ý → Săn Giải pháp / Đồng tình", sub: "Không có từ hỏi → GẠCH lặp từ!" }
];

window.PART2_RULES = PART2_RULES;
window.PART2_GROUPS = PART2_GROUPS;
window.PART2_FORMULAS = PART2_FORMULAS;
window.PART2_UNIVERSAL = PART2_UNIVERSAL;
window.PART2_POLYSEMY = PART2_POLYSEMY;
window.PART2_SIMILAR_SOUNDS = PART2_SIMILAR_SOUNDS;
window.PART2_QUESTIONS = PART2_QUESTIONS;
window.PART2_CUE_CHOICES = PART2_CUE_CHOICES;
