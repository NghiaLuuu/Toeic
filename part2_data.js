// Dữ liệu Luyện nghe & Cẩm nang TOEIC Part 2 (Mục tiêu 450+ — Chuẩn format ETS)
// Gồm: 4 quy tắc sống còn, 5 nhóm công thức, 20 câu trả lời vạn năng & keyword bắt âm, Bẫy đa nghĩa & gần âm (tham khảo), và 90 câu hỏi-đáp A/B/C tinh tuyển từ 10 đề Study4 & ETS (62 Lõi 450+ thuần mẹo / 28 Mở rộng 550+).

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
    body: "Câu hỏi thông tin Wh- (Who/Where/When/Why/What/Which/How) hoặc Lựa chọn (A or B?) → GẠCH NGAY đáp án có Yes / No / Sure / Of course (100% sai). Ngoại lệ duy nhất: lời gợi ý 'Why don't we...' / 'How about...' ĐƯỢC dùng Sure/Good idea và KHÔNG dùng Because! Câu Trợ động từ (Do/Did/Has/Will/Can/Isn't...) → ưu tiên Yes/No."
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
    title: "Kỹ thuật 3 ngón tay & 20 Keyword Vạn năng",
    body: "Nghe A/B/C bấm nút ✕ gạch ngay phương án bẫy. Không nghe hiểu cả câu → bắt 1 trong 20 Keyword vạn năng: '... would know', 'have to ask...', 'takes care of that', 'Let me check', 'Actually...', 'still waiting', 'Not before...' (đúng 80–100% ở câu hỏi!)."
  }
];

const PART2_GROUPS = [
  { id: "p2_wh",     name: "Nhóm 1: Wh- cơ bản (Who, Where, When, Why, What, Which)", short: "1. Wh- cơ bản" },
  { id: "p2_how",    name: "Nhóm 2: Biến thể HOW (How, How long/often/much/soon/come/about)", short: "2. Biến thể HOW" },
  { id: "p2_choice", name: "Nhóm 3: Câu hỏi Lựa chọn (A or B?)", short: "3. Lựa chọn A or B" },
  { id: "p2_yesno",  name: "Nhóm 4: Yes/No, Câu hỏi đuôi & Phủ định", short: "4. Yes/No & Phủ định" },
  { id: "p2_stmt",   name: "Nhóm 5: Đề nghị (Why don't we) & Nhờ vả (Please) • +Trần thuật (550+)", short: "5. Đề nghị & Nhờ vả" }
];

const PART2_FORMULAS = [
  {
    group: "p2_wh",
    title: "1. Câu hỏi Wh- cơ bản (Who, Where, When, Why, What, Which)",
    rule: "GẠCH NGAY mọi đáp án mở đầu bằng Yes / No / Sure / Of course! (Ngoại lệ duy nhất: lời gợi ý 'Why don't we...' ở Nhóm 5!)",
    rows: [
      { cue: "WHO (Ai)", direct: "Tên riêng (Ms. Park), chức danh (the manager), phòng ban (HR, accounting), đại từ (I did, nobody)", indirect: "Chỉ nơi chứa thông tin (Check the schedule) / Chưa phân công (It hasn't been assigned yet)", sampleQ: "Who's leading the workshop?", sampleA: "Ms. Chen from Marketing." },
      { cue: "WHERE (Ở đâu)", direct: "Giới từ nơi chốn (in, on, at, next to, by, across from, upstairs), tên phòng/khu vực (lobby, top drawer)", indirect: "Chỉ người đang giữ vật (Ask Mark, he had it last) / Không cần tìm nữa", sampleQ: "Where did you put the invoices?", sampleA: "In the top drawer." },
      { cue: "WHEN (Khi nào)", direct: "Giới từ thời gian (at, on, in, by, until, before, after), trạng từ (tomorrow, next week, right after...)", indirect: "Báo điều kiện/đang sửa (They're still replacing the tiles) / Đã hoãn (It's been postponed)", sampleQ: "When will the pool reopen?", sampleA: "They're still replacing the tile around the edge." },
      { cue: "WHY (Tại sao)", direct: "Because..., Since..., Due to..., To + V (để làm gì), For + Danh từ", indirect: "Nêu thẳng sự cố/nguyên nhân (bỏ luôn chữ Because) / Không biết lý do • CẢNH GIÁC: 'Why don't we...' = lời gợi ý (KHÔNG chọn Because, ĐƯỢC chọn Sure!)", sampleQ: "Why was the flight delayed?", sampleA: "Because of the heavy fog." },
      { cue: "WHAT (Cái gì)", direct: "Bắt danh từ ngay sau What: What time (giờ), What kind (loại), What color/size (màu/cỡ)", indirect: "What do you think of...? → khen/chê (It's impressive) / What happened? → kể sự cố", sampleQ: "What did you think of the keynote speech?", sampleA: "It was really inspiring." },
      { cue: "WHICH (Cái nào)", direct: "The + Danh từ (The blue one, the ballad), Either / Neither / Both", indirect: "Nhường lựa chọn (Whichever is cheaper) / Đang cân nhắc (I'm still comparing them)", sampleQ: "Which song did you want me to mix first?", sampleA: "The ballad we recorded yesterday." }
    ]
  },
  {
    group: "p2_how",
    title: "2. Các biến thể của HOW (Bắt buộc nghe dính 2 chữ đầu!)",
    rule: "Bỏ lỡ chữ ngay sau 'How' là dính bẫy ngay (VD: How long ≠ When). Vẫn GẠCH Yes/No! (Trừ lời gợi ý 'How about / What about'!)",
    rows: [
      { cue: "HOW (Cách làm / Cảm nhận)", direct: "By + V-ing / By train / You'll need to... (hướng dẫn) • Hoặc khen/chê (Pretty good, I skipped it)", indirect: "Chỉ người hỗ trợ (The information desk can help with that)", sampleQ: "How do I print my boarding pass?", sampleA: "You'll need to scan your passport first." },
      { cue: "HOW LONG (Bao lâu)", direct: "Khoảng thời gian: For + (3 days), About/Around + (20 minutes), Since Monday, Until Friday", indirect: "CẢNH GIÁC BẪY: Đáp án ghi mốc giờ cố định (At 3 PM) → SAI (đó là When)!", sampleQ: "How long will the inspection take?", sampleA: "About forty-five minutes." },
      { cue: "HOW OFTEN (Tần suất)", direct: "Once / Twice a week, Every Friday, Every other month, Daily, Weekly, Rarely", indirect: "Báo tùy tình huống (Only when we get a big shipment)", sampleQ: "How often do you back up the files?", sampleA: "Every evening before I leave." },
      { cue: "HOW MUCH / MANY (Giá / Số lượng)", direct: "Con số, tiền tệ ($50, free of charge), ước lượng (About a dozen, roughly half, at least twenty)", indirect: "Chưa kiểm đếm (Let me check the invoice)", sampleQ: "How much is the registration fee?", sampleA: "Fifty dollars per person." },
      { cue: "HOW SOON (Bao lâu nữa xong)", direct: "In + khoảng thời gian (in ten minutes), By Friday, Right away, As soon as possible", indirect: "Chờ yếu tố khác (As soon as the manager signs off)", sampleQ: "How soon can you finish the layout?", sampleA: "I should have it ready by noon." },
      { cue: "HOW FAR (Bao xa)", direct: "Khoảng cách (two miles, three blocks away) hoặc thời gian đi bộ/lái xe (a ten-minute walk)", indirect: "Ngay gần đây (Just across the street)", sampleQ: "How far is the train station from here?", sampleA: "It's about a ten-minute walk." },
      { cue: "HOW COME (= WHY)", direct: "Hỏi lý do kiểu thân mật! Đáp án nêu nguyên nhân/sự cố giống hệt Why", indirect: "Không có chữ Because nhưng nêu trực tiếp tình huống", sampleQ: "How come the lights are still on?", sampleA: "The cleaning crew is still working." },
      { cue: "HOW ABOUT / WHAT ABOUT", direct: "Lời gợi ý rủ rê → Đồng ý (Sure / That sounds great / Good idea) hoặc Từ chối kèm lý do", indirect: "Đề xuất phương án khác (Let's try Thursday instead)", sampleQ: "How about grabbing lunch after the meeting?", sampleA: "Sounds great, I'm starving." }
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
    title: "5. Đề nghị (Why don't we) & Nhờ vả (Please) — Dễ ăn điểm 450+ (Trần thuật thuần → chỉ gạch lặp từ!)",
    rule: "450+ ăn chắc 2 mẫu đầu câu 'Why don't we...' (gạch Because, chọn Sure/Good idea) & 'Please...' (chọn Sure/I'll take care of). Gặp câu Trần thuật không có từ hỏi → ĐỪNG cố dịch hết, chỉ gạch câu lặp từ rồi chốt nhanh!",
    rows: [
      { cue: "Đề nghị (Why don't we / How about)", direct: "Đồng tình (Sure / Good idea / That works for me / Actually, I've already started) • Ngoại lệ: ĐƯỢC dùng Sure, GẠCH Because!", indirect: "Từ chối khéo kèm lý do hoặc đề xuất phương án khác", sampleQ: "Why don't we take a short break?", sampleA: "Good idea—I could use some coffee." },
      { cue: "Yêu cầu / Nhờ vả (Please + V)", direct: "Đồng ý thực hiện ngay (Sure / No problem / I'll take care of that / Right away)", indirect: "Từ chối khéo kèm lý do bận (Sorry, I'm with a client right now)", sampleQ: "Please water the plants before you leave for the weekend.", sampleA: "Sure, I'll take care of them." },
      { cue: "Câu Trần thuật thuần (Mở rộng 550+)", direct: "Không có từ hỏi → KHÔNG cần nghe hiểu hết: gạch ngay đáp án lặp từ / phát âm na ná (VD: panel↔panel, change↔change), ưu tiên câu đưa giải pháp ('I'll...')", indirect: "⚠️ KHÔNG dùng mẹo 'Check with / website' cho câu trần thuật kể chuyện!", sampleQ: "The self-checkout machine is jammed again.", sampleA: "I'll go find a technician right now." }
    ]
  }
];

const PART2_UNIVERSAL = [
  {
    group: "1. Đẩy sang người / bộ phận khác (Gần 100% ĐÚNG ở câu hỏi!)",
    items: [
      { en: "The facilities team would know that.", vi: "Đội cơ sở vật chất sẽ biết việc đó.", kw: "would know", cue: "wút nâu — nghe '... would know' → CHỌN!" },
      { en: "Ramon usually takes care of all that.", vi: "Ramon thường phụ trách toàn bộ việc đó.", kw: "takes care of", cue: "tâyks ke ợp — đẩy sang người phụ trách (in charge of)" },
      { en: "You'd have to ask the attendant over there.", vi: "Bạn sẽ phải hỏi nhân viên ở đằng kia.", kw: "have to ask", cue: "háp tu át-sk — nghe 'ask + tên/chức danh' → CHỌN!" },
      { en: "The information desk can help with that.", vi: "Quầy thông tin có thể hỗ trợ việc đó.", kw: "can help with that", cue: "ken héo uýt đát — đẩy sang quầy/phòng ban hỗ trợ" }
    ]
  },
  {
    group: "2. Để tôi kiểm tra / Tra hệ thống / Hướng dẫn (~90–100% ĐÚNG)",
    items: [
      { en: "Let me check the model number first.", vi: "Để tôi kiểm tra mã số mẫu máy trước đã.", kw: "Let me check", cue: "lét mi chéc — nghe đầu câu 'Let me check / look...' → CHỌN!" },
      { en: "I'll look it up in our system.", vi: "Tôi sẽ tra thử trên hệ thống của chúng ta.", kw: "look it up", cue: "lúc ít ắp — tra máy tính / hệ thống / tài liệu" },
      { en: "There's a setup checklist in the staff binder.", vi: "Có danh sách kiểm tra sắp xếp trong sổ tay nhân viên.", kw: "checklist / binder", cue: "chéc-lít — chỉ chỗ xem bảng hướng dẫn / sổ tay" },
      { en: "I'm not sure, let me check my calendar.", vi: "Tôi không chắc, để tôi xem lại lịch đã.", kw: "not sure", cue: "nót sua — chưa chắc chắn, cần xem lại lịch/email" }
    ]
  },
  {
    group: "3. Chưa có lịch / Chưa chốt / Đang chờ (~80–100% ĐÚNG)",
    items: [
      { en: "They haven't posted the schedule yet.", vi: "Họ vẫn chưa đăng lịch trình lên.", kw: "haven't ... yet", cue: "he-vừn ... dét — chưa công bố (nhớ gạch nếu mở bằng 'No,' ở câu Wh-)" },
      { en: "That hasn't been settled yet.", vi: "Việc đó vẫn chưa được chốt xong.", kw: "hasn't been settled", cue: "ha-zừn bin sé-tồ — đồng nghĩa 'hasn't been decided yet'" },
      { en: "I'm still waiting to hear back about the meeting time.", vi: "Tôi vẫn đang chờ phản hồi về giờ họp.", kw: "still waiting", cue: "stiu uây-ting — nghe chữ 'still' (waiting/replacing) đúng ~80%!" },
      { en: "Not before the middle of next week.", vi: "Không trước giữa tuần sau được đâu.", kw: "Not before / Not until", cue: "nót bi-fo / ân-tiu — chốt mốc thời gian muộn (đúng ~78%!)" }
    ]
  },
  {
    group: "4. 'Thực ra...' / Đổi lịch / Hết đồ (Bật âm cực dễ nghe — ~80%!)",
    items: [
      { en: "It's actually been rescheduled for next week.", vi: "Thực ra nó đã được dời lịch sang tuần sau rồi.", kw: "actually / rescheduled", cue: "ác-chu-ơ-li — nghe chữ 'actually' ở câu hỏi đúng tới 82%!" },
      { en: "Actually, someone bought it on Saturday.", vi: "Thực ra có người đã mua nó vào thứ Bảy rồi.", kw: "Actually", cue: "ác-chu-ơ-li — mở đầu cập nhật / đính chính tình huống" },
      { en: "The printer's out of toner.", vi: "Máy in hết mực rồi.", kw: "out of", cue: "ao-tợp — báo hết đồ / hỏng (out of toner / stock / order)" },
      { en: "I ended up skipping it.", vi: "Cuối cùng tôi đã bỏ lỡ buổi đó.", kw: "ended up", cue: "en-địt ắp — trả lời gián tiếp cho câu hỏi cảm nhận / sự kiện" }
    ]
  },
  {
    group: "5. Tùy điều kiện / Hỏi ngược & Đề xuất (Đặc sản đề mới)",
    items: [
      { en: "It depends on our budget.", vi: "Còn tùy thuộc vào ngân sách của chúng ta.", kw: "depends on", cue: "đi-pen-dz on — tùy ngân sách / lịch trình / thời tiết" },
      { en: "Why don't we go with the grilled chicken?", vi: "Sao chúng ta không chọn món gà nướng nhỉ?", kw: "Why don't we", cue: "oai đôn uy — đề xuất ngược lại khi bị hỏi Which / What" },
      { en: "Of course, which day works better?", vi: "Tất nhiên rồi, ngày nào thuận tiện hơn?", kw: "which ... works better", cue: "uých ... wớks bé-tơ — đồng ý kèm hỏi lại chốt lịch" },
      { en: "Didn't you get my memo?", vi: "Bạn chưa nhận được thông báo của tôi à?", kw: "Didn't you / Isn't that", cue: "đí-đừn diu — hỏi ngược lại để xác nhận (hoặc Which one?)" }
    ]
  }
];

const PART2_POLYSEMY = [
  { word: "floor", m1: "Mặt bằng (floor plan)", m2: "Tầng lầu (come up to this floor)" },
  { word: "change", m1: "Thay đồ / Thay đổi", m2: "Tiền lẻ / Tiền thừa (got change)" },
  { word: "panel", m1: "Tấm pin (solar panel)", m2: "Hội đồng / Ban giám khảo (the panel meets)" },
  { word: "book", m1: "Đặt chỗ (book a flight/room)", m2: "Quyển sách (read a book)" },
  { word: "check", m1: "Kiểm tra (check the report)", m2: "Tờ séc / Hóa đơn (pay by check)" },
  { word: "charge", m1: "Phụ trách (in charge of)", m2: "Sạc pin / Tính phí (charge the battery)" },
  { word: "order", m1: "Đơn đặt hàng (place an order)", m2: "Hư hỏng / Trật tự (out of order)" },
  { word: "board", m1: "Lên máy bay (boarding pass)", m2: "Ban giám đốc (board of directors)" },
  { word: "sign", m1: "Ký tên (sign the contract)", m2: "Biển báo (a road sign)" },
  { word: "course", m1: "Món chính / Khóa học (main course)", m2: "Tất nhiên rồi (Of course!)" },
  { word: "stock", m1: "Xếp hàng lên kệ / Kho (restocking, out of stock)", m2: "Cổ phiếu (stocks dropped)" },
  { word: "moving", m1: "Chuyển nhà / Dời lịch (moving in, moved)", m2: "Cảm động (really moving)" },
  { word: "record", m1: "Ghi hình / Ghi âm (being recorded)", m2: "Kỷ lục (sales record)" },
  { word: "glasses", m1: "Ly uống nước (tasting glasses)", m2: "Kính đeo mắt (reading glasses)" },
  { word: "coach", m1: "Huấn luyện viên (Coach Delaney)", m2: "Xe khách đưa đón (the coach picks us up)" },
  { word: "present", m1: "Dẫn chương trình / Thuyết trình (presenting)", m2: "Món quà (a present)" },
  { word: "show", m1: "Buổi biểu diễn (feeding show)", m2: "Dẫn đường / Chỉ chỗ (show you to your seats)" },
  { word: "report", m1: "Bản báo cáo (monthly report)", m2: "Đưa tin / Trình diện (report on / report to)" }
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
  { words: "plan ↔ plant ↔ plane", speak: "plan, plant, plane", vi: "kế hoạch ↔ nhà máy/cây ↔ máy bay" },
  { words: "new ↔ knew", speak: "new, knew", vi: "mới ↔ đã biết (đồng âm 100%)" },
  { words: "made ↔ maid", speak: "made, maid", vi: "làm / đóng ↔ người dọn phòng (đồng âm)" },
  { words: "sale ↔ sailed", speak: "sale, sailed", vi: "mở bán ↔ đi thuyền buồm" },
  { words: "matte ↔ mats", speak: "matte, mats", vi: "lớp sơn mờ ↔ tấm thảm" },
  { words: "biked ↔ baked", speak: "biked, baked", vi: "đạp xe ↔ nướng bánh" },
  { words: "ferry ↔ fare", speak: "ferry, fare", vi: "chuyến phà ↔ giá vé" },
  { words: "tried ↔ tired", speak: "tried, tired", vi: "đã thử ↔ mệt mỏi" },
  { words: "trays ↔ trains", speak: "trays, trains", vi: "khay đồ ăn ↔ tàu hỏa" },
  { words: "haul ↔ hall", speak: "haul, hall", vi: "kéo lên ↔ hội trường (đồng âm 100%)" },
  { words: "lunch ↔ launch", speak: "lunch, launch", vi: "bữa trưa ↔ buổi ra mắt / khởi chạy" },
  { words: "flavor ↔ favor", speak: "flavor, favor", vi: "hương vị ↔ sự giúp đỡ" },
  { words: "annual ↔ manual", speak: "annual, manual", vi: "hằng năm ↔ sách hướng dẫn" },
  { words: "lenses ↔ license", speak: "lenses, license", vi: "tròng kính ↔ giấy phép / bằng lái" },
  { words: "glasses ↔ classes", speak: "glasses, classes", vi: "kính đeo mắt ↔ lớp học" },
  { words: "computer ↔ commuter", speak: "computer, commuter", vi: "máy tính ↔ người đi làm hằng ngày" },
  { words: "cone ↔ phone", speak: "cone, phone", vi: "ốc quế ↔ điện thoại" }
];

// 90 câu luyện nghe Part 2 tinh tuyển từ 10 đề Study4 Collection 1 & chuẩn ETS (62 Lõi 450+ thuần mẹo / 28 Mở rộng 550+)
// cueKey dùng cho Mode "Phản xạ 2 chữ đầu": 'wh_place' | 'wh_time' | 'wh_person' | 'wh_reason' | 'wh_how_info' | 'choice' | 'yesno' | 'stmt'
const PART2_QUESTIONS = [
  // ==================== NHÓM 1: WH- CƠ BẢN (21 LÕI + 5 MỞ RỘNG) ====================
  {
    id: "p2_1", group: "p2_wh", core: true, tag: "Where (Ở đâu)", cueKey: "wh_place",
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
    id: "p2_2", source: "C1-T5Q8", group: "p2_wh", core: true, tag: "Where (Ở đâu — Bẫy đa nghĩa)", cueKey: "wh_place",
    firstWords: "Where can I find...",
    question: "Where can I find the floor manager later this afternoon?",
    questionVi: "Chiều nay tôi có thể tìm quản lý tầng ở đâu?",
    options: [
      { key: "A", text: "To mop the floor before we close.", vi: "Để lau sàn trước khi chúng ta đóng cửa.", trapTag: "🚫 Nhầm từ hỏi: 'To + V' trả lời cho Why + bẫy đa nghĩa 'floor (tầng) ↔ floor (sàn)'" },
      { key: "B", text: "No, around four o'clock.", vi: "Không, khoảng bốn giờ.", trapTag: "🚫 Gạch ngay 1 giây: Where không trả lời 'No' + nhầm sang giờ (When) + gần âm 'floor ↔ four'" },
      { key: "C", text: "She'll be over by the loading dock.", vi: "Cô ấy sẽ ở bên khu bốc dỡ hàng.", trapTag: "✅ Chuẩn 100%: Giới từ chỉ nơi chốn 'over by the loading dock'" }
    ],
    answer: "C",
    tip: "Nghe 'Where' → gạch ngay B ('No' + giờ) và A ('To + V' = Why, lặp 'floor'). Chốt C ('over by the loading dock')!"
  },
  {
    id: "p2_3", source: "C1-T3Q7", group: "p2_wh", core: true, tag: "Where (Đẩy nguồn hỗ trợ)", cueKey: "wh_place",
    firstWords: "Where can I pick up...",
    question: "Where can I pick up my conference badge?",
    questionVi: "Tôi có thể nhận thẻ hội nghị ở đâu?",
    options: [
      { key: "A", text: "It only takes a couple of minutes.", vi: "Chỉ mất vài phút thôi.", trapTag: "🚫 Nhầm từ hỏi: trả lời khoảng thời gian (How long)" },
      { key: "B", text: "Yes, they're printing the badges now.", vi: "Vâng, họ đang in thẻ ngay bây giờ.", trapTag: "🚫 Gạch ngay 1 giây: câu hỏi Where không trả lời 'Yes' + lặp từ 'badges'" },
      { key: "C", text: "The greeter near the entrance can point you there.", vi: "Người đón tiếp gần lối vào có thể chỉ đường cho bạn.", trapTag: "✅ Câu Vạn năng đẩy nguồn hỗ trợ + có vị trí 'near the entrance'" }
    ],
    answer: "C",
    tip: "Nghe 'Where' → gạch ngay B (có 'Yes' + lặp 'badges') và A (thời gian). Chốt C kiểu Vạn năng chỉ người hướng dẫn!"
  },
  {
    id: "p2_4", source: "C1-T9Q12", group: "p2_wh", core: true, tag: "Where (Ở đâu — Gạch No & lặp từ)", cueKey: "wh_place",
    firstWords: "Where's the staff...",
    question: "Where's the staff awards ceremony being held this year?",
    questionVi: "Lễ trao giải nhân viên năm nay được tổ chức ở đâu?",
    options: [
      { key: "A", text: "No, she hasn't won an award yet.", vi: "Không, cô ấy chưa giành được giải thưởng nào.", trapTag: "🚫 Gạch ngay 1 giây: Câu hỏi Where không trả lời 'No' + bẫy lặp từ 'awards ↔ award'" },
      { key: "B", text: "Sometime in the second week of March.", vi: "Vào khoảng tuần thứ hai của tháng Ba.", trapTag: "🚫 Nhầm từ hỏi: trả lời thời gian (When)" },
      { key: "C", text: "In the main banquet hall downstairs.", vi: "Ở sảnh tiệc chính dưới lầu.", trapTag: "✅ Chuẩn 100% cho Where: giới từ chỉ nơi chốn 'In the main banquet hall downstairs'" }
    ],
    answer: "C",
    tip: "Nghe 'Where' → gạch ngay A ('No' + lặp 'award') và B (tháng Ba = When). Chốt C có giới từ nơi chốn 'In ... downstairs'!"
  },
  {
    id: "p2_5", source: "C1-T5Q28", group: "p2_wh", core: true, tag: "Where (Vạn năng — Đẩy trách nhiệm)", cueKey: "wh_place",
    firstWords: "Where's the new...",
    question: "Where's the new touch tank going to be installed?",
    questionVi: "Bể thủy sinh chạm tay mới sẽ được lắp đặt ở đâu?",
    options: [
      { key: "A", text: "Probably next week.", vi: "Có lẽ vào tuần tới.", trapTag: "🚫 Nhầm từ hỏi: trả lời thời gian (When)" },
      { key: "B", text: "You'd have to ask Bernard.", vi: "Bạn phải hỏi Bernard mới biết.", trapTag: "✅ Câu trả lời Vạn năng kinh điển: 'You'd have to ask + Tên người'!" },
      { key: "C", text: "The installation looks great.", vi: "Việc lắp đặt trông rất tuyệt.", trapTag: "🚫 Bẫy lặp gốc từ 'installed ↔ installation'" }
    ],
    answer: "B",
    tip: "Không cần biết 'touch tank' là gì! Gạch A (trả lời When) và C (lặp 'installed/installation') → câu Vạn năng 'ask Bernard' thắng tuyệt đối!"
  },
  {
    id: "p2_6", source: "C1-T2Q15", group: "p2_wh", core: true, tag: "When (Bẫy đồng âm 'new/knew')", cueKey: "wh_time",
    firstWords: "When are the new...",
    question: "When are the new laptops being handed out to everyone?",
    questionVi: "Khi nào những chiếc laptop mới được phát cho mọi người?",
    options: [
      { key: "A", text: "Sometime next week, I heard.", vi: "Tôi nghe nói khoảng tuần tới.", trapTag: "✅ Chuẩn When: mốc thời gian tương lai ('Sometime next week')" },
      { key: "B", text: "Because the shipment got delayed.", vi: "Vì lô hàng bị trễ.", trapTag: "🚫 Nhầm từ hỏi: 'Because...' trả lời cho Why (tại sao)" },
      { key: "C", text: "No, I already knew about it.", vi: "Không, tôi đã biết chuyện đó rồi.", trapTag: "🚫 Gạch ngay: 'When' không trả lời 'No' + bẫy đồng âm 100% 'new ↔ knew'!" }
    ],
    answer: "A",
    tip: "Nghe 'When' → săn mốc thời gian ('next week'). Loại B ('Because') và C ('No' + đồng âm 'new ↔ knew')!"
  },
  {
    id: "p2_7", source: "C1-T3Q24", group: "p2_wh", core: true, tag: "When (Mãi đến... — Gần âm)", cueKey: "wh_time",
    firstWords: "When do advance tickets...",
    question: "When do advance tickets for the new film go on sale?",
    questionVi: "Khi nào vé đặt trước cho bộ phim mới được mở bán?",
    options: [
      { key: "A", text: "We sailed along the coast last month.", vi: "Chúng tôi đã đi thuyền dọc bờ biển tháng trước.", trapTag: "🚫 Bẫy gần âm kinh điển: 'sale (mở bán) ↔ sailed (đi thuyền)'!" },
      { key: "B", text: "Not until this weekend, apparently.", vi: "Dường như mãi đến cuối tuần này.", trapTag: "✅ Mẫu kinh điển cho When: 'Not until + mốc thời gian' ('this weekend')!" },
      { key: "C", text: "Yes, right by the main entrance.", vi: "Vâng, ngay cạnh lối vào chính.", trapTag: "🚫 Gạch ngay 1 giây: When không trả lời 'Yes' + nhầm sang nơi chốn (Where)" }
    ],
    answer: "B",
    tip: "Nghe 'When' → bắt ngay 'Not until + thời gian' ('this weekend'). Loại thẳng A (gần âm 'sale ↔ sailed') và C ('Yes')!"
  },
  {
    id: "p2_8", source: "C1-T5Q21", group: "p2_wh", core: true, tag: "When (As soon as...)", cueKey: "wh_time",
    firstWords: "When are we heading...",
    question: "When are we heading over to the exhibit hall?",
    questionVi: "Khi nào chúng ta sẽ sang hội trường triển lãm?",
    options: [
      { key: "A", text: "As soon as the morning session ends.", vi: "Ngay khi phiên buổi sáng kết thúc.", trapTag: "✅ Mẫu chuẩn When: mệnh đề thời gian 'As soon as...'" },
      { key: "B", text: "Yes, everyone's already registered.", vi: "Vâng, mọi người đều đã đăng ký rồi.", trapTag: "🚫 Gạch ngay 1 giây: Câu hỏi When không bao giờ trả lời 'Yes'!" },
      { key: "C", text: "They just painted the back wall.", vi: "Họ vừa sơn lại bức tường phía sau.", trapTag: "🚫 Bẫy gần âm 'hall (hội trường) ↔ wall (bức tường)' + lạc đề" }
    ],
    answer: "A",
    tip: "Gặp 'When' → ngoài giờ giấc/ngày tháng, cụm 'As soon as...' (ngay khi...) cực hay là đáp án đúng! Gạch B ('Yes') và C ('hall/wall')."
  },
  {
    id: "p2_9", source: "C1-T7Q14", group: "p2_wh", core: true, tag: "When (Not for another... — Bẫy Yes)", cueKey: "wh_time",
    firstWords: "When does the...",
    question: "When does the evening spin class begin?",
    questionVi: "Lớp đạp xe trong nhà (spin) buổi tối bắt đầu khi nào?",
    options: [
      { key: "A", text: "Not for another twenty minutes.", vi: "Còn hai mươi phút nữa mới bắt đầu.", trapTag: "✅ Mẫu chuẩn When: 'Not for another + khoảng thời gian'" },
      { key: "B", text: "Yes, she's just a beginner.", vi: "Vâng, cô ấy chỉ mới là người mới bắt đầu.", trapTag: "🚫 Gạch 1 giây: câu When không đáp 'Yes' + bẫy gần âm 'begin' ↔ 'beginner'" },
      { key: "C", text: "In the studio downstairs.", vi: "Ở phòng tập dưới lầu.", trapTag: "🚫 Nhầm từ hỏi: trả lời nơi chốn (Where)" }
    ],
    answer: "A",
    tip: "Nghe 'When' → gạch B trong 1 giây (có 'Yes' + bẫy 'begin/beginner'), gạch C (nơi chốn). Thuộc lòng cụm 'Not for another + thời gian' = còn bao lâu nữa."
  },
  {
    id: "p2_10", source: "C1-T1Q22", group: "p2_wh", core: true, tag: "When (Câu Vạn năng — Đẩy nguồn tin)", cueKey: "wh_time",
    firstWords: "When's the deadline...",
    question: "When's the deadline for renewing our parking permit?",
    questionVi: "Hạn chót gia hạn giấy phép đỗ xe của chúng ta là khi nào?",
    options: [
      { key: "A", text: "The facilities team would know that.", vi: "Đội cơ sở vật chất sẽ biết điều đó.", trapTag: "✅ Câu Vạn năng kiểu đẩy nguồn tin: chỉ người/bộ phận biết câu trả lời!" },
      { key: "B", text: "In the newer parking structure.", vi: "Trong nhà để xe mới hơn.", trapTag: "🚫 Nhầm từ hỏi: trả lời nơi chốn (Where) + lặp 'parking' & gần âm 'renewing ↔ newer'" },
      { key: "C", text: "Yes, I renewed mine last month.", vi: "Vâng, tôi đã gia hạn của tôi tháng trước.", trapTag: "🚫 Gạch ngay 1 giây: Câu hỏi When không trả lời 'Yes' + lặp từ 'renewed'!" }
    ],
    answer: "A",
    tip: "Nghe 'When' → gạch C ('Yes' + lặp 'renewed') và gạch B (địa điểm + lặp 'parking') → chốt ngay câu Vạn năng A ('...would know that')!"
  },
  {
    id: "p2_11", source: "C1-T5Q7", group: "p2_wh", core: false, tag: "Who 550+ (Tổ chức / Xưởng — Bẫy đồng âm)", cueKey: "wh_person",
    firstWords: "Who made this...",
    question: "Who made this dining table?",
    questionVi: "Ai đã đóng chiếc bàn ăn này vậy?",
    options: [
      { key: "A", text: "A small workshop out in Portland.", vi: "Một xưởng nhỏ ở ngoài Portland.", trapTag: "✅ Chuẩn Who: Tên đơn vị/xưởng sản xuất ('A small workshop') trả lời cho Ai làm" },
      { key: "B", text: "The maid dusts it every morning.", vi: "Người dọn phòng lau bụi nó mỗi sáng.", trapTag: "🚫 BẪY ĐỒNG ÂM 100%: 'made (làm)' ↔ 'maid (người dọn phòng)'!" },
      { key: "C", text: "Yes, that table's on sale now.", vi: "Vâng, cái bàn đó đang giảm giá.", trapTag: "🚫 Gạch ngay 1 giây: Câu hỏi Who không trả lời 'Yes' + lặp 'table'" }
    ],
    answer: "A",
    tip: "Nghe 'Who made...' → gạch ngay C ('Yes') và B (bẫy đồng âm kinh điển 'made ↔ maid'). Đáp án Who có thể là xưởng/công ty!"
  },
  {
    id: "p2_12", source: "C1-T1Q17", group: "p2_wh", core: true, tag: "Who (Ai)", cueKey: "wh_person",
    firstWords: "Who has to approve...",
    question: "Who has to approve the final proof before we start printing?",
    questionVi: "Ai phải duyệt bản in thử cuối cùng trước khi chúng ta bắt đầu in?",
    options: [
      { key: "A", text: "Right after lunch, probably.", vi: "Có lẽ là ngay sau bữa trưa.", trapTag: "🚫 Nhầm từ hỏi: trả lời thời gian (When)" },
      { key: "B", text: "Yes, it's already been printed.", vi: "Vâng, nó đã được in rồi.", trapTag: "🚫 Gạch ngay 1 giây: Câu hỏi Who không trả lời 'Yes' + lặp từ 'printing ↔ printed'!" },
      { key: "C", text: "Rachel, the production manager.", vi: "Rachel, quản lý sản xuất.", trapTag: "✅ Chuẩn Who 100%: tên riêng (Rachel) + chức danh (production manager)" }
    ],
    answer: "C",
    tip: "Nghe 'Who' → săn tên riêng hoặc chức danh ('Rachel, the production manager'). Loại ngay B ('Yes' + lặp 'printed') và A (thời gian)."
  },
  {
    id: "p2_13", group: "p2_wh", core: true, tag: "Who (Phòng ban)", cueKey: "wh_person",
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
    id: "p2_14", source: "C1-T8Q25", group: "p2_wh", core: true, tag: "Who (Ai — Bẫy đa nghĩa 'present')", cueKey: "wh_person",
    firstWords: "Who's presenting the...",
    question: "Who's presenting the station's new evening program?",
    questionVi: "Ai sẽ dẫn chương trình buổi tối mới của đài?",
    options: [
      { key: "A", text: "A present for the top listener.", vi: "Một món quà cho thính giả hàng đầu.", trapTag: "🚫 Bẫy lặp từ đa nghĩa: 'presenting' (dẫn chương trình) ↔ 'a present' (món quà)" },
      { key: "B", text: "Bernard's been picked for it.", vi: "Bernard đã được chọn đảm nhận việc đó.", trapTag: "✅ Chuẩn 100%: Bắt trúng tên riêng ('Bernard') trả lời cho 'Who'" },
      { key: "C", text: "Every weekday at seven.", vi: "Mỗi ngày trong tuần lúc bảy giờ.", trapTag: "🚫 Nhầm từ hỏi: Trả lời tần suất/giờ (When / How often)" }
    ],
    answer: "B",
    tip: "Nghe 'Who' → bắt ngay tên riêng 'Bernard' (B). Gạch A (bẫy đa nghĩa presenting ↔ a present) và C (trả lời giờ)."
  },
  {
    id: "p2_15", source: "C1-T9Q29", group: "p2_wh", core: true, tag: "Who (Câu Vạn năng — Gạch Sure)", cueKey: "wh_person",
    firstWords: "Who's going to...",
    question: "Who's going to lead the new guided brewery tours?",
    questionVi: "Ai sẽ dẫn các chuyến tham quan nhà máy bia có hướng dẫn mới?",
    options: [
      { key: "A", text: "That hasn't been settled yet.", vi: "Việc đó vẫn chưa được quyết định.", trapTag: "✅ Câu trả lời Vạn năng kinh điển: 'hasn't been settled yet' = 'hasn't been decided yet'" },
      { key: "B", text: "Sure, put my name down for one.", vi: "Chắc rồi, ghi tên tôi vào một suất nhé.", trapTag: "🚫 Gạch ngay 1 giây: Câu hỏi Who không bao giờ mở đầu bằng 'Sure'!" },
      { key: "C", text: "They pour pretty generous samples.", vi: "Họ rót mẫu thử khá hào phóng.", trapTag: "🚫 Đánh lạc hướng bằng ngữ cảnh nhà máy bia ('brewery ↔ pour samples')" }
    ],
    answer: "A",
    tip: "Nghe 'Who' mà không thấy tên người → săn ngay Câu Vạn năng 'hasn't been settled yet' (= chưa quyết định) và gạch B ('Sure') trong 1 giây!"
  },
  {
    id: "p2_16", source: "C1-T2Q23", group: "p2_wh", core: true, tag: "Why (Bẫy Yes/No kép + To + V)", cueKey: "wh_reason",
    firstWords: "Why's the lobby...",
    question: "Why's the lobby fountain switched off this morning?",
    questionVi: "Tại sao đài phun nước ở sảnh lại bị tắt sáng nay?",
    options: [
      { key: "A", text: "No, I haven't found it anywhere.", vi: "Không, tôi tìm khắp nơi vẫn chưa thấy nó.", trapTag: "🚫 Gạch ngay 1 giây: 'Why' không trả lời 'No' + bẫy gần âm 'fountain ↔ found it'!" },
      { key: "B", text: "The maintenance crew is draining it to clean the filter.", vi: "Đội bảo trì đang xả nước để vệ sinh bộ lọc.", trapTag: "✅ Chuẩn Why không cần 'Because': nêu trực tiếp lý do + 'to clean'" },
      { key: "C", text: "Yes, the water was really cold.", vi: "Vâng, nước lạnh thật sự.", trapTag: "🚫 Gạch ngay 1 giây: 'Why' không trả lời 'Yes' + bẫy ngữ cảnh 'fountain ↔ water'" }
    ],
    answer: "B",
    tip: "Siêu dễ ăn điểm 450+: nghe 'Why' → gạch sạch A ('No') và C ('Yes') trong 1 giây, chốt ngay B mà không cần hiểu hết từ vựng!"
  },
  {
    id: "p2_17", group: "p2_wh", core: true, tag: "Why (Tại sao — To + V)", cueKey: "wh_reason",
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
    id: "p2_18", source: "C1-T10Q15", group: "p2_wh", core: true, tag: "Why (Lý do — Bẫy 'computer/commuter')", cueKey: "wh_reason",
    firstWords: "Why can't Mr. Foster...",
    question: "Why can't Mr. Foster lead the computer workshop this afternoon?",
    questionVi: "Tại sao ông Foster không thể chủ trì buổi hội thảo máy tính chiều nay?",
    options: [
      { key: "A", text: "The commuter pass costs less now.", vi: "Vé đi lại hằng ngày giờ rẻ hơn rồi.", trapTag: "🚫 BẪY GẦN ÂM CỰC GẮT: 'computer' (máy tính) ↔ 'commuter' (người đi làm hằng ngày)!" },
      { key: "B", text: "Because he's home with a bad cold.", vi: "Vì ông ấy đang ở nhà bị cảm lạnh nặng.", trapTag: "✅ Trả lời trực tiếp cho Why: 'Because...' + khớp đại từ 'he' (Mr. Foster)" },
      { key: "C", text: "In the reading room on the second floor.", vi: "Trong phòng đọc sách ở tầng hai.", trapTag: "🚫 Nhầm sang nơi chốn (Where) + gần âm 'lead ↔ reading'" }
    ],
    answer: "B",
    tip: "Nghe 'Why' → săn ngay 'Because...'. Đừng để dính bẫy âm thanh 'computer ↔ commuter' ở A và nơi chốn ở C!"
  },
  {
    id: "p2_19", source: "C1-T8Q18", group: "p2_wh", core: false, tag: "What 550+ (Cái gì — Bẫy Yes + Gần âm)", cueKey: "wh_how_info",
    firstWords: "What flavor would you...",
    question: "What flavor would you like me to add to your drink?",
    questionVi: "Bạn muốn tôi thêm hương vị gì vào đồ uống của bạn?",
    options: [
      { key: "A", text: "As soon as the machine's free.", vi: "Ngay khi máy trống.", trapTag: "🚫 Nhầm từ hỏi: Trả lời thời gian (When)" },
      { key: "B", text: "Yes, that's a big favor, thanks.", vi: "Vâng, đó là một sự giúp đỡ lớn, cảm ơn.", trapTag: "🚫 Bẫy kép: Câu hỏi What không trả lời 'Yes' + bẫy gần âm 'flavor ↔ favor'" },
      { key: "C", text: "I'd love some caramel, thanks.", vi: "Tôi muốn thêm một chút caramel, cảm ơn.", trapTag: "✅ Chuẩn 100%: Nêu đúng tên hương vị ('caramel')" }
    ],
    answer: "C",
    tip: "Nghe 'What flavor...' → gạch 1 giây B (dính 'Yes' + gần âm 'flavor ↔ favor') và gạch A (trả lời When). Chốt C ('caramel')."
  },
  {
    id: "p2_20", source: "C1-T3Q15", group: "p2_wh", core: true, tag: "What (Vạn năng — Đa nghĩa 'painting')", cueKey: "wh_how_info",
    firstWords: "What do we need...",
    question: "What do we need to bring to the first painting class?",
    questionVi: "Chúng ta cần mang gì đến buổi học vẽ đầu tiên?",
    options: [
      { key: "A", text: "Isn't there a list on the sign-up page?", vi: "Chẳng phải có một danh sách trên trang đăng ký sao?", trapTag: "✅ Câu Vạn năng hỏi ngược chỉ nguồn tra cứu ('a list on the sign-up page')!" },
      { key: "B", text: "They're painting the hallway tomorrow.", vi: "Họ sẽ sơn hành lang vào ngày mai.", trapTag: "🚫 Bẫy đa nghĩa/lặp từ: 'painting class (vẽ tranh) ↔ painting the hallway (sơn tường)'!" },
      { key: "C", text: "Yes, she's a wonderful teacher.", vi: "Vâng, cô ấy là một giáo viên tuyệt vời.", trapTag: "🚫 Gạch ngay 1 giây: câu hỏi What không bao giờ trả lời 'Yes'!" }
    ],
    answer: "A",
    tip: "Nghe 'What' → gạch ngay C ('Yes') và B (lặp 'painting' đổi nghĩa sang sơn tường). Chốt A kiểu hỏi ngược chỉ chỗ xem danh sách!"
  },
  {
    id: "p2_21", group: "p2_wh", core: true, tag: "What time (Mấy giờ)", cueKey: "wh_time",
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
    id: "p2_22", source: "C1-T10Q13", group: "p2_wh", core: true, tag: "Which (Cái nào — Gạch Yes 1 giây)", cueKey: "wh_how_info",
    firstWords: "Which of these...",
    question: "Which of these bottles did Gordon say would go best with the meal?",
    questionVi: "Gordon nói chai nào trong số những chai này sẽ hợp nhất với bữa ăn?",
    options: [
      { key: "A", text: "The one on the top shelf.", vi: "Chai ở trên kệ cao nhất.", trapTag: "✅ Mẫu chuẩn 100% cho Which: 'The one...' chỉ đích danh 1 chai" },
      { key: "B", text: "Yes, he really enjoyed it.", vi: "Vâng, anh ấy thực sự rất thích nó.", trapTag: "🚫 Gạch ngay 1 giây: Câu hỏi Which không bao giờ trả lời 'Yes'!" },
      { key: "C", text: "Around forty dollars a bottle.", vi: "Khoảng bốn mươi đô la một chai.", trapTag: "🚫 Nhầm sang giá tiền (How much) + lặp từ 'bottle'" }
    ],
    answer: "A",
    tip: "Nghe 'Which...' → săn mẫu 'The one...'. Gạch ngay B ('Yes') và C (tiền + lặp 'bottle') là ăn chắc A!"
  },
  {
    id: "p2_23", source: "C1-T1Q11", group: "p2_wh", core: true, tag: "Which (Cái nào)", cueKey: "wh_how_info",
    firstWords: "Which main dish...",
    question: "Which main dish should we serve at the company lunch?",
    questionVi: "Chúng ta nên phục vụ món chính nào cho bữa trưa công ty?",
    options: [
      { key: "A", text: "Yes, the caterer already confirmed everything.", vi: "Vâng, nhà cung cấp suất ăn đã xác nhận mọi thứ rồi.", trapTag: "🚫 Gạch ngay 1 giây: Câu hỏi Which không bao giờ trả lời 'Yes'!" },
      { key: "B", text: "Why don't we go with the grilled chicken?", vi: "Sao chúng ta không chọn món gà nướng nhỉ?", trapTag: "✅ Chuẩn Which: đề xuất đích danh 1 món ăn ('grilled chicken')" },
      { key: "C", text: "Sometime next Friday, probably.", vi: "Có lẽ vào lúc nào đó thứ Sáu tuần tới.", trapTag: "🚫 Nhầm từ hỏi: trả lời thời gian (When)" }
    ],
    answer: "B",
    tip: "Nghe 'Which main dish' → gạch ngay A ('Yes') và gạch C (thời gian/When) → chốt B ('go with the grilled chicken')."
  },
  {
    id: "p2_24", source: "C1-T9Q9", group: "p2_wh", core: false, tag: "Which 550+ (Sân ga nào — Bẫy train/training)", cueKey: "wh_how_info",
    firstWords: "Which platform does...",
    question: "Which platform does the Bayford train leave from?",
    questionVi: "Chuyến tàu đi Bayford xuất phát từ sân ga nào?",
    options: [
      { key: "A", text: "The next one's in about ten minutes.", vi: "Chuyến tiếp theo khoảng mười phút nữa.", trapTag: "🚫 Nhầm từ hỏi: trả lời thời gian (When / How soon)" },
      { key: "B", text: "Our training sessions are held upstairs.", vi: "Các buổi đào tạo của chúng tôi được tổ chức ở tầng trên.", trapTag: "🚫 Bẫy đa nghĩa/gần âm kinh điển: 'train (tàu hỏa) ↔ training (đào tạo)'" },
      { key: "C", text: "It goes out from number five.", vi: "Nó xuất phát từ số năm.", trapTag: "✅ Chuẩn Which platform: chỉ đích danh số sân ga ('number five') + đồng nghĩa 'goes out from' = 'leave from'" }
    ],
    answer: "C",
    tip: "Nghe 'Which platform' → săn con số cụ thể ('number five'). Đừng dính bẫy cực phổ biến 'train (tàu) ↔ training (đào tạo)' ở B!"
  },
  {
    id: "p2_25", group: "p2_wh", core: false, tag: "When (Gián tiếp — Bẫy giờ)", cueKey: "wh_time",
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
    id: "p2_26", source: "C1-T2Q9", group: "p2_wh", core: false, tag: "Who (Câu vạn năng)", cueKey: "wh_person",
    firstWords: "Who's presenting the...",
    question: "Who's presenting the traffic report this hour?",
    questionVi: "Ai sẽ trình bày bản tin giao thông giờ này?",
    options: [
      { key: "A", text: "No, the microphone's working fine.", vi: "Không, micro đang hoạt động tốt.", trapTag: "🚫 Gạch ngay 1 giây: câu hỏi 'Who' không trả lời 'No'!" },
      { key: "B", text: "Isn't it written on the schedule board?", vi: "Chẳng phải đã ghi trên bảng lịch trình rồi sao?", trapTag: "✅ Câu Vạn năng kinh điển: chỉ sang nguồn chứa thông tin ('schedule board')" },
      { key: "C", text: "The report covers the highway closures.", vi: "Bản tin đề cập đến các đoạn đường cao tốc bị đóng.", trapTag: "🚫 Bẫy lặp từ 'report' + từ liên quan 'traffic ↔ highway'" }
    ],
    answer: "B",
    tip: "Hỏi 'Who' mà không thấy tên người → gạch A ('No') và C (lặp 'report'), chốt ngay câu Vạn năng chỉ ra 'schedule board'!"
  },
  // ==================== NHÓM 2: BIẾN THỂ HOW (14 LÕI + 2 MỞ RỘNG) ====================
  {
    id: "p2_27", source: "C1-T1Q7", group: "p2_how", core: true, tag: "How (Cách thức)", cueKey: "wh_how_info",
    firstWords: "How will the crew...",
    question: "How will the crew get the new copier up to the fourth floor?",
    questionVi: "Đội vận chuyển sẽ đưa máy photocopy mới lên tầng bốn bằng cách nào?",
    options: [
      { key: "A", text: "Yes, by four o'clock.", vi: "Vâng, trước bốn giờ.", trapTag: "🚫 Gạch ngay 1 giây: Câu hỏi How không trả lời 'Yes' + bẫy gần âm 'fourth ↔ four'!" },
      { key: "B", text: "The copier's on the fourth floor.", vi: "Máy photocopy đang ở tầng bốn.", trapTag: "🚫 Bẫy lặp nguyên cụm từ 'copier' và 'fourth floor'" },
      { key: "C", text: "They'll use the freight elevator.", vi: "Họ sẽ sử dụng thang máy chở hàng.", trapTag: "✅ Chuẩn How: nêu rõ cách thức/phương tiện ('dùng thang máy chở hàng')" }
    ],
    answer: "C",
    tip: "Nghe 'How' → gạch ngay A ('Yes' + bẫy âm fourth/four) và gạch B (lặp 'copier' + 'fourth floor') → chốt chắc C!"
  },
  {
    id: "p2_28", source: "C1-T7Q24", group: "p2_how", core: true, tag: "How (Cách làm — By + V-ing)", cueKey: "wh_how_info",
    firstWords: "How are we...",
    question: "How are we going to cut down on all this wasted fabric?",
    questionVi: "Chúng ta sẽ cắt giảm lượng vải bị lãng phí này bằng cách nào?",
    options: [
      { key: "A", text: "By laying the pieces closer together.", vi: "Bằng cách xếp các mảnh vải sát nhau hơn.", trapTag: "✅ Chuẩn sách giáo khoa cho How: 'By + V-ing' (chỉ cách thức)" },
      { key: "B", text: "She usually works in the cutting room.", vi: "Cô ấy thường làm việc trong phòng cắt.", trapTag: "🚫 Bẫy đa nghĩa/lặp từ: 'cut down on' (cắt giảm) ↔ 'cutting room' (phòng cắt)" },
      { key: "C", text: "No, it wasn't a waste of money.", vi: "Không, đó không phải là sự lãng phí tiền bạc.", trapTag: "🚫 Gạch 1 giây: câu How không đáp 'No' + lặp từ 'wasted/waste'" }
    ],
    answer: "A",
    tip: "Nghe 'How are we going to...' → bắt ngay công thức vàng 'By + V-ing' ở A. Gạch C (có 'No' + lặp 'waste') và B (lặp 'cut/cutting')."
  },
  {
    id: "p2_29", group: "p2_how", core: true, tag: "How do I get to... (Đẩy trách nhiệm)", cueKey: "wh_how_info",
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
    id: "p2_30", source: "C1-T4Q14", group: "p2_how", core: false, tag: "How do I... 550+ (Gián tiếp)", cueKey: "wh_how_info",
    firstWords: "How do I get...",
    question: "How do I get the wash cycle to start?",
    questionVi: "Làm thế nào để khởi động chu trình giặt?",
    options: [
      { key: "A", text: "Yes, I washed it last weekend.", vi: "Vâng, tôi đã giặt nó cuối tuần trước.", trapTag: "🚫 Gạch ngay 1 giây: Câu hỏi How không trả lời 'Yes' + lặp từ 'wash ↔ washed'" },
      { key: "B", text: "A premium wash package.", vi: "Một gói giặt cao cấp.", trapTag: "🚫 Bẫy lặp từ 'wash' + trả lời kiểu What/Which, không chỉ cách làm" },
      { key: "C", text: "The tokens are in that dispenser.", vi: "Xu giặt nằm trong máy nhả xu kia kìa.", trapTag: "✅ Chuẩn ETS: Chỉ gián tiếp bước đầu tiên (lấy xu để chạy máy) và sống sót sau khi gạch A, B!" }
    ],
    answer: "C",
    tip: "Không cần biết 'tokens / dispenser'! Nghe 'How do I...' → gạch ngay A ('Yes' + 'washed') và B (lặp 'wash') là ăn chắc C!"
  },
  {
    id: "p2_31", source: "C1-T2Q10", group: "p2_how", core: true, tag: "How often (Tần suất)", cueKey: "wh_time",
    firstWords: "How often do the...",
    question: "How often do the tour boats leave the dock?",
    questionVi: "Thuyền du lịch rời bến bao lâu một lần?",
    options: [
      { key: "A", text: "Every half hour or so.", vi: "Cứ khoảng nửa tiếng một chuyến.", trapTag: "✅ Chuẩn How often: cụm từ chỉ tần suất 'Every half hour'" },
      { key: "B", text: "The boat ride was wonderful.", vi: "Chuyến đi thuyền thật tuyệt vời.", trapTag: "🚫 Bẫy lặp từ 'boats ↔ boat' + lệch thì quá khứ ('was')" },
      { key: "C", text: "Yes, from the north pier.", vi: "Vâng, xuất phát từ cầu tàu phía bắc.", trapTag: "🚫 Gạch ngay 1 giây: 'How often' không trả lời 'Yes' + nhầm sang nơi chốn (Where)" }
    ],
    answer: "A",
    tip: "Nghe 'How often' → săn ngay 'Every / Once / Twice'. Loại C ('Yes') và B (lặp 'boat') là ăn chắc A!"
  },
  {
    id: "p2_32", source: "C1-T5Q23", group: "p2_how", core: true, tag: "How often (Tần suất — Bẫy How long)", cueKey: "wh_time",
    firstWords: "How often do...",
    question: "How often do the exercise machines here get a full service?",
    questionVi: "Bao lâu một lần các máy tập ở đây được bảo dưỡng toàn diện?",
    options: [
      { key: "A", text: "For around twenty minutes each.", vi: "Khoảng hai mươi phút mỗi cái.", trapTag: "🚫 BẪY KINH ĐIỂN: 'For + khoảng thời gian' trả lời cho How long, KHÔNG phải How often!" },
      { key: "B", text: "Roughly every three months, I think.", vi: "Khoảng ba tháng một lần, tôi nghĩ vậy.", trapTag: "✅ Chuẩn How often: từ chỉ tần suất 'every three months'" },
      { key: "C", text: "Yes, that one's out of order today.", vi: "Vâng, cái đó hôm nay bị hỏng.", trapTag: "🚫 Gạch ngay 1 giây: How often không trả lời 'Yes'!" }
    ],
    answer: "B",
    tip: "Phân biệt sống còn: 'How often' → săn 'every / once / twice'. Đừng rơi vào bẫy 'For 20 minutes' (của How long) và gạch ngay 'Yes'!"
  },
  {
    id: "p2_33", source: "C1-T6Q18", group: "p2_how", core: true, tag: "How long (Bao lâu — Bẫy How often)", cueKey: "wh_time",
    firstWords: "How long does...",
    question: "How long does the large-load dryer take to finish?",
    questionVi: "Máy sấy cỡ lớn chạy mất bao lâu thì xong?",
    options: [
      { key: "A", text: "There are four large ones.", vi: "Có bốn cái loại lớn.", trapTag: "🚫 Nhầm sang số lượng (How many) + bẫy lặp từ 'large'" },
      { key: "B", text: "Only once in a while.", vi: "Chỉ thỉnh thoảng thôi.", trapTag: "🚫 Bẫy kinh điển: trả lời tần suất (How often), KHÔNG phải khoảng thời gian!" },
      { key: "C", text: "Just under an hour, I think.", vi: "Chỉ dưới một tiếng, tôi nghĩ vậy.", trapTag: "✅ Chuẩn 100% cho How long: khoảng thời gian 'Just under an hour'" }
    ],
    answer: "C",
    tip: "Nghe 'How long' → săn khoảng thời gian ('under an hour'). Đừng nhầm với 'four large ones' (How many + lặp 'large') hay 'once in a while' (How often)!"
  },
  {
    id: "p2_34", source: "C1-T8Q20", group: "p2_how", core: true, tag: "How long (Bao lâu — Khoảng thời gian)", cueKey: "wh_time",
    firstWords: "How long has the...",
    question: "How long has the packing machine been out of service?",
    questionVi: "Máy đóng gói đã ngừng hoạt động bao lâu rồi?",
    options: [
      { key: "A", text: "I'm afraid I don't have any free time.", vi: "Tôi e là mình không có chút thời gian rảnh nào.", trapTag: "🚫 Lạc đề: Đưa từ 'time' để đánh lạc hướng, không trả lời độ dài thời gian" },
      { key: "B", text: "The machine's just past the loading area.", vi: "Cái máy nằm ngay qua khu vực bốc hàng.", trapTag: "🚫 Bẫy lặp từ 'machine' + nhầm sang nơi chốn (Where)" },
      { key: "C", text: "Close to two days now.", vi: "Gần hai ngày rồi.", trapTag: "✅ Chuẩn 100%: Khoảng thời gian trực tiếp ('Close to two days now')" }
    ],
    answer: "C",
    tip: "Nghe 'How long' → săn khoảng thời gian (days/hours/weeks). Loại B (lặp 'machine' + trả lời Where), chốt ngay C ('two days')."
  },
  {
    id: "p2_35", source: "C1-T2Q8", group: "p2_how", core: true, tag: "How many (Số lượng)", cueKey: "wh_how_info",
    firstWords: "How many jars...",
    question: "How many jars of the wildflower honey do you have left?",
    questionVi: "Bạn còn lại bao nhiêu lọ mật ong hoa dại?",
    options: [
      { key: "A", text: "Yes, the bees were very busy this year.", vi: "Vâng, năm nay ong làm việc rất chăm chỉ.", trapTag: "🚫 Gạch ngay 1 giây: 'How many' không trả lời 'Yes' + bẫy ngữ cảnh 'honey ↔ bees'" },
      { key: "B", text: "Only about four, I think.", vi: "Tôi nghĩ chỉ còn khoảng bốn lọ thôi.", trapTag: "✅ Chuẩn How many: nêu con số trực tiếp ('Only about four')" },
      { key: "C", text: "Sure, I'll set some aside for you.", vi: "Chắc chắn rồi, tôi sẽ để dành một ít cho bạn.", trapTag: "🚫 Gạch ngay 1 giây: 'How many' không mở đầu bằng 'Sure'!" }
    ],
    answer: "B",
    tip: "Nghe 'How many' → gạch ngay A ('Yes') và C ('Sure') trong 1 giây, chốt ngay con số 'Only about four'!"
  },
  {
    id: "p2_36", group: "p2_how", core: true, tag: "How much (Giá tiền)", cueKey: "wh_how_info",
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
    id: "p2_37", source: "C1-T6Q26", group: "p2_how", core: true, tag: "How much (Giá tiền)", cueKey: "wh_how_info",
    firstWords: "How much would it...",
    question: "How much would it cost to resole these boots?",
    questionVi: "Thay đế đôi bốt này hết bao nhiêu tiền?",
    options: [
      { key: "A", text: "They should be ready by Friday.", vi: "Chúng sẽ sẵn sàng trước thứ Sáu.", trapTag: "🚫 Nhầm từ hỏi: trả lời thời gian (When)" },
      { key: "B", text: "The resoling costs about thirty dollars.", vi: "Tiền thay đế tốn khoảng ba mươi đô la.", trapTag: "✅ Chuẩn 100% cho How much: nêu thẳng số tiền 'about thirty dollars'" },
      { key: "C", text: "Those with the worn heels.", vi: "Đôi có phần gót bị mòn kia.", trapTag: "🚫 Nhầm từ hỏi: chỉ định đôi nào (Which)" }
    ],
    answer: "B",
    tip: "Nghe 'How much' → săn thẳng tiền tệ ('thirty dollars')! Ngoại lệ cần nhớ: có lặp từ 'costs' nhưng khớp thẳng tiền bạc thì vẫn CHỌN!"
  },
  {
    id: "p2_38", group: "p2_how", core: true, tag: "How soon (Bao lâu nữa)", cueKey: "wh_time",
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
    id: "p2_39", group: "p2_how", core: true, tag: "How far (Bao xa)", cueKey: "wh_how_info",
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
    id: "p2_40", source: "C1-T1Q15", group: "p2_how", core: true, tag: "How do you like... (Cảm nhận)", cueKey: "wh_how_info",
    firstWords: "How do you like...",
    question: "How do you like the main course so far?",
    questionVi: "Bạn thấy món chính nãy giờ thế nào?",
    options: [
      { key: "A", text: "Of course, help yourself.", vi: "Tất nhiên rồi, cứ tự nhiên đi.", trapTag: "🚫 Bẫy đa nghĩa/lặp âm 'main course ↔ Of course' + How không trả lời 'Of course'!" },
      { key: "B", text: "It's absolutely delicious.", vi: "Nó thực sự rất ngon.", trapTag: "✅ Chuẩn hỏi cảm nhận 'How do you like...': câu khen/nhận xét ('delicious')" },
      { key: "C", text: "At the new place downtown.", vi: "Ở chỗ mới trong trung tâm thành phố.", trapTag: "🚫 Nhầm từ hỏi: trả lời địa điểm (Where)" }
    ],
    answer: "B",
    tip: "Nghe 'How do you like...' → săn câu khen/chê ('delicious'). Gạch A trong 1 giây vì 'Of course' vừa vi phạm luật Wh- vừa lặp âm 'course'!"
  },
  {
    id: "p2_41", group: "p2_how", core: false, tag: "How come 550+ (= Why)", cueKey: "wh_reason",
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
    id: "p2_42", group: "p2_how", core: true, tag: "How about (Gợi ý)", cueKey: "stmt",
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
  // ==================== NHÓM 3: CÂU HỎI LỰA CHỌN A OR B (8 LÕI + 4 MỞ RỘNG) ====================
  {
    id: "p2_43", source: "C1-T6Q10", group: "p2_choice", core: true, tag: "A or B? (Gạch sạch Yes/No)", cueKey: "choice",
    firstWords: "Did you finish ... or are you still...?",
    question: "Did you finish trimming the booklets, or are you still cutting them?",
    questionVi: "Bạn đã xén xong các tập sách nhỏ chưa, hay vẫn đang cắt chúng?",
    options: [
      { key: "A", text: "Yes, I trimmed the hedges.", vi: "Vâng, tôi đã tỉa hàng rào cây rồi.", trapTag: "🚫 Gạch ngay 1 giây: Câu lựa chọn 'or' không trả lời 'Yes' + lặp từ 'trimming ↔ trimmed'!" },
      { key: "B", text: "No, they're printed on glossy paper.", vi: "Không, chúng được in trên giấy bóng.", trapTag: "🚫 Gạch ngay 1 giây: Câu lựa chọn 'or' không trả lời 'No'!" },
      { key: "C", text: "Just a couple more to go.", vi: "Chỉ còn vài cuốn nữa là xong.", trapTag: "✅ Đáp án chuẩn ETS: xác nhận vẫn đang làm dở (chỉ còn vài cuốn nữa)" }
    ],
    answer: "C",
    tip: "Không cần biết từ 'booklets' hay 'trimming'! Nghe thấy 'or' → gạch luôn cả A ('Yes') và B ('No') là ăn chắc C trong 1 giây!"
  },
  {
    id: "p2_44", group: "p2_choice", core: true, tag: "A or B? (It's up to you)", cueKey: "choice",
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
    id: "p2_45", group: "p2_choice", core: false, tag: "A or B? 550+ (Đồng nghĩa)", cueKey: "choice",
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
    id: "p2_46", group: "p2_choice", core: true, tag: "A or B? (Either)", cueKey: "choice",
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
    id: "p2_47", group: "p2_choice", core: true, tag: "A or B? (Neither)", cueKey: "choice",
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
    id: "p2_48", group: "p2_choice", core: true, tag: "A or B? (Both)", cueKey: "choice",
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
    id: "p2_49", source: "C1-T8Q24", group: "p2_choice", core: true, tag: "A or B? (Bẫy Yes + Gần âm)", cueKey: "choice",
    firstWords: "Are these lenses ... single-vision or bifocal?",
    question: "Are these lenses single-vision or bifocal?",
    questionVi: "Những tròng kính này là đơn tròng hay hai tròng?",
    options: [
      { key: "A", text: "Yes, I renewed my license last week.", vi: "Vâng, tôi đã gia hạn giấy phép vào tuần trước.", trapTag: "🚫 Bẫy kép: Câu hỏi A or B không trả lời 'Yes' + bẫy gần âm 'lenses ↔ license'" },
      { key: "B", text: "They're single-vision.", vi: "Chúng là loại đơn tròng.", trapTag: "✅ Chuẩn 100%: Chọn thẳng phương án 1 ('single-vision')" },
      { key: "C", text: "About ninety dollars altogether.", vi: "Tổng cộng khoảng chín mươi đô la.", trapTag: "🚫 Nhầm từ hỏi: Trả lời giá tiền (How much)" }
    ],
    answer: "B",
    tip: "Nghe 'A or B?' → gạch 1 giây A (có 'Yes' + gần âm 'lenses ↔ license') và gạch C (giá tiền). Chốt thẳng B!"
  },
  {
    id: "p2_50", source: "C1-T3Q10", group: "p2_choice", core: false, tag: "A or B? 550+ (Đồng nghĩa)", cueKey: "choice",
    firstWords: "Would you like ... one copy ... or ... two?",
    question: "Would you like just one copy of this poster, or shall I make you two?",
    questionVi: "Bạn chỉ muốn một bản của tấm áp phích này thôi, hay tôi làm cho bạn hai bản?",
    options: [
      { key: "A", text: "I'll just take a single, thanks.", vi: "Tôi chỉ lấy một bản thôi, cảm ơn.", trapTag: "✅ Chọn vế 1 bằng từ đồng nghĩa: 'one copy' = 'a single'" },
      { key: "B", text: "The poster turned out really well.", vi: "Tấm áp phích trông thật đẹp.", trapTag: "🚫 Bẫy lặp từ 'poster' và chỉ nhận xét chung chung" },
      { key: "C", text: "Yes, sometime this afternoon.", vi: "Vâng, chiều nay vào lúc nào đó.", trapTag: "🚫 Gạch ngay 1 giây: câu lựa chọn 'or' không trả lời 'Yes'!" }
    ],
    answer: "A",
    tip: "Nghe 'or' → gạch C ('Yes') và B (lặp 'poster'). Chốt ngay A vì 'a single' đồng nghĩa với 'one copy'!"
  },
  {
    id: "p2_51", source: "C1-T1Q29", group: "p2_choice", core: true, tag: "A or B? (Bẫy Sure)", cueKey: "choice",
    firstWords: "Should I submit ... now, or wait...?",
    question: "Should I submit the budget report now, or wait for the updated figures?",
    questionVi: "Tôi nên nộp báo cáo ngân sách ngay bây giờ hay đợi số liệu cập nhật?",
    options: [
      { key: "A", text: "Wait until the figures come in.", vi: "Hãy đợi đến khi số liệu về.", trapTag: "✅ Chuẩn câu lựa chọn A or B: chọn rõ phương án 2 ('đợi số liệu về')" },
      { key: "B", text: "About forty pages, I think.", vi: "Tôi nghĩ khoảng bốn mươi trang.", trapTag: "🚫 Trả lời độ dài/số trang (How many), không chọn 1 trong 2 phương án" },
      { key: "C", text: "Sure, that should be fine.", vi: "Chắc rồi, như thế là ổn.", trapTag: "🚫 Gạch ngay 1 giây: Câu hỏi lựa chọn có 'or' không bao giờ trả lời 'Sure / Yes / No'!" }
    ],
    answer: "A",
    tip: "Đừng bị 'Should I...' đầu câu đánh lừa — nghe kỹ chữ 'or' ở giữa! Gạch C ('Sure') trong 1 giây → chốt A ('Wait until...')."
  },
  {
    id: "p2_52", source: "C1-T10Q30", group: "p2_choice", core: true, tag: "A or B? (Phương án 3 — Bẫy 'plan/plane')", cueKey: "choice",
    firstWords: "Would you like ... plan, or ...?",
    question: "Would you like to keep your current data plan, or upgrade to the larger one?",
    questionVi: "Bạn muốn giữ gói dữ liệu hiện tại hay nâng cấp lên gói lớn hơn?",
    options: [
      { key: "A", text: "My plane gets in around six.", vi: "Máy bay của tôi hạ cánh khoảng sáu giờ.", trapTag: "🚫 BẪY GẦN ÂM KINH ĐIỂN: 'plan' (gói cước/kế hoạch) ↔ 'plane' (máy bay)!" },
      { key: "B", text: "The two-year contract.", vi: "Hợp đồng hai năm.", trapTag: "🚫 Đánh lạc hướng sang ngữ cảnh gói cước, không chọn 1 trong 2 phương án được hỏi" },
      { key: "C", text: "Actually, I'm switching to another company.", vi: "Thực ra, tôi đang chuyển sang công ty khác.", trapTag: "✅ Mẫu kinh điển cho Choice: từ chối cả 2 và nêu phương án thứ 3 với 'Actually, ...'" }
    ],
    answer: "C",
    tip: "Câu 'A or B?' rất hay chọn phương án 3 mở đầu bằng 'Actually, ...'! Loại thẳng A vì bẫy gần âm kinh điển 'plan ↔ plane'."
  },
  {
    id: "p2_53", group: "p2_choice", core: false, tag: "A or B? (Đẩy trách nhiệm)", cueKey: "choice",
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
  {
    id: "p2_54", source: "C1-T3Q9", group: "p2_choice", core: false, tag: "A or B? (Đa nghĩa 'moving')", cueKey: "choice",
    firstWords: "Are you moving ... this Saturday, or waiting until the first...?",
    question: "Are you moving into the new apartment this Saturday, or waiting until the first of next month?",
    questionVi: "Bạn định chuyển vào căn hộ mới vào thứ Bảy này, hay đợi đến mùng một tháng sau?",
    options: [
      { key: "A", text: "I found it through a coworker.", vi: "Tôi tìm được nó nhờ một đồng nghiệp.", trapTag: "🚫 Nhầm từ hỏi: trả lời cách tìm căn hộ (How)" },
      { key: "B", text: "The ceremony was really moving.", vi: "Buổi lễ thực sự rất cảm động.", trapTag: "🚫 Bẫy đa nghĩa kinh điển: 'moving (chuyển nhà) ↔ moving (cảm động)'!" },
      { key: "C", text: "My lease doesn't start until the first.", vi: "Hợp đồng thuê của tôi mãi đến mùng một mới bắt đầu.", trapTag: "✅ Chọn thẳng vế 2 ('the first') kèm lý do hợp đồng thuê" }
    ],
    answer: "C",
    tip: "Câu lựa chọn 'or' → gạch ngay B vì bẫy đa nghĩa 'moving' (chuyển nhà ≠ cảm động). Bắt mốc 'the first' là chốt chắc C!"
  },
  // ==================== NHÓM 4: YES/NO, CÂU HỎI ĐUÔI & PHỦ ĐỊNH (14 LÕI + 7 MỞ RỘNG) ====================
  {
    id: "p2_55", source: "C1-T5Q18", group: "p2_yesno", core: true, tag: "Yes/No (Have you — Not yet)", cueKey: "yesno",
    firstWords: "Have you finished...",
    question: "Have you finished restocking the linen closet on the second floor?",
    questionVi: "Bạn đã bổ sung đồ xong cho tủ đồ vải ở tầng hai chưa?",
    options: [
      { key: "A", text: "I'd rather start on the top floor.", vi: "Tôi muốn bắt đầu từ tầng trên cùng hơn.", trapTag: "🚫 Bẫy lặp từ 'floor' + trả lời kiểu lựa chọn (Which), không báo xong hay chưa" },
      { key: "B", text: "The gift shop closes at nine.", vi: "Cửa hàng quà tặng đóng cửa lúc chín giờ.", trapTag: "🚫 Bẫy gần âm 'closet (tủ đồ) ↔ closes (đóng cửa)' + lạc đề" },
      { key: "C", text: "Not yet — the carts just arrived.", vi: "Vẫn chưa — xe đẩy vừa mới đến.", trapTag: "✅ Chuẩn 100% cho 'Have you finished...?': 'Not yet' + nêu lý do" }
    ],
    answer: "C",
    tip: "Nghe 'Have you finished...?' → cụm 'Not yet' (= Chưa) gần như ăn chắc 100%! Loại A (lặp 'floor') và B (bẫy âm 'closet/closes')."
  },
  {
    id: "p2_56", source: "C1-T10Q12", group: "p2_yesno", core: true, tag: "Yes/No (Could you — Bẫy 'copy/coffee')", cueKey: "yesno",
    firstWords: "Could you copy...",
    question: "Could you copy this key for me while I wait?",
    questionVi: "Bạn có thể đánh bản sao chìa khóa này giúp tôi trong lúc tôi đợi không?",
    options: [
      { key: "A", text: "Thanks, but I don't drink coffee.", vi: "Cảm ơn, nhưng tôi không uống cà phê.", trapTag: "🚫 BẪY GẦN ÂM KINH ĐIỂN ETS: 'copy' (sao chép) ↔ 'coffee' (cà phê)!" },
      { key: "B", text: "The lock's on the back gate.", vi: "Ổ khóa ở cổng sau.", trapTag: "🚫 Bẫy ngữ cảnh 'key ↔ lock' + trả lời vị trí (Where)" },
      { key: "C", text: "Of course, I'll have it done in a minute.", vi: "Tất nhiên rồi, tôi sẽ làm xong trong một phút nữa.", trapTag: "✅ Chuẩn lời nhờ vả 'Could you...': đồng ý ngay ('Of course, I'll...')" }
    ],
    answer: "C",
    tip: "Nghe 'Could you...' → săn ngay 'Sure / Of course, I'll...'. Cảnh giác cao độ cặp gần âm tủ 'copy ↔ coffee' ở A!"
  },
  {
    id: "p2_57", source: "C1-T1Q8", group: "p2_yesno", core: true, tag: "Yes/No (Do you want me to...)", cueKey: "yesno",
    firstWords: "Do you want me to...",
    question: "Do you want me to add you to the weekly project-update emails?",
    questionVi: "Bạn có muốn tôi thêm bạn vào danh sách email cập nhật dự án hằng tuần không?",
    options: [
      { key: "A", text: "The projector's in the other room.", vi: "Máy chiếu ở phòng bên kia.", trapTag: "🚫 Bẫy gần âm kinh điển: 'project (dự án) ↔ projector (máy chiếu)'!" },
      { key: "B", text: "We sent the schedule around yesterday.", vi: "Chúng tôi đã gửi lịch trình vào hôm qua.", trapTag: "🚫 Lệch thì quá khứ ('sent ... yesterday') + lạc đề sang lịch trình" },
      { key: "C", text: "Sure, that would be helpful.", vi: "Chắc chắn rồi, điều đó sẽ rất hữu ích.", trapTag: "✅ Ăn chắc 100%: 'Sure' đồng ý ngay lời đề nghị giúp đỡ" }
    ],
    answer: "C",
    tip: "Nghe 'Do you want me to...' (lời đề nghị giúp) → ưu tiên ngay 'Sure / Yes, please'. Gạch A ngay vì bẫy âm 'project ↔ projector'!"
  },
  {
    id: "p2_58", source: "C1-T1Q27", group: "p2_yesno", core: true, tag: "Yes/No (Can I... — Not yet)", cueKey: "yesno",
    firstWords: "Can I start restocking...",
    question: "Can I start restocking the shelves now?",
    questionVi: "Bây giờ tôi có thể bắt đầu xếp hàng lên kệ chưa?",
    options: [
      { key: "A", text: "The stocks dropped today.", vi: "Cổ phiếu hôm nay đã giảm.", trapTag: "🚫 Bẫy đa nghĩa/gần âm: 'restocking (xếp hàng lên kệ) ↔ stocks (cổ phiếu)'!" },
      { key: "B", text: "Not yet, let's wait for the morning delivery.", vi: "Chưa được, hãy đợi chuyến giao hàng buổi sáng đã.", trapTag: "✅ Chuẩn thay thế cho No: 'Not yet' (Chưa được) + lý do rõ ràng" },
      { key: "C", text: "They sold out really fast.", vi: "Chúng đã bán hết rất nhanh.", trapTag: "🚫 Lạc đề theo ngữ cảnh bán hàng" }
    ],
    answer: "B",
    tip: "Nghe 'Can I...' → săn 'Sure / Not yet'. Gạch A trong 1 giây vì bẫy đa nghĩa 'restocking (xếp hàng) ↔ stocks (cổ phiếu)'!"
  },
  {
    id: "p2_59", source: "C1-T8Q14", group: "p2_yesno", core: false, tag: "Yes/No 550+ (2 đáp án Yes/No — Bẫy gần âm)", cueKey: "yesno",
    firstWords: "Do you like the...",
    question: "Do you like the new lunch menu in the cafeteria?",
    questionVi: "Bạn có thích thực đơn bữa trưa mới trong căng-tin không?",
    options: [
      { key: "A", text: "Yes, the launch went really well.", vi: "Vâng, buổi ra mắt diễn ra rất tốt đẹp.", trapTag: "🚫 Bẫy gần âm kinh điển: 'lunch' (bữa trưa) ↔ 'launch' (buổi ra mắt)" },
      { key: "B", text: "No, I'm not too impressed, honestly.", vi: "Không, thành thật mà nói tôi không ấn tượng lắm.", trapTag: "✅ Chuẩn 100%: Trả lời thẳng 'No' + nêu cảm nhận về thực đơn" },
      { key: "C", text: "The café is just down the hall.", vi: "Quán cà phê ở ngay cuối hành lang.", trapTag: "🚫 Bẫy gần âm/họ từ ('cafeteria' ↔ 'café') + trả lời nơi chốn (Where)" }
    ],
    answer: "B",
    tip: "Đừng thấy 'Yes' ở A mà vội khoanh! Gạch ngay bẫy gần âm 'lunch ↔ launch' (A) và 'cafeteria ↔ café' (C). Chốt B!"
  },
  {
    id: "p2_60", source: "C1-T8Q19", group: "p2_yesno", core: true, tag: "Yes/No (Did you... — Bẫy gần âm)", cueKey: "yesno",
    firstWords: "Did you buy the...",
    question: "Did you buy the annual movie membership?",
    questionVi: "Bạn đã mua thẻ thành viên xem phim hằng năm chưa?",
    options: [
      { key: "A", text: "Yes, right at the start of the year.", vi: "Có, ngay từ đầu năm.", trapTag: "✅ Chuẩn 100%: Trả lời thẳng 'Yes' + mốc thời gian khớp với 'annual'" },
      { key: "B", text: "I've already found my seat.", vi: "Tôi đã tìm thấy chỗ ngồi của mình rồi.", trapTag: "🚫 Bẫy liên tưởng rạp chiếu phim ('movie' ↔ 'seat')" },
      { key: "C", text: "I'm reading the manual now.", vi: "Tôi đang đọc sách hướng dẫn sử dụng.", trapTag: "🚫 Bẫy gần âm siêu kinh điển: 'annual' (hằng năm) ↔ 'manual' (sách hướng dẫn)" }
    ],
    answer: "A",
    tip: "Nghe 'Did you buy...' → chốt ngay A ('Yes, right at the start of the year.'). Nhớ cặp bẫy gần âm cực hay ra: annual ↔ manual (C)."
  },
  {
    id: "p2_61", source: "C1-T6Q21", group: "p2_yesno", core: true, tag: "Yes/No (Would you like — Bẫy gần âm)", cueKey: "yesno",
    firstWords: "Would you like...",
    question: "Would you like your ice cream in a cone?",
    questionVi: "Bạn có muốn đựng kem trong ốc quế không?",
    options: [
      { key: "A", text: "It's a brand-new phone.", vi: "Đó là một chiếc điện thoại mới tinh.", trapTag: "🚫 Bẫy gần âm/vần kinh điển: 'cone (ốc quế)' ↔ 'phone (điện thoại)'!" },
      { key: "B", text: "No, in a cup, please.", vi: "Không, cho tôi vào cốc nhé.", trapTag: "✅ Chuẩn 100%: 'No' + nêu lựa chọn thay thế ('in a cone' ↔ 'in a cup')" },
      { key: "C", text: "They both liked it.", vi: "Cả hai người họ đều thích nó.", trapTag: "🚫 Bẫy lặp từ 'like ↔ liked' + sai đại từ ('you' ↔ 'They')" }
    ],
    answer: "B",
    tip: "Nghe mời 'Would you like...?' → bắt ngay 'No, in a cup, please'. Gạch A (bẫy âm 'cone ↔ phone') và C (lặp 'like ↔ liked')!"
  },
  {
    id: "p2_62", group: "p2_yesno", core: true, tag: "Yes/No (Would you mind...?)", cueKey: "yesno",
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
    id: "p2_63", source: "C1-T6Q29", group: "p2_yesno", core: true, tag: "Phủ định (Didn't... — Bẫy đa nghĩa coach)", cueKey: "yesno",
    firstWords: "Didn't Coach Delaney...",
    question: "Didn't Coach Delaney end practice early yesterday?",
    questionVi: "Hôm qua huấn luyện viên Delaney chẳng phải đã kết thúc buổi tập sớm sao?",
    options: [
      { key: "A", text: "The coach picks us up out front.", vi: "Xe khách đón chúng tôi ở phía trước.", trapTag: "🚫 Bẫy đa nghĩa kinh điển: 'Coach (huấn luyện viên)' ↔ 'coach (xe khách)' + lệch thì hiện tại!" },
      { key: "B", text: "No, she actually kept us going longer than usual.", vi: "Không, thực ra cô ấy còn bắt chúng tôi tập lâu hơn bình thường.", trapTag: "✅ Chuẩn câu hỏi phủ định: KHÔNG kết thúc sớm = 'No' + 'actually' đính chính!" },
      { key: "C", text: "I'm hoping to practice later today.", vi: "Tôi hy vọng sẽ tập luyện vào cuối ngày hôm nay.", trapTag: "🚫 Bẫy lặp từ 'practice' + lệch mốc thời gian ('yesterday' ↔ 'later today')" }
    ],
    answer: "B",
    tip: "Gặp phủ định 'Didn't...' → kiểm tra sự thật: KHÔNG kết thúc sớm → chọn 'No, she actually...'. Gạch A (đa nghĩa 'coach') và C (lặp 'practice')!"
  },
  {
    id: "p2_64", source: "C1-T2Q29", group: "p2_yesno", core: true, tag: "Phủ định (Isn't... — Bẫy 'ferry/fare')", cueKey: "yesno",
    firstWords: "Isn't the last ferry...",
    question: "Isn't the last ferry running tonight?",
    questionVi: "Chẳng phải chuyến phà cuối cùng tối nay vẫn chạy sao?",
    options: [
      { key: "A", text: "Yes, it leaves at nine.", vi: "Có, nó khởi hành lúc chín giờ.", trapTag: "✅ Chuẩn câu phủ định: sự thật CÓ chạy → chọn 'Yes' + báo giờ chạy" },
      { key: "B", text: "The fare went up last week.", vi: "Giá vé mới tăng tuần trước.", trapTag: "🚫 Bẫy gần âm kinh điển: 'ferry (phà) ↔ fare (giá vé)'!" },
      { key: "C", text: "I'm having dinner beforehand.", vi: "Tôi sẽ ăn tối trước đó.", trapTag: "🚫 Lạc đề sang lịch ăn tối cá nhân" }
    ],
    answer: "A",
    tip: "Bỏ 'not' khỏi 'Isn't...' → hỏi phà có chạy không, chọn thẳng A ('Yes, it leaves at nine'). Gạch ngay B vì bẫy 'ferry ↔ fare'!"
  },
  {
    id: "p2_65", source: "C1-T7Q25", group: "p2_yesno", core: false, tag: "Phủ định 550+ (2 đáp án Yes/No — Bẫy gần âm)", cueKey: "yesno",
    firstWords: "Isn't Warren the...",
    question: "Isn't Warren the one who fitted my new glasses?",
    questionVi: "Chẳng phải Warren là người đã chỉnh lắp cặp kính mới cho tôi sao?",
    options: [
      { key: "A", text: "Right over by the window display.", vi: "Ngay bên cạnh tủ trưng bày gần cửa sổ.", trapTag: "🚫 Nhầm sang vị trí (Where)" },
      { key: "B", text: "Yes, he's helping someone right now.", vi: "Đúng rồi, hiện anh ấy đang hỗ trợ một vị khách.", trapTag: "✅ Chuẩn phủ định 'Isn't...': xác nhận 'Yes' + đại từ 'he' khớp với Warren" },
      { key: "C", text: "No, the classes begin at nine.", vi: "Không, các lớp học bắt đầu lúc chín giờ.", trapTag: "🚫 Bẫy gần âm kinh điển: 'glasses' (kính mắt) ↔ 'classes' (lớp học)" }
    ],
    answer: "B",
    tip: "Nghe 'Isn't Warren...' → coi như câu hỏi Yes/No bình thường + khớp đại từ 'he' (chốt B). Cẩn thận bẫy gần âm chết người 'glasses ↔ classes' ở C!"
  },
  {
    id: "p2_66", source: "C1-T2Q25", group: "p2_yesno", core: false, tag: "Phủ định 550+ (Bẫy 'No' + gần âm)", cueKey: "yesno",
    firstWords: "Wasn't the guitar...",
    question: "Wasn't the guitar you tried out last month still for sale?",
    questionVi: "Chẳng phải cây đàn guitar bạn thử tháng trước vẫn còn đang bán sao?",
    options: [
      { key: "A", text: "They're along the far wall.", vi: "Chúng nằm dọc bức tường phía xa.", trapTag: "🚫 Nhầm sang vị trí (Where) + lệch số nhiều ('They're' ≠ 'the guitar')" },
      { key: "B", text: "No, I wasn't too tired that day.", vi: "Không, hôm đó tôi không mệt lắm.", trapTag: "🚫 Bẫy gần âm kinh điển: 'tried (thử) ↔ tired (mệt)'!" },
      { key: "C", text: "Actually, someone bought it on Saturday.", vi: "Thực ra có người đã mua nó vào thứ Bảy rồi.", trapTag: "✅ Chuẩn câu hỏi phủ định: dùng 'Actually...' đính chính sự thật (đã bán rồi)" }
    ],
    answer: "C",
    tip: "Cảnh giác bẫy âm quốc dân 'tried ↔ tired' ở câu B! Câu hỏi phủ định 'Wasn't...' có 'Actually...' đính chính sự thật rất hay đúng."
  },
  {
    id: "p2_67", source: "C1-T5Q26", group: "p2_yesno", core: true, tag: "Phủ định (Haven't you... — Bẫy tư duy Việt)", cueKey: "yesno",
    firstWords: "Haven't you confirmed...",
    question: "Haven't you confirmed the final guest count with the client yet?",
    questionVi: "Bạn vẫn chưa chốt số lượng khách cuối cùng với khách hàng à?",
    options: [
      { key: "A", text: "Around ninety guests, I believe.", vi: "Khoảng chín mươi khách, tôi nghĩ vậy.", trapTag: "🚫 Bẫy lặp từ 'guest' + trả lời số lượng (How many)" },
      { key: "B", text: "Yes, I settled it with them earlier today.", vi: "Rồi, tôi đã chốt với họ sớm hơn hôm nay.", trapTag: "✅ Chuẩn câu hỏi phủ định: ĐÃ LÀM RỒI = 'Yes' ('settled' = 'confirmed')!" },
      { key: "C", text: "Over at the main ballroom.", vi: "Ở phòng tiệc chính.", trapTag: "🚫 Nhầm sang nơi chốn (Where)" }
    ],
    answer: "B",
    tip: "Quy tắc vàng câu hỏi phủ định 'Haven't you...?': ĐÃ LÀM = YES, CHƯA LÀM = NO! Loại A (lặp 'guests') và C (nơi chốn)."
  },
  {
    id: "p2_68", source: "C1-T3Q14", group: "p2_yesno", core: true, tag: "Câu hỏi đuôi (..., isn't it? — Bẫy kép)", cueKey: "yesno",
    firstWords: "The extended warranty's ..., isn't it?",
    question: "The extended warranty's included in this price, isn't it?",
    questionVi: "Bảo hành mở rộng đã được bao gồm trong giá này rồi, đúng không?",
    options: [
      { key: "A", text: "The meeting concluded right on time.", vi: "Cuộc họp đã kết thúc đúng giờ.", trapTag: "🚫 Bẫy gần âm cực hiểm: 'included (bao gồm) ↔ concluded (kết thúc)'!" },
      { key: "B", text: "No, that's actually an extra charge.", vi: "Không, đó thực ra là một khoản phí phát sinh.", trapTag: "✅ Chuẩn 100%: 'No' + giải thích phải trả thêm phí ('extra charge')" },
      { key: "C", text: "They picked up the top prize.", vi: "Họ đã giành giải cao nhất.", trapTag: "🚫 Bẫy gần âm kinh điển: 'price (giá tiền) ↔ prize (giải thưởng)'!" }
    ],
    answer: "B",
    tip: "1 câu gài 2 bẫy gần âm đỉnh cao: 'included ↔ concluded' và 'price ↔ prize'! Gạch A, C là ăn chắc B ('No')!"
  },
  {
    id: "p2_69", source: "C1-T3Q12", group: "p2_yesno", core: true, tag: "Câu hỏi đuôi (..., right? — Bẫy gần âm)", cueKey: "yesno",
    firstWords: "The dinner trays ..., right?",
    question: "The dinner trays will be delivered before the guests sit down, right?",
    questionVi: "Các khay đồ ăn tối sẽ được giao trước khi khách ngồi xuống, đúng không?",
    options: [
      { key: "A", text: "The trains run every twenty minutes.", vi: "Tàu chạy cứ mỗi hai mươi phút.", trapTag: "🚫 Bẫy gần âm kinh điển: 'trays (khay) ↔ trains (tàu hỏa)'!" },
      { key: "B", text: "There are forty guests on the list.", vi: "Có bốn mươi khách trong danh sách.", trapTag: "🚫 Bẫy lặp từ 'guests' + trả lời số lượng (How many)" },
      { key: "C", text: "Yes, the van's arriving at six.", vi: "Vâng, xe van sẽ đến lúc sáu giờ.", trapTag: "✅ Chuẩn câu hỏi đuôi: 'Yes' + xác nhận giờ xe giao hàng đến" }
    ],
    answer: "C",
    tip: "Câu hỏi đuôi '..., right?' → ưu tiên 'Yes/No'. Gạch ngay A (bẫy âm 'trays ↔ trains') và B (lặp 'guests')!"
  },
  {
    id: "p2_70", source: "C1-T1Q9", group: "p2_yesno", core: true, tag: "Câu hỏi đuôi (..., have you? — Bẫy gần âm)", cueKey: "yesno",
    firstWords: "You haven't always ..., have you?",
    question: "You haven't always biked to work, have you?",
    questionVi: "Không phải trước giờ bạn luôn đạp xe đi làm, đúng không?",
    options: [
      { key: "A", text: "The bread baked all morning.", vi: "Bánh mì nướng cả buổi sáng.", trapTag: "🚫 Bẫy gần âm cực hiểm: 'biked (đạp xe) ↔ baked (nướng bánh)'!" },
      { key: "B", text: "I don't like driving downtown.", vi: "Tôi không thích lái xe vào trung tâm thành phố.", trapTag: "🚫 Đánh lạc hướng theo ngữ cảnh đi lại ('driving downtown'), không trả lời đúng ý" },
      { key: "C", text: "No, just since this spring.", vi: "Không, chỉ từ mùa xuân này thôi.", trapTag: "✅ Chuẩn câu hỏi đuôi phủ định: 'No' (không phải luôn đạp xe) + mốc 'từ mùa xuân này'" }
    ],
    answer: "C",
    tip: "Gặp câu hỏi đuôi phủ định → ưu tiên 'Yes/No' khớp sự thật + thông tin làm rõ ('No, just since this spring'). Gạch A ngay vì bẫy gần âm 'biked ↔ baked'!"
  },
  {
    id: "p2_71", source: "C1-T2Q18", group: "p2_yesno", core: false, tag: "Do you know... 550+ (Vạn năng vs Bẫy Yes)", cueKey: "yesno",
    firstWords: "Do you know whether...",
    question: "Do you know whether these cardboard boxes can be recycled here?",
    questionVi: "Bạn có biết những thùng các-tông này có được tái chế ở đây không?",
    options: [
      { key: "A", text: "You'd have to ask the attendant over there.", vi: "Bạn phải hỏi nhân viên ở đằng kia.", trapTag: "✅ Câu Vạn năng đẩy trách nhiệm kinh điển ('You'd have to ask...')" },
      { key: "B", text: "The recycling bins are emptied every morning.", vi: "Các thùng tái chế được dọn mỗi sáng.", trapTag: "🚫 Bẫy lặp gốc từ 'recycled ↔ recycling' + nói lịch dọn rác lạc đề" },
      { key: "C", text: "Yes, I flattened them before I came.", vi: "Vâng, tôi đã gập phẳng chúng trước khi đến.", trapTag: "🚫 Bẫy 'Yes' lạc nghĩa: hỏi có được tái chế ở đây không nhưng lại kể việc đã gập hộp" }
    ],
    answer: "A",
    tip: "Nghe 'Do you know whether/if...' (hỏi thông tin) → câu Vạn năng 'You'd have to ask...' thắng áp đảo! Gạch B vì lặp 'recycling'."
  },
  {
    id: "p2_72", source: "C1-T3Q25", group: "p2_yesno", core: true, tag: "Câu hỏi đuôi (Vạn năng + Đa nghĩa)", cueKey: "yesno",
    firstWords: "This afternoon's session ..., isn't it?",
    question: "This afternoon's session is being recorded for later, isn't it?",
    questionVi: "Buổi họp chiều nay đang được ghi hình để xem lại sau, phải không?",
    options: [
      { key: "A", text: "It should finish around five.", vi: "Nó sẽ kết thúc khoảng năm giờ.", trapTag: "🚫 Trả lời giờ kết thúc (When), không xác nhận có ghi hình hay không" },
      { key: "B", text: "She set a new sales record last month.", vi: "Cô ấy đã lập kỷ lục doanh số mới tháng trước.", trapTag: "🚫 Bẫy đa nghĩa cực gắt: 'recorded (ghi hình) ↔ record (kỷ lục)'!" },
      { key: "C", text: "The audiovisual team would know.", vi: "Nhóm nghe nhìn sẽ biết.", trapTag: "✅ Câu trả lời Vạn năng đẩy trách nhiệm ('... would know')!" }
    ],
    answer: "C",
    tip: "Gạch ngay B vì bẫy đa nghĩa 'recorded (ghi hình) ↔ record (kỷ lục)' và A (nói giờ). Gặp mẫu '... would know' là chốt ngay!"
  },
  {
    id: "p2_73", group: "p2_yesno", core: false, tag: "Yes/No (Could you — Từ chối khéo)", cueKey: "yesno",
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
    id: "p2_74", group: "p2_yesno", core: false, tag: "Yes/No (Have you... — Bẫy sai đại từ)", cueKey: "yesno",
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
    id: "p2_75", group: "p2_yesno", core: false, tag: "Phủ định + Hỏi ngược xác nhận", cueKey: "yesno",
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
  // ==================== NHÓM 5: ĐỀ NGHỊ & NHỜ VẢ (5 LÕI 450+) + TRẦN THUẬT (10 MỞ RỘNG 550+) ====================
  {
    id: "p2_76", source: "C1-T3Q20", group: "p2_stmt", core: true, tag: "Đề nghị (Why don't we — Bẫy Because)", cueKey: "stmt",
    firstWords: "Why don't we share...",
    question: "Why don't we share a taxi to the trade show instead of waiting for the shuttle?",
    questionVi: "Tại sao chúng ta không đi chung taxi đến hội chợ thương mại thay vì chờ xe đưa đón?",
    options: [
      { key: "A", text: "Because it needs a new chair.", vi: "Vì nó cần một chiếc ghế mới.", trapTag: "🚫 BẪY KÉP KINH ĐIỂN: 'Why don't we' là lời gợi ý (KHÔNG trả lời 'Because') + bẫy âm 'share ↔ chair'!" },
      { key: "B", text: "It's just past the main station.", vi: "Nó ngay sau ga chính.", trapTag: "🚫 Nhầm từ hỏi: trả lời địa điểm (Where)" },
      { key: "C", text: "That works for me.", vi: "Điều đó ổn với tôi.", trapTag: "✅ Chuẩn lời gợi ý: đồng ý ngay ('That works for me')!" }
    ],
    answer: "C",
    tip: "NHỚ KỸ: 'Why don't we...' = Lời gợi ý, KHÔNG phải hỏi lý do! Gạch A ('Because' + 'share ↔ chair'), chốt ngay 'That works for me'!"
  },
  {
    id: "p2_77", source: "C1-T8Q21", group: "p2_stmt", core: true, tag: "Đề nghị (Why don't we... — Bẫy Because & Đồng âm)", cueKey: "stmt",
    firstWords: "Why don't we haul...",
    question: "Why don't we haul the kayaks up before the tide comes in?",
    questionVi: "Sao chúng ta không kéo mấy chiếc thuyền kayak lên trước khi thủy triều dâng?",
    options: [
      { key: "A", text: "The hall is being repainted this week.", vi: "Hội trường đang được sơn lại trong tuần này.", trapTag: "🚫 Bẫy đồng âm 100%: 'haul' (kéo lên) ↔ 'hall' (hội trường)" },
      { key: "B", text: "Actually, I've already started on that.", vi: "Thực ra, tôi đã bắt đầu làm việc đó rồi.", trapTag: "✅ Chuẩn 100%: Phản hồi lời gợi ý bằng mẫu câu quen thuộc 'Actually, I've already...'" },
      { key: "C", text: "Because the tide's higher than usual.", vi: "Vì thủy triều cao hơn bình thường.", trapTag: "🚫 Bẫy kinh điển: 'Why don't we' là GỢI Ý (không phải hỏi lý do) → gạch ngay 'Because' + lặp từ 'tide'" }
    ],
    answer: "B",
    tip: "Cực quan trọng: 'Why don't we...' là GỢI Ý, thấy 'Because' (C) là gạch ngay! Loại thêm A (đồng âm haul ↔ hall) → chốt B."
  },
  {
    id: "p2_78", source: "C1-T10Q23", group: "p2_stmt", core: true, tag: "Đề nghị (Why don't we — Đồng ý 'Sure')", cueKey: "stmt",
    firstWords: "Why don't we...",
    question: "Why don't we pack up the leftover produce early today?",
    questionVi: "Sao hôm nay chúng ta không dọn gói nông sản còn lại sớm nhỉ?",
    options: [
      { key: "A", text: "Sure, as long as we've helped the last customer.", vi: "Được thôi, miễn là chúng ta đã phục vụ xong vị khách cuối cùng.", trapTag: "✅ Chuẩn 100%: 'Why don't we...' là lời gợi ý nên đồng ý bằng 'Sure, ...' là ĐÚNG!" },
      { key: "B", text: "About five baskets of apples are left.", vi: "Còn lại khoảng năm giỏ táo.", trapTag: "🚫 Bẫy lặp gốc từ 'leftover ↔ left' + trả lời số lượng (How many)" },
      { key: "C", text: "The tomatoes and lettuce sitting over by the front table.", vi: "Cà chua và rau xà lách để ở bên bàn phía trước.", trapTag: "🚫 Bẫy ngữ cảnh 'produce' (nông sản) ↔ 'tomatoes and lettuce' + trả lời nơi chốn" }
    ],
    answer: "A",
    tip: "CỰC QUAN TRỌNG: 'Why don't we...' là LỜI GỢI Ý (KHÔNG gạch 'Sure' như câu Why thường!). Loại B (lặp 'left') & C → chốt A."
  },
  {
    id: "p2_79", source: "C1-T1Q13", group: "p2_stmt", core: true, tag: "Yêu cầu (Please... — Bẫy gần âm)", cueKey: "stmt",
    firstWords: "Please water the...",
    question: "Please water the plants before you leave for the weekend.",
    questionVi: "Nhớ tưới cây trước khi bạn nghỉ cuối tuần nhé.",
    options: [
      { key: "A", text: "My plans have changed.", vi: "Kế hoạch của tôi đã thay đổi.", trapTag: "🚫 Bẫy gần âm kinh điển: 'plants (cây cối) ↔ plans (kế hoạch)'!" },
      { key: "B", text: "Sure, I'll take care of them.", vi: "Chắc chắn rồi, tôi sẽ lo việc đó.", trapTag: "✅ Chuẩn lời yêu cầu 'Please...': đồng ý ngay ('Sure, I'll take care of them')" },
      { key: "C", text: "It's a brand-new leaf design.", vi: "Đó là một thiết kế hình chiếc lá hoàn toàn mới.", trapTag: "🚫 Bẫy gần âm kép: 'leave (rời đi) ↔ leaf (chiếc lá)' + liên tưởng 'plants'" }
    ],
    answer: "B",
    tip: "Nghe 'Please...' (lời nhờ vả) → săn ngay 'Sure / No problem / I'll take care of...'. Gạch A ('plants/plans') và C ('leave/leaf')!"
  },
  {
    id: "p2_80", source: "C1-T7Q16", group: "p2_stmt", core: true, tag: "Yêu cầu (Please... — Nhận lời)", cueKey: "stmt",
    firstWords: "Please stock the...",
    question: "Please stock the refrigerator with fresh ingredients before the evening service starts.",
    questionVi: "Vui lòng xếp đầy nguyên liệu tươi vào tủ mát trước khi ca phục vụ buổi tối bắt đầu.",
    options: [
      { key: "A", text: "Right behind the prep counter, near the sink.", vi: "Ngay sau quầy sơ chế, gần bồn rửa.", trapTag: "🚫 Nhầm sang vị trí (Where), không phản hồi lời nhờ vả" },
      { key: "B", text: "I'll take care of that as soon as I've finished this order.", vi: "Tôi sẽ lo việc đó ngay sau khi làm xong đơn này.", trapTag: "✅ Chuẩn câu yêu cầu 'Please...': đồng ý làm ('I'll take care of that')" },
      { key: "C", text: "No, the soup came out a little cold.", vi: "Không, món súp hơi bị nguội.", trapTag: "🚫 Bẫy ngữ cảnh nhà bếp (soup/cold) + 'No' lạc đề" }
    ],
    answer: "B",
    tip: "Nghe 'Please + V' (nhờ làm việc) → săn ngay mẫu nhận lời kinh điển 'I'll take care of that...' hoặc 'Sure / Right away'."
  },
  {
    id: "p2_81", group: "p2_stmt", core: false, tag: "Trần thuật 550+ (Sự cố — Giải pháp)", cueKey: "stmt",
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
    id: "p2_82", group: "p2_stmt", core: false, tag: "Trần thuật 550+ (Bẫy gần âm 'file/flight')", cueKey: "stmt",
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
    id: "p2_83", source: "C1-T2Q21", group: "p2_stmt", core: false, tag: "Trần thuật 550+ (Bẫy gốc từ kép)", cueKey: "stmt",
    firstWords: "The Oakmont Gallery moved...",
    question: "The Oakmont Gallery moved their exhibit opening up to Thursday.",
    questionVi: "Phòng trưng bày Oakmont đã dời lịch khai mạc triển lãm lên thứ Năm.",
    options: [
      { key: "A", text: "Okay, I'll let the framers know.", vi: "Được rồi, tôi sẽ báo cho thợ đóng khung biết.", trapTag: "✅ Phản hồi thực tế khi nghe tin đổi lịch triển lãm ('Okay, I'll let... know')" },
      { key: "B", text: "The bottle opener is in the drawer.", vi: "Cái mở nắp chai ở trong ngăn kéo.", trapTag: "🚫 Bẫy cùng gốc/gần âm kinh điển: 'opening (khai mạc) ↔ opener (cái mở nắp)'!" },
      { key: "C", text: "No, the movers haven't arrived yet.", vi: "Không, đội chuyển đồ vẫn chưa tới.", trapTag: "🚫 Bẫy cùng gốc/đa nghĩa: 'moved (dời lịch) ↔ movers (đội chuyển nhà)'!" }
    ],
    answer: "A",
    tip: "Câu trần thuật không cần dịch hết vẫn ăn điểm: gạch B ('opening ↔ opener') và C ('moved ↔ movers') → chốt chắc A!"
  },
  {
    id: "p2_84", source: "C1-T2Q22", group: "p2_stmt", core: false, tag: "Trần thuật 550+ (Sự cố → Giải pháp)", cueKey: "stmt",
    firstWords: "One of the reading lamps...",
    question: "One of the reading lamps at the corner study table keeps flickering.",
    questionVi: "Một chiếc đèn đọc sách ở bàn học góc cứ nhấp nháy mãi.",
    options: [
      { key: "A", text: "I'll grab a replacement bulb from the closet.", vi: "Để tôi lấy bóng đèn thay thế trong tủ ra.", trapTag: "✅ Chuẩn trần thuật báo hỏng: đưa giải pháp ngay ('lamps ↔ replacement bulb')" },
      { key: "B", text: "The quicker way in is past the front desk.", vi: "Đường vào nhanh hơn là đi qua quầy lễ tân.", trapTag: "🚫 Bẫy gần âm: 'flickering (nhấp nháy) ↔ quicker (nhanh hơn)'!" },
      { key: "C", text: "Your library card's just been renewed.", vi: "Thẻ thư viện của bạn vừa được gia hạn.", trapTag: "🚫 Bẫy bối cảnh thư viện (reading/study ↔ library card), lạc đề" }
    ],
    answer: "A",
    tip: "Nghe câu trần thuật báo đồ bị hỏng ('lamps flickering') → chọn ngay câu xử lý sự cố ('replacement bulb'). Gạch B vì gần âm 'flickering ↔ quicker'!"
  },
  {
    id: "p2_85", group: "p2_stmt", core: false, tag: "Trần thuật 550+ (Than phiền — Giải pháp)", cueKey: "stmt",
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
    id: "p2_86", source: "C1-T10Q28", group: "p2_stmt", core: false, tag: "Trần thuật 550+ (Sự cố → Giải pháp)", cueKey: "stmt",
    firstWords: "Ms. Dalton can't...",
    question: "Ms. Dalton can't work the afternoon shift today.",
    questionVi: "Hôm nay bà Dalton không thể làm ca chiều được.",
    options: [
      { key: "A", text: "Just past the reception desk.", vi: "Ngay sau quầy lễ tân.", trapTag: "🚫 Nhầm sang chỉ đường/nơi chốn (Where)" },
      { key: "B", text: "Oh, then I'll cover her patients.", vi: "Ồ, vậy thì tôi sẽ phụ trách bệnh nhân của bà ấy.", trapTag: "✅ Chuẩn Trần thuật báo sự cố: đưa giải pháp làm thay ngay ('Oh, then I'll cover...')" },
      { key: "C", text: "Actually, I parked out front today.", vi: "Thực ra, hôm nay tôi đỗ xe ở phía trước.", trapTag: "🚫 Bẫy lặp từ 'today' + lạc đề sang chỗ đỗ xe" }
    ],
    answer: "B",
    tip: "Câu Trần thuật báo ai đó không làm được ('can't work') → săn ngay câu nhận làm thay/giải pháp ('Oh, then I'll cover...'). Loại C vì lặp 'today'!"
  },
  {
    id: "p2_87", group: "p2_stmt", core: false, tag: "Trần thuật / Đề nghị 550+ (We should...)", cueKey: "stmt",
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
    id: "p2_88", group: "p2_stmt", core: false, tag: "Trần thuật (Đa nghĩa 'panel')", cueKey: "stmt",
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
    id: "p2_89", group: "p2_stmt", core: false, tag: "Trần thuật (Bẫy đa nghĩa 'book')", cueKey: "stmt",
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
    id: "p2_90", group: "p2_stmt", core: false, tag: "Trần thuật (Bẫy gần âm 'work/walk')", cueKey: "stmt",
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
  { key: "wh_how_info", label: "🔧 Săn Cách làm / Giá / Số lượng / Khoảng cách / Cảm nhận / Vật cụ thể", sub: "GẠCH NGAY Yes/No!" },
  { key: "choice",      label: "🔀 Chọn 1 trong 2 / Either / Neither / Up to you", sub: "Câu có OR → GẠCH Yes/No!" },
  { key: "yesno",       label: "✅ Ưu tiên Yes / No / Sure / Từ chối gián tiếp", sub: "Trợ động từ / Phủ định / Đuôi" },
  { key: "stmt",        label: "💬 Đề nghị / Nhờ vả (Why don't we / How about / Please)", sub: "Săn Sure / Good idea / I'll take care of... • GẠCH Because & lặp từ!" }
];

window.PART2_RULES = PART2_RULES;
window.PART2_GROUPS = PART2_GROUPS;
window.PART2_FORMULAS = PART2_FORMULAS;
window.PART2_UNIVERSAL = PART2_UNIVERSAL;
window.PART2_POLYSEMY = PART2_POLYSEMY;
window.PART2_SIMILAR_SOUNDS = PART2_SIMILAR_SOUNDS;
window.PART2_QUESTIONS = PART2_QUESTIONS;
window.PART2_CUE_CHOICES = PART2_CUE_CHOICES;
