// Dữ liệu Luyện nghe & Cẩm nang TOEIC Part 2 (Mục tiêu 450+ — Chuẩn format ETS)
// Gồm: 4 quy tắc sống còn, 5 nhóm công thức, 20 câu trả lời vạn năng & keyword bắt âm, và 62 câu hỏi-đáp A/B/C tinh gọn 100% thuần mẹo 450+ lọc từ 10 đề Study4 & ETS.

const PART2_RULES = [
  {
    badge: "🎯 MẸO #1",
    type: "tip",
    title: "Bắt dính 2 chữ đầu tiên (Từ để hỏi)",
    body: "Đừng cố dịch cả câu! Chỉ cần nghe 2 chữ đầu để bật ra-đa: Where (in/on/at), When (thời gian), Who (tên/phòng ban), Why (Because/To+V), How often (every/once), Let's / Would you like (Yes/Sure/Good idea)."
  },
  {
    badge: "🚫 VŨ KHÍ #2",
    type: "trap",
    title: "Quy tắc Yes / No / OK — Gạch sai 100% trong 1 giây",
    body: "1) Câu Wh- (Who/Where/When/Why/What/Which/How) hoặc Lựa chọn (A or B?) → GẠCH NGAY Yes / No / Sure / Of course / OK (trừ lời rủ 'Why don't we' / 'How about' ĐƯỢC chọn Sure / Good idea). 2) Câu rủ/nhờ (Let's, Would you like, Could you) → ưu tiên Yes / Sure / Good idea / OK. 3) Câu kể bình thường (không có từ hỏi) & câu rủ 'Let's' gặp 'No,' → rất hay là bẫy, ưu tiên gạch nếu ý sau lệch đề!"
  },
  {
    badge: "⚠️ BẪY #3",
    type: "trap",
    title: "Lặp từ & Gần âm = ~83% Bẫy (Trừ câu lựa chọn 'or'!)",
    body: "Đáp án lặp y hệt từ nổi bật trong câu hỏi hoặc phát âm na ná (work/walk, copy/coffee, park/parking, retreat/tree) → mạnh dạn gạch bỏ khi câu không trả lời đúng trọng tâm (không cần biết nghĩa từ!). Lưu ý: Câu lựa chọn 'A or B?' ĐƯỢC PHÉP lặp lại A hoặc B, và câu 'How much' đã nói rõ số tiền thì vẫn chọn!"
  },
  {
    badge: "🖐️ KỸ THUẬT #4",
    type: "info",
    title: "20 Câu Vạn năng chuẩn ETS 2026 (Ưu tiên chọn khi nghe không kịp!)",
    body: "Không nghe kịp cả câu → ưu tiên bắt 1 trong 20 mẫu cứu cánh bên dưới: 'in charge of', 'can help you', 'hasn't been announced yet' (không mở đầu bằng No), 'waiting for...', 'out of the office / over budget / busy', 'I'm about to / leaving', 'I have time', 'A technician...', 'on their Web site / schedule is posted'."
  }
];

const PART2_GROUPS = [
  { id: "p2_wh",     name: "Nhóm 1: Wh- cơ bản (Who, Where, When, Why, What, Which)", short: "1. Wh- cơ bản" },
  { id: "p2_how",    name: "Nhóm 2: Biến thể HOW (How, How often, How many, How long...)", short: "2. Biến thể HOW" },
  { id: "p2_choice", name: "Nhóm 3: Câu hỏi Lựa chọn (A or B?)", short: "3. Lựa chọn A or B" },
  { id: "p2_yesno",  name: "Nhóm 4: Yes/No, Câu hỏi đuôi (..., right?) & Phủ định", short: "4. Yes/No & Phủ định" },
  { id: "p2_stmt",   name: "Nhóm 5: Mời/Rủ (Let's, Would you like), Nhờ vả & Câu kể bình thường", short: "5. Mời, Nhờ & Câu kể" }
];

const PART2_FORMULAS = [
  {
    group: "p2_wh",
    title: "1. Câu hỏi Wh- cơ bản (Who, Where, When, Why, What, Which)",
    rule: "GẠCH NGAY mọi đáp án mở đầu bằng Yes / No / Sure / Of course / OK (100% sai ở Wh-!). (Ngoại lệ: lời gợi ý 'Why don't we...' ở Nhóm 5.)",
    rows: [
      { cue: "WHO (Ai)", direct: "Tên riêng (Ms. Park), chức danh (the manager), phòng ban (HR, accounting), người nói/chỉ chung (I did, nobody)", indirect: "Chỉ nơi chứa thông tin (Check the schedule) / Chưa phân công (It hasn't been assigned yet)", sampleQ: "Who's leading the workshop?", sampleA: "Ms. Chen from Marketing." },
      { cue: "WHERE (Ở đâu)", direct: "Giới từ nơi chốn (in, on, at, next to, by, across from, upstairs), tên phòng/khu vực (lobby, top drawer)", indirect: "Chỉ người đang giữ vật (Ask Mark, he had it last) / Không cần tìm nữa", sampleQ: "Where did you put the invoices?", sampleA: "In the top drawer." },
      { cue: "WHEN (Khi nào)", direct: "Từ chỉ thời gian (at, on, in, by, until, before, after, tomorrow, next week, right after...)", indirect: "Báo điều kiện/đang sửa (They're still replacing the tiles) / Đã hoãn (It's been postponed)", sampleQ: "When will the pool reopen?", sampleA: "They're still replacing the tile around the edge." },
      { cue: "WHY (Tại sao)", direct: "Because..., Since..., Due to..., To + V (để làm gì), For + Danh từ", indirect: "Nêu thẳng sự cố/nguyên nhân (bỏ luôn chữ Because) / Không biết lý do • CẢNH GIÁC: 'Why don't we...' là câu gợi ý (= Hay là mình...) → ưu tiên đồng ý (Sure / Good idea); chỉ chọn 'Because...' nếu nêu lý do từ chối hợp lý!", sampleQ: "Why was the flight delayed?", sampleA: "Because of the heavy fog." },
      { cue: "WHAT (Cái gì)", direct: "Bắt danh từ ngay sau What: What time (giờ), What kind (loại), What color/size (màu/cỡ)", indirect: "What do you think of...? → khen/chê (It's impressive) / What happened? → kể sự cố", sampleQ: "What did you think of the keynote speech?", sampleA: "It was really inspiring." },
      { cue: "WHICH (Cái nào)", direct: "The + Danh từ (The blue one, the ballad), Either / Neither / Both", indirect: "Nhường lựa chọn (Whichever is cheaper) / Đang cân nhắc (I'm still comparing them)", sampleQ: "Which song did you want me to mix first?", sampleA: "The ballad we recorded yesterday." }
    ]
  },
  {
    group: "p2_how",
    title: "2. Các biến thể của HOW (Bắt buộc nghe dính 2 chữ đầu!)",
    rule: "Trọng tâm ETS 2026: How thuần + How often + How many (chiếm 85% nhóm How). Vẫn GẠCH Yes / No / Sure / OK! (Trừ 'How about...' là lời rủ rê → ĐƯỢC chọn Sure / Good idea!)",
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
    rule: "GẠCH NGAY đáp án có Yes / No / Sure / OK! Lưu ý: đáp án đúng ĐƯỢC PHÉP lặp lại 1 trong 2 vế A hoặc B.",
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
    rule: "Câu hỏi đuôi (..., isn't it / right?) vẫn trả lời được cả Yes lẫn No (kiểm tra xem ý sau 'No' có sửa lại cho đúng sự thật không — đừng gạch mù!). Ở câu phủ định (Isn't/Didn't...): BỎ 'NOT' ra khỏi đầu — Đã làm = YES, Chưa làm = NO!",
    rows: [
      { cue: "Yes/No chuẩn (Do/Did/Has/Will/Can)", direct: "Có Yes / No / Sure / Of course / Definitely / Not yet / I'm afraid not", indirect: "Không có Yes/No → nêu bằng chứng ngầm đồng ý hoặc từ chối", sampleQ: "Has tonight's performance been postponed?", sampleA: "No, it's still starting at seven thirty." },
      { cue: "Phủ định (Isn't/Didn't/Haven't...)", direct: "Ngược tiếng Việt! Sự thật ĐÚNG/ĐÃ LÀM → YES; sự thật SAI/CHƯA LÀM → NO", indirect: "Trả lời thẳng sự thật (Actually, I sent it an hour ago)", sampleQ: "Didn't you email the client yet?", sampleA: "No, I'll send it right after lunch." },
      { cue: "Câu hỏi đuôi (..., isn't it?)", direct: "Xác nhận thông tin hoặc nêu cảm nhận / lý do đồng tình", indirect: "Giải thích nguyên nhân (They're trying out a new sound system)", sampleQ: "The music in here is really loud today, isn't it?", sampleA: "They're trying out a new sound system." },
      { cue: "Would you mind + V-ing?", direct: "Bẫy kinh điển! Muốn ĐỒNG Ý làm giúp → nói 'No / Not at all / Of course not' (Không phiền đâu!)", indirect: "Sure, go right ahead", sampleQ: "Would you mind closing the window?", sampleA: "Not at all, it is getting chilly." }
    ]
  },
  {
    group: "p2_stmt",
    title: "5. Mời/Rủ (Let's, Would you like), Nhờ vả & Câu kể bình thường (Cực hay ra ETS 2026!)",
    rule: "Nghe 'Let's...' / 'Would you like...' / 'Could you...' → ưu tiên Yes / Sure / Good idea / OK (riêng 'Would you like' vẫn có thể chọn 'No,' nếu nó đưa lựa chọn thay thế như 'No, in a cup please'). Gặp Câu kể bình thường (không có từ hỏi) → cảnh giác 'No,' (cực hay là bẫy!) + gạch lặp từ + ưu tiên Thanks / Yes, I agree / A technician / I'll check!",
    rows: [
      { cue: "Rủ rê (Let's ... — 6 câu/10 đề!)", direct: "Đồng ý ngay: Yes, that's a good idea / Sure, that will be the easiest / Good idea—we have a lot to get through", indirect: "Từ chối nhẹ kèm lý do (I'm busy / after my meeting)", sampleQ: "Let's take a taxi to the airport.", sampleA: "Sure, that will be the easiest." },
      { cue: "Mời / Đề nghị (Would you like / Why don't we)", direct: "Đồng ý: Yes, I'd like that / Yes, I'd appreciate that / Yes, if you have time / Sure / That works for me", indirect: "Từ chối kèm lý do hoặc chọn món khác (No, in a cup, please / Thanks, but I know how to do it)", sampleQ: "Would you like to attend our next company retreat?", sampleA: "Yes, I'd like that." },
      { cue: "Nhờ vả (Could you / Please)", direct: "Nhận lời ngay: Sure / Of course / I'll take care of that / I have time now", indirect: "Từ chối khéo vì bận (I'm about to start a meeting / out of the office)", sampleQ: "Please water the plants before you leave for the weekend.", sampleA: "Sure, I'll take care of them." },
      { cue: "Câu kể bình thường (không có từ hỏi — 31 câu/10 đề!)", direct: "Cảnh giác 'No,' (cực hay bẫy!) + gạch lặp từ → chốt câu khen/cảm ơn/đồng tình/giải pháp (Thanks for doing that / Yes, I agree / A technician has been notified / We'll check...)", indirect: "Bất ngờ / không biết (I didn't know... / That's the first I've heard)", sampleQ: "I put out more of our informational brochures in the waiting room.", sampleA: "Thanks for doing that." }
    ]
  }
];

const PART2_UNIVERSAL = [
  {
    group: "1. Đẩy sang người phụ trách / Kỹ thuật viên (Ưu tiên chọn khi nghe không kịp!)",
    items: [
      { en: "Natalie's in charge of supplies.", vi: "Natalie phụ trách phần vật tư.", kw: "in charge of", cue: "in chạc-ợp — nghe '[Tên] in charge of...' → ưu tiên chọn!" },
      { en: "Mr. Kim can help you with that.", vi: "Ông Kim có thể hỗ trợ bạn việc đó.", kw: "can help you", cue: "ken héo diu — đẩy sang người/quầy hỗ trợ (rất hay đúng!)" },
      { en: "You'd have to ask the attendant over there.", vi: "Bạn sẽ phải hỏi nhân viên ở đằng kia.", kw: "have to ask", cue: "háp tu át-sk — nghe 'ask + tên/chức danh' → ưu tiên chọn!" },
      { en: "A technician's on the way.", vi: "Kỹ thuật viên đang trên đường tới rồi.", kw: "A technician", cue: "ơ téc-ni-sừn — hoặc 'A technician has been notified' (rất hay đúng!)" }
    ]
  },
  {
    group: "2. Báo bận / Đi vắng / Vượt ngân sách (Tỷ lệ đúng rất cao!)",
    items: [
      { en: "I'll be out of the office all week.", vi: "Tôi sẽ đi vắng khỏi văn phòng cả tuần.", kw: "out of the office", cue: "ao-tợp đi ó-phít — lý do vắng mặt/từ chối cực hay trúng!" },
      { en: "We're already over budget.", vi: "Chúng ta đã vượt quá ngân sách rồi.", kw: "over budget", cue: "âu-vơ bắ-chịt — đặc sản ETS 2026 (lặp nguyên văn 2 đề!)" },
      { en: "I'm just about to start a meeting.", vi: "Tôi vừa sắp bắt đầu một cuộc họp.", kw: "about to / meeting", cue: "ơ-bao tu — hoặc 'I'm leaving / I'm really busy' (rất hay đúng!)" },
      { en: "She'll be on vacation for the next month.", vi: "Cô ấy sẽ đi nghỉ phép trong tháng tới.", kw: "on vacation", cue: "on vây-kây-sừn — hoặc 'short-staffed' (thiếu người)" }
    ]
  },
  {
    group: "3. Chưa công bố / Đang chờ / Hoãn lịch",
    items: [
      { en: "It hasn't been announced yet.", vi: "Việc đó vẫn chưa được công bố.", kw: "hasn't ... yet (không No ở Wh-)", cue: "ha-zừn bin ơ-nao-st dét — rất hay đúng! ⚠️ Gạch nếu mở đầu bằng 'No,' ở câu hỏi Wh-!" },
      { en: "We're waiting for the final cost estimate.", vi: "Chúng tôi đang chờ bảng ước tính chi phí cuối cùng.", kw: "waiting for", cue: "uây-ting fo — 'waiting for + [tên việc/báo cáo]' hay đúng; còn 'No, he's still waiting' (có No ở đầu) hay là bẫy!" },
      { en: "It's been rescheduled for next week.", vi: "Nó đã được dời lịch sang tuần sau rồi.", kw: "rescheduled / postponed", cue: "ri-ské-đuồ / pâu-st-pôn — hoặc 'canceled' (rất hay đúng!)" },
      { en: "Not until the middle of next week.", vi: "Phải đến tận giữa tuần sau mới có.", kw: "Not until / Not before", cue: "nót ân-tiu — chốt mốc thời gian muộn (rất hay đúng ở câu When!)" }
    ]
  },
  {
    group: "4. Kiểm tra lại / Tra Website, Lịch, Inbox",
    items: [
      { en: "Let me look at the schedule first.", vi: "Để tôi xem lại lịch trình trước đã.", kw: "Let me look / check", cue: "lét mi lúc / chéc — ⚠️ Cẩn thận bẫy 'No, I just checked'!" },
      { en: "We'll check to see if there's a cheaper rate.", vi: "Chúng tôi sẽ kiểm tra xem có mức giá rẻ hơn không.", kw: "I'll / We'll check", cue: "uyn chéc — cam kết kiểm tra lại (rất hay đúng!)" },
      { en: "It should say on their Web site.", vi: "Trên trang web của họ chắc có ghi đấy.", kw: "on their Web site", cue: "on đe uép-sai — chỉ nguồn tra cứu (Web site / inbox)" },
      { en: "The schedule is posted in the break room.", vi: "Lịch trình đã được dán trong phòng nghỉ rồi.", kw: "schedule is posted", cue: "ské-đuồ iz pâu-stịt — hoặc 'Here's the schedule / Check your inbox'" }
    ]
  },
  {
    group: "5. Báo giờ rảnh / Tùy điều kiện / Bất ngờ chưa nghe",
    items: [
      { en: "I'll have time after my meeting.", vi: "Tôi sẽ có thời gian rảnh sau cuộc họp.", kw: "I have time / after my meeting", cue: "ai háp tai-m — 'I have time now' / 'Yes, if you have time' (khác 'don't have free time' lạc đề!)" },
      { en: "It depends on our budget.", vi: "Còn tùy thuộc vào ngân sách của chúng ta.", kw: "depends on", cue: "đi-pen-dz on — tùy ngân sách / lịch trình / thời tiết" },
      { en: "I'm not sure, let me check my calendar.", vi: "Tôi không chắc, để tôi xem lại lịch đã.", kw: "I'm not sure", cue: "am nót sua — chưa chắc chắn, cần kiểm tra lại" },
      { en: "That's the first I've heard of it.", vi: "Đây là lần đầu tiên tôi nghe chuyện đó.", kw: "first I've heard / didn't know", cue: "phớt ai-v hớt — chỉ chọn khi nghe câu kể báo tin mới, KHÔNG chọn cho câu mời/nhờ vả!" }
    ]
  }
];

// 62 câu luyện nghe thụ động Part 2 tinh gọn 100% thuần mẹo 450+ (lọc từ 10 đề Study4 Collection 1 & ETS)
const PART2_QUESTIONS = [
  // ==================== NHÓM 1: WH- CƠ BẢN (21 CÂU THUẦN MẸO) ====================
  {
    id: "p2_1", group: "p2_wh", core: true, tag: "Where (Ở đâu)",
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
    id: "p2_2", source: "C1-T5Q8", group: "p2_wh", core: true, tag: "Where (Ở đâu — Lặp từ)",
    firstWords: "Where can I find...",
    question: "Where can I find the floor manager later this afternoon?",
    questionVi: "Chiều nay tôi có thể tìm quản lý tầng ở đâu?",
    options: [
      { key: "A", text: "To mop the floor before we close.", vi: "Để lau sàn trước khi chúng ta đóng cửa.", trapTag: "🚫 Nhầm từ hỏi: 'To + V' trả lời cho Why + lặp từ 'floor'" },
      { key: "B", text: "No, around four o'clock.", vi: "Không, khoảng bốn giờ.", trapTag: "🚫 Gạch ngay 1 giây: Where không trả lời 'No' + nhầm sang giờ (When) + gần âm 'floor ↔ four'" },
      { key: "C", text: "She'll be over by the loading dock.", vi: "Cô ấy sẽ ở bên khu bốc dỡ hàng.", trapTag: "✅ Chuẩn 100%: Giới từ chỉ nơi chốn 'over by the loading dock'" }
    ],
    answer: "C",
    tip: "Nghe 'Where' → gạch ngay B ('No' + giờ) và A ('To + V' = Why, lặp 'floor'). Chốt C ('over by the loading dock')!"
  },
  {
    id: "p2_3", source: "C1-T3Q7", group: "p2_wh", core: true, tag: "Where (Đẩy nguồn hỗ trợ)",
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
    id: "p2_4", source: "C1-T9Q12", group: "p2_wh", core: true, tag: "Where (Ở đâu — Gạch No & lặp từ)",
    firstWords: "Where's the staff...",
    question: "Where's the staff awards ceremony being held this year?",
    questionVi: "Lễ trao giải nhân viên năm nay được tổ chức ở đâu?",
    options: [
      { key: "A", text: "No, she hasn't won an award yet.", vi: "Không, cô ấy chưa giành được giải thưởng nào.", trapTag: "🚫 Gạch ngay 1 giây: Câu hỏi Where không trả lời 'No' + bẫy lặp từ 'awards ↔ award'" },
      { key: "B", text: "Sometime in the second week of March.", vi: "Vào khoảng tuần thứ hai của tháng Ba.", trapTag: "🚫 Nhầm từ hỏi: trả lời thời gian (When)" },
      { key: "C", text: "In the main banquet hall downstairs.", vi: "Ở sảnh tiệc chính dưới lầu.", trapTag: "✅ Chuẩn 100% cho Where: giới từ chỉ nơi chốn 'In the main banquet hall downstairs'" }
    ],
    answer: "C",
    tip: "Nghe 'Where' → gạch ngay A ('No' + lặp 'award') và B (tháng Ba = When). Chốt C có giới từ nơi chốn 'In the main banquet hall downstairs'!"
  },
  {
    id: "p2_5", source: "C1-T5Q28", group: "p2_wh", core: true, tag: "Where (Vạn năng — Đẩy trách nhiệm)",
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
    id: "p2_6", source: "C1-T2Q15", group: "p2_wh", core: true, tag: "When (Bẫy đồng âm 'new/knew')",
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
    id: "p2_7", source: "C1-T3Q24", group: "p2_wh", core: true, tag: "When (Mãi đến... — Gần âm)",
    firstWords: "When do advance tickets...",
    question: "When do advance tickets for the new film go on sale?",
    questionVi: "Khi nào vé đặt trước cho bộ phim mới được mở bán?",
    options: [
      { key: "A", text: "We sailed along the coast last month.", vi: "Chúng tôi đã đi thuyền dọc bờ biển tháng trước.", trapTag: "🚫 Gần âm 'sale ↔ sailed'" },
      { key: "B", text: "Not until this weekend, apparently.", vi: "Dường như mãi đến cuối tuần này.", trapTag: "✅ Mẫu kinh điển cho When: 'Not until + mốc thời gian' ('this weekend')!" },
      { key: "C", text: "Yes, right by the main entrance.", vi: "Vâng, ngay cạnh lối vào chính.", trapTag: "🚫 Gạch ngay 1 giây: When không trả lời 'Yes' + nhầm sang nơi chốn (Where)" }
    ],
    answer: "B",
    tip: "Nghe 'When' → bắt ngay 'Not until + thời gian' ('this weekend'). Loại thẳng A (gần âm 'sale ↔ sailed') và C ('Yes')!"
  },
  {
    id: "p2_8", source: "C1-T5Q21", group: "p2_wh", core: true, tag: "When (As soon as...)",
    firstWords: "When are we heading...",
    question: "When are we heading over to the exhibit hall?",
    questionVi: "Khi nào chúng ta sẽ sang hội trường triển lãm?",
    options: [
      { key: "A", text: "As soon as the morning session ends.", vi: "Ngay khi phiên buổi sáng kết thúc.", trapTag: "✅ Mẫu chuẩn When: cụm chỉ thời điểm 'As soon as...' (ngay khi...)" },
      { key: "B", text: "Yes, everyone's already registered.", vi: "Vâng, mọi người đều đã đăng ký rồi.", trapTag: "🚫 Gạch ngay 1 giây: Câu hỏi When không bao giờ trả lời 'Yes'!" },
      { key: "C", text: "They just painted the back wall.", vi: "Họ vừa sơn lại bức tường phía sau.", trapTag: "🚫 Gần âm 'hall ↔ wall'" }
    ],
    answer: "A",
    tip: "Gặp 'When' → ngoài giờ giấc/ngày tháng, cụm 'As soon as' (ngay khi) cực hay là đáp án đúng! Gạch B ('Yes') và C ('hall/wall')."
  },
  {
    id: "p2_9", source: "C1-T7Q14", group: "p2_wh", core: true, tag: "When (Not for another... — Bẫy Yes)",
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
    id: "p2_10", source: "C1-T1Q22", group: "p2_wh", core: true, tag: "When (Câu Vạn năng — Đẩy nguồn tin)",
    firstWords: "When's the deadline...",
    question: "When's the deadline for renewing our parking permit?",
    questionVi: "Hạn chót gia hạn giấy phép đỗ xe của chúng ta là khi nào?",
    options: [
      { key: "A", text: "The facilities team would know that.", vi: "Đội cơ sở vật chất sẽ biết điều đó.", trapTag: "✅ Câu Vạn năng kiểu đẩy nguồn tin: chỉ người/bộ phận biết câu trả lời!" },
      { key: "B", text: "In the newer parking structure.", vi: "Trong nhà để xe mới hơn.", trapTag: "🚫 Nhầm từ hỏi: trả lời nơi chốn (Where) + lặp 'parking' & gần âm 'renewing ↔ newer'" },
      { key: "C", text: "Yes, I renewed mine last month.", vi: "Vâng, tôi đã gia hạn của tôi tháng trước.", trapTag: "🚫 Gạch ngay 1 giây: Câu hỏi When không trả lời 'Yes' + lặp từ 'renewed'!" }
    ],
    answer: "A",
    tip: "Nghe 'When' → gạch C ('Yes' + lặp 'renewed') và gạch B (địa điểm + lặp 'parking') → chốt ngay câu Vạn năng A ('would know that')!"
  },
  {
    id: "p2_11", source: "C1-T1Q17", group: "p2_wh", core: true, tag: "Who (Ai)",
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
    id: "p2_12", group: "p2_wh", core: true, tag: "Who (Phòng ban)",
    firstWords: "Who should I contact...",
    question: "Who should I contact about repairing the office printer?",
    questionVi: "Tôi nên liên hệ với ai về việc sửa máy in văn phòng?",
    options: [
      { key: "A", text: "Yes, we need more paper.", vi: "Vâng, chúng ta cần thêm giấy.", trapTag: "🚫 Gạch ngay 1 giây: Câu hỏi Who không trả lời Yes!" },
      { key: "B", text: "On the second floor near the stairs.", vi: "Ở tầng hai gần cầu thang.", trapTag: "🚫 Nhầm từ hỏi: trả lời vị trí (Where)" },
      { key: "C", text: "Try calling the IT department.", vi: "Hãy thử gọi cho phòng công nghệ thông tin.", trapTag: "✅ Chuẩn Who: tên phòng ban (the IT department)" }
    ],
    answer: "C",
    tip: "Nghe 'Who' → gạch A ('Yes') và B (nơi chốn/Where), chốt C tên phòng ban ('the IT department')!"
  },
  {
    id: "p2_13", source: "C1-T8Q25", group: "p2_wh", core: true, tag: "Who (Ai — Lặp gốc từ)",
    firstWords: "Who's presenting the...",
    question: "Who's presenting the station's new evening program?",
    questionVi: "Ai sẽ dẫn chương trình buổi tối mới của đài?",
    options: [
      { key: "A", text: "A present for the top listener.", vi: "Một món quà cho thính giả hàng đầu.", trapTag: "🚫 Lặp gốc từ 'presenting ↔ present'" },
      { key: "B", text: "Bernard's been picked for it.", vi: "Bernard đã được chọn đảm nhận việc đó.", trapTag: "✅ Chuẩn 100%: Bắt trúng tên riêng ('Bernard') trả lời cho 'Who'" },
      { key: "C", text: "Every weekday at seven.", vi: "Mỗi ngày trong tuần lúc bảy giờ.", trapTag: "🚫 Nhầm từ hỏi: Trả lời tần suất/giờ (When / How often)" }
    ],
    answer: "B",
    tip: "Nghe 'Who' → bắt ngay tên riêng 'Bernard' (B). Gạch A (lặp gốc từ 'presenting ↔ present') và C (trả lời giờ)."
  },
  {
    id: "p2_14", source: "C1-T9Q29", group: "p2_wh", core: true, tag: "Who (Câu Vạn năng — Gạch Sure)",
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
    id: "p2_15", source: "C1-T2Q23", group: "p2_wh", core: true, tag: "Why (Bẫy Yes/No kép + To + V)",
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
    id: "p2_16", group: "p2_wh", core: true, tag: "Why (Tại sao — To + V)",
    firstWords: "Why are you staying...",
    question: "Why are you staying late at the office tonight?",
    questionVi: "Tại sao tối nay bạn ở lại văn phòng muộn thế?",
    options: [
      { key: "A", text: "Around eight o'clock.", vi: "Khoảng tám giờ.", trapTag: "🚫 Nhầm từ hỏi: trả lời giờ (When / What time)" },
      { key: "B", text: "Yes, I'll see you later.", vi: "Vâng, hẹn gặp bạn sau.", trapTag: "🚫 Gạch ngay: Why không trả lời 'Yes' + bẫy gần âm 'late ↔ later'" },
      { key: "C", text: "To finish the budget report.", vi: "Để hoàn thành báo cáo ngân sách.", trapTag: "✅ Chuẩn Why: 'To + V' (để làm gì)" }
    ],
    answer: "C",
    tip: "Nghe 'Why' → gạch B ('Yes' + gần âm 'late ↔ later') và A (giờ/When), chốt C có mẫu 'To + V'!"
  },
  {
    id: "p2_17", source: "C1-T10Q15", group: "p2_wh", core: true, tag: "Why (Lý do — Bẫy 'computer/commuter')",
    firstWords: "Why can't Mr. Foster...",
    question: "Why can't Mr. Foster lead the computer workshop this afternoon?",
    questionVi: "Tại sao ông Foster không thể chủ trì buổi hội thảo máy tính chiều nay?",
    options: [
      { key: "A", text: "The commuter pass costs less now.", vi: "Vé đi lại hằng ngày giờ rẻ hơn rồi.", trapTag: "🚫 Gần âm 'computer ↔ commuter'" },
      { key: "B", text: "Because he's home with a bad cold.", vi: "Vì ông ấy đang ở nhà bị cảm lạnh nặng.", trapTag: "✅ Trả lời trực tiếp cho Why: 'Because...' + khớp đại từ 'he' (Mr. Foster)" },
      { key: "C", text: "In the reading room on the second floor.", vi: "Trong phòng đọc sách ở tầng hai.", trapTag: "🚫 Nhầm sang nơi chốn (Where) + gần âm 'lead ↔ reading'" }
    ],
    answer: "B",
    tip: "Nghe 'Why' → săn ngay 'Because'. Đừng để dính bẫy âm thanh 'computer ↔ commuter' ở A và nơi chốn ở C!"
  },
  {
    id: "p2_18", source: "C1-T3Q15", group: "p2_wh", core: true, tag: "What (Vạn năng — Lặp từ)",
    firstWords: "What do we need...",
    question: "What do we need to bring to the first painting class?",
    questionVi: "Chúng ta cần mang gì đến buổi học vẽ đầu tiên?",
    options: [
      { key: "A", text: "Isn't there a list on the sign-up page?", vi: "Chẳng phải có một danh sách trên trang đăng ký sao?", trapTag: "✅ Câu Vạn năng hỏi ngược chỉ nguồn tra cứu ('a list on the sign-up page')!" },
      { key: "B", text: "They're painting the hallway tomorrow.", vi: "Họ sẽ sơn hành lang vào ngày mai.", trapTag: "🚫 Lặp từ 'painting'" },
      { key: "C", text: "Yes, she's a wonderful teacher.", vi: "Vâng, cô ấy là một giáo viên tuyệt vời.", trapTag: "🚫 Gạch ngay 1 giây: câu hỏi What không bao giờ trả lời 'Yes'!" }
    ],
    answer: "A",
    tip: "Nghe 'What' → gạch ngay C ('Yes') và B (lặp từ 'painting'). Chốt A kiểu hỏi ngược chỉ chỗ xem danh sách!"
  },
  {
    id: "p2_19", group: "p2_wh", core: true, tag: "What time (Mấy giờ)",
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
    id: "p2_20", source: "C1-T10Q13", group: "p2_wh", core: true, tag: "Which (Cái nào — Gạch Yes 1 giây)",
    firstWords: "Which of these...",
    question: "Which of these bottles did Gordon say would go best with the meal?",
    questionVi: "Gordon nói chai nào trong số những chai này sẽ hợp nhất với bữa ăn?",
    options: [
      { key: "A", text: "The one on the top shelf.", vi: "Chai ở trên kệ cao nhất.", trapTag: "✅ Mẫu chuẩn 100% cho Which: 'The one...' chỉ đích danh 1 chai" },
      { key: "B", text: "Yes, he really enjoyed it.", vi: "Vâng, anh ấy thực sự rất thích nó.", trapTag: "🚫 Gạch ngay 1 giây: Câu hỏi Which không bao giờ trả lời 'Yes'!" },
      { key: "C", text: "Around forty dollars a bottle.", vi: "Khoảng bốn mươi đô la một chai.", trapTag: "🚫 Nhầm sang giá tiền (How much) + lặp từ 'bottle'" }
    ],
    answer: "A",
    tip: "Nghe 'Which' → săn mẫu 'The one'. Gạch ngay B ('Yes') và C (tiền + lặp 'bottle') là ăn chắc A!"
  },
  {
    id: "p2_21", source: "C1-T1Q11", group: "p2_wh", core: true, tag: "Which (Cái nào)",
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
  // ==================== NHÓM 2: BIẾN THỂ HOW (14 CÂU THUẦN MẸO) ====================
  {
    id: "p2_22", source: "C1-T1Q7", group: "p2_how", core: true, tag: "How (Cách thức)",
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
    id: "p2_23", source: "C1-T7Q24", group: "p2_how", core: true, tag: "How (Cách làm — By + V-ing)",
    firstWords: "How are we...",
    question: "How are we going to cut down on all this wasted fabric?",
    questionVi: "Chúng ta sẽ cắt giảm lượng vải bị lãng phí này bằng cách nào?",
    options: [
      { key: "A", text: "By laying the pieces closer together.", vi: "Bằng cách xếp các mảnh vải sát nhau hơn.", trapTag: "✅ Chuẩn sách giáo khoa cho How: 'By + V-ing' (chỉ cách thức)" },
      { key: "B", text: "She usually works in the cutting room.", vi: "Cô ấy thường làm việc trong phòng cắt.", trapTag: "🚫 Lặp gốc từ 'cut ↔ cutting'" },
      { key: "C", text: "No, it wasn't a waste of money.", vi: "Không, đó không phải là sự lãng phí tiền bạc.", trapTag: "🚫 Gạch 1 giây: câu How không đáp 'No' + lặp từ 'wasted/waste'" }
    ],
    answer: "A",
    tip: "Nghe 'How are we going to' → bắt ngay công thức vàng 'By + V-ing' ở A. Gạch C (có 'No' + lặp 'waste') và B (lặp 'cut/cutting')."
  },
  {
    id: "p2_24", group: "p2_how", core: true, tag: "How do I get to... (Đẩy trách nhiệm)",
    firstWords: "How do I get to...",
    question: "How do I get to the cardiology ward?",
    questionVi: "Làm thế nào để tôi đi đến khoa tim mạch?",
    options: [
      { key: "A", text: "To visit my grandfather.", vi: "Để thăm ông tôi.", trapTag: "🚫 Nhầm từ hỏi: 'To + V' trả lời cho Why (tại sao đến)" },
      { key: "B", text: "Yes, the heart tests came back fine.", vi: "Vâng, kết quả xét nghiệm tim đều ổn.", trapTag: "🚫 Gạch ngay: How không trả lời 'Yes'!" },
      { key: "C", text: "The information desk can help with that.", vi: "Quầy thông tin có thể giúp bạn việc đó.", trapTag: "✅ Câu trả lời Vạn năng kiểu đẩy nguồn hỗ trợ!" }
    ],
    answer: "C",
    tip: "Loại B trong 1 giây vì có 'Yes', loại A vì 'To visit' là câu trả lời cho Why → chốt ngay C!"
  },
  {
    id: "p2_25", source: "C1-T2Q10", group: "p2_how", core: true, tag: "How often (Tần suất)",
    firstWords: "How often do the...",
    question: "How often do the tour boats leave the dock?",
    questionVi: "Thuyền du lịch rời bến bao lâu một lần?",
    options: [
      { key: "A", text: "Every half hour or so.", vi: "Cứ khoảng nửa tiếng một chuyến.", trapTag: "✅ Chuẩn How often: cụm từ chỉ tần suất 'Every half hour'" },
      { key: "B", text: "The boat ride was wonderful.", vi: "Chuyến đi thuyền thật tuyệt vời.", trapTag: "🚫 Bẫy lặp từ 'boats ↔ boat' + sai thời điểm (nói chuyện đã qua 'was')" },
      { key: "C", text: "Yes, from the north pier.", vi: "Vâng, xuất phát từ cầu tàu phía bắc.", trapTag: "🚫 Gạch ngay 1 giây: 'How often' không trả lời 'Yes' + nhầm sang nơi chốn (Where)" }
    ],
    answer: "A",
    tip: "Nghe 'How often' → săn ngay 'Every / Once / Twice'. Loại C ('Yes') và B (lặp 'boat') là ăn chắc A!"
  },
  {
    id: "p2_26", source: "C1-T5Q23", group: "p2_how", core: true, tag: "How often (Tần suất — Bẫy How long)",
    firstWords: "How often do...",
    question: "How often do the exercise machines here get a full service?",
    questionVi: "Bao lâu một lần các máy tập ở đây được bảo dưỡng toàn diện?",
    options: [
      { key: "A", text: "For around twenty minutes each.", vi: "Khoảng hai mươi phút mỗi cái.", trapTag: "🚫 BẪY KINH ĐIỂN: 'For + khoảng thời gian' trả lời cho How long, KHÔNG phải How often!" },
      { key: "B", text: "Roughly every three months, I think.", vi: "Khoảng ba tháng một lần, tôi nghĩ vậy.", trapTag: "✅ Chuẩn How often: từ chỉ tần suất 'every three months'" },
      { key: "C", text: "Yes, that one's out of order today.", vi: "Vâng, cái đó hôm nay bị hỏng.", trapTag: "🚫 Gạch ngay 1 giây: How often không trả lời 'Yes'!" }
    ],
    answer: "B",
    tip: "Nghe 'How often' → gạch C ('Yes') và A ('For around twenty minutes' là của How long), chốt B ('every three months')!"
  },
  {
    id: "p2_27", source: "C1-T6Q18", group: "p2_how", core: true, tag: "How long (Bao lâu — Bẫy How often)",
    firstWords: "How long does...",
    question: "How long does the large-load dryer take to finish?",
    questionVi: "Máy sấy cỡ lớn chạy mất bao lâu thì xong?",
    options: [
      { key: "A", text: "There are four large ones.", vi: "Có bốn cái loại lớn.", trapTag: "🚫 Nhầm sang số lượng (How many) + bẫy lặp từ 'large'" },
      { key: "B", text: "Only once in a while.", vi: "Chỉ thỉnh thoảng thôi.", trapTag: "🚫 Bẫy kinh điển: trả lời tần suất (How often), KHÔNG phải khoảng thời gian!" },
      { key: "C", text: "Just under an hour, I think.", vi: "Chỉ dưới một tiếng, tôi nghĩ vậy.", trapTag: "✅ Chuẩn 100% cho How long: khoảng thời gian 'Just under an hour'" }
    ],
    answer: "C",
    tip: "Nghe 'How long' → gạch A (số lượng + lặp 'large') và B (tần suất/How often), chốt C khoảng thời gian ('under an hour')!"
  },
  {
    id: "p2_28", source: "C1-T8Q20", group: "p2_how", core: true, tag: "How long (Bao lâu — Khoảng thời gian)",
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
    id: "p2_29", source: "C1-T2Q8", group: "p2_how", core: true, tag: "How many (Số lượng)",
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
    id: "p2_30", group: "p2_how", core: true, tag: "How much (Giá tiền)",
    firstWords: "How much does it...",
    question: "How much does it cost to park in the garage?",
    questionVi: "Đỗ xe trong nhà để xe tốn bao nhiêu tiền?",
    options: [
      { key: "A", text: "It's free for employees.", vi: "Miễn phí cho nhân viên.", trapTag: "✅ Chuẩn How much: giá cả = miễn phí ('free')" },
      { key: "B", text: "In the central park.", vi: "Trong công viên trung tâm.", trapTag: "🚫 Lặp từ 'park'" },
      { key: "C", text: "For about three hours.", vi: "Khoảng ba tiếng.", trapTag: "🚫 Nhầm từ hỏi: trả lời khoảng thời gian (How long)" }
    ],
    answer: "A",
    tip: "Nghe 'How much' → gạch B (lặp 'park') và C (thời gian/How long), chốt A ('It's free')!"
  },
  {
    id: "p2_31", source: "C1-T6Q26", group: "p2_how", core: true, tag: "How much (Giá tiền)",
    firstWords: "How much would it...",
    question: "How much would it cost to resole these boots?",
    questionVi: "Thay đế đôi bốt này hết bao nhiêu tiền?",
    options: [
      { key: "A", text: "They should be ready by Friday.", vi: "Chúng sẽ sẵn sàng trước thứ Sáu.", trapTag: "🚫 Nhầm từ hỏi: trả lời thời gian (When)" },
      { key: "B", text: "The resoling costs about thirty dollars.", vi: "Tiền thay đế tốn khoảng ba mươi đô la.", trapTag: "✅ Chuẩn 100% cho How much: nêu thẳng số tiền 'about thirty dollars'" },
      { key: "C", text: "Those with the worn heels.", vi: "Đôi có phần gót bị mòn kia.", trapTag: "🚫 Nhầm từ hỏi: chỉ định đôi nào (Which)" }
    ],
    answer: "B",
    tip: "Nghe 'How much' → gạch A (thời gian/When) và C (chỉ định/Which), chốt thẳng B có tiền tệ ('thirty dollars') dù lặp 'costs'!"
  },
  {
    id: "p2_32", group: "p2_how", core: true, tag: "How soon (Bao lâu nữa)",
    firstWords: "How soon can you...",
    question: "How soon can you send over the revised contract?",
    questionVi: "Bao lâu nữa bạn có thể gửi bản hợp đồng đã chỉnh sửa?",
    options: [
      { key: "A", text: "Yes, I reviewed the terms.", vi: "Vâng, tôi đã xem các điều khoản.", trapTag: "🚫 Gạch ngay 1 giây: How soon không trả lời 'Yes'!" },
      { key: "B", text: "It's four pages long.", vi: "Nó dài bốn trang.", trapTag: "🚫 Nói độ dài tài liệu, không nói thời gian hoàn thành" },
      { key: "C", text: "Within the next twenty minutes.", vi: "Trong vòng hai mươi phút nữa.", trapTag: "✅ Chuẩn How soon: 'Within / In + khoảng thời gian tương lai gần'" }
    ],
    answer: "C",
    tip: "Nghe 'How soon' → gạch A ('Yes'), chốt C có mẫu 'Within + phút/giờ' ('Within twenty minutes')!"
  },
  {
    id: "p2_33", group: "p2_how", core: true, tag: "How far (Bao xa)",
    firstWords: "How far is the...",
    question: "How far is the convention center from our hotel?",
    questionVi: "Trung tâm hội nghị cách khách sạn chúng ta bao xa?",
    options: [
      { key: "A", text: "Only about a ten-minute walk.", vi: "Chỉ khoảng mười phút đi bộ thôi.", trapTag: "✅ Chuẩn How far: khoảng cách bằng thời gian đi bộ" },
      { key: "B", text: "We booked three rooms.", vi: "Chúng tôi đã đặt ba phòng.", trapTag: "🚫 Lạc đề sang số phòng khách sạn" },
      { key: "C", text: "No, it's too expensive.", vi: "Không, nó đắt quá.", trapTag: "🚫 Gạch ngay: How far không trả lời 'No'!" }
    ],
    answer: "A",
    tip: "Nghe 'How far' → gạch C ('No'), chốt A có khoảng cách đi bộ ('ten-minute walk')!"
  },
  {
    id: "p2_34", source: "C1-T1Q15", group: "p2_how", core: true, tag: "How do you like... (Cảm nhận)",
    firstWords: "How do you like...",
    question: "How do you like the main course so far?",
    questionVi: "Bạn thấy món chính nãy giờ thế nào?",
    options: [
      { key: "A", text: "Of course, help yourself.", vi: "Tất nhiên rồi, cứ tự nhiên đi.", trapTag: "🚫 Gạch 1 giây: How không trả lời 'Of course' + lặp 'course'" },
      { key: "B", text: "It's absolutely delicious.", vi: "Nó thực sự rất ngon.", trapTag: "✅ Chuẩn hỏi cảm nhận 'How do you like...': câu khen/nhận xét ('delicious')" },
      { key: "C", text: "At the new place downtown.", vi: "Ở chỗ mới trong trung tâm thành phố.", trapTag: "🚫 Nhầm từ hỏi: trả lời địa điểm (Where)" }
    ],
    answer: "B",
    tip: "Nghe 'How do you like' → săn câu khen/chê ('delicious'). Gạch A trong 1 giây vì 'Of course' vừa vi phạm luật Wh- vừa lặp âm 'course'!"
  },
  {
    id: "p2_35", group: "p2_how", core: true, tag: "How about (Gợi ý)",
    firstWords: "How about taking...",
    question: "How about taking the client to the new Italian restaurant?",
    questionVi: "Hay là mình đưa khách hàng đến nhà hàng Ý mới mở nhé?",
    options: [
      { key: "A", text: "That sounds like a great idea.", vi: "Nghe có vẻ là một ý tưởng tuyệt vời đấy.", trapTag: "✅ Chuẩn lời gợi ý 'How about': đồng ý ('That sounds great')" },
      { key: "B", text: "About forty minutes ago.", vi: "Khoảng bốn mươi phút trước.", trapTag: "🚫 Bẫy lặp từ 'about' + trả lời thời gian quá khứ" },
      { key: "C", text: "She's from Italy.", vi: "Cô ấy đến từ Ý.", trapTag: "🚫 Bẫy cùng gốc từ 'Italian ↔ Italy'" }
    ],
    answer: "A",
    tip: "Nghe 'How about' (gợi ý) → gạch B (lặp 'about') và C (gốc từ 'Italian ↔ Italy'), chốt A đồng ý ('Sounds great')!"
  },
  // ==================== NHÓM 3: CÂU HỎI LỰA CHỌN A OR B (8 CÂU THUẦN MẸO) ====================
  {
    id: "p2_36", source: "C1-T6Q10", group: "p2_choice", core: true, tag: "A or B? (Gạch sạch Yes/No)",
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
    id: "p2_37", group: "p2_choice", core: true, tag: "A or B? (It's up to you)",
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
    id: "p2_38", group: "p2_choice", core: true, tag: "A or B? (Either)",
    firstWords: "Would you prefer ... Tuesday or Wednesday?",
    question: "Would you prefer to meet on Tuesday or Wednesday?",
    questionVi: "Bạn thích họp vào thứ Ba hay thứ Tư hơn?",
    options: [
      { key: "A", text: "Yes, I prefer morning meetings.", vi: "Vâng, tôi thích họp buổi sáng.", trapTag: "🚫 Gạch ngay: A or B không trả lời 'Yes' + lặp 'prefer'" },
      { key: "B", text: "At the main branch.", vi: "Tại chi nhánh chính.", trapTag: "🚫 Nhầm sang địa điểm (Where)" },
      { key: "C", text: "Either day works for me.", vi: "Ngày nào cũng tiện cho tôi cả.", trapTag: "✅ Mẫu kinh điển cho A or B: 'Either one / Either day works for me'" }
    ],
    answer: "C",
    tip: "Nghe câu 'or' → gạch A ('Yes' + lặp 'prefer') và B (địa điểm/Where), chốt C có cụm Vạn năng 'Either ...'!"
  },
  {
    id: "p2_39", group: "p2_choice", core: true, tag: "A or B? (Neither)",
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
    id: "p2_40", group: "p2_choice", core: true, tag: "A or B? (Both)",
    firstWords: "Should I order ... coffee or tea?",
    question: "Should I order more coffee or tea for the break room?",
    questionVi: "Tôi nên đặt thêm cà phê hay trà cho phòng nghỉ?",
    options: [
      { key: "A", text: "Both—we're running low on everything.", vi: "Cả hai đi — chúng ta đang sắp hết sạch mọi thứ.", trapTag: "✅ Chuẩn A or B: chọn cả hai ('Both')" },
      { key: "B", text: "Please make ten copies.", vi: "Vui lòng photo mười bản.", trapTag: "🚫 Bẫy gần âm kinh điển: 'coffee ↔ copies'" },
      { key: "C", text: "The elevator is out of order.", vi: "Thang máy bị hỏng rồi.", trapTag: "🚫 Lặp từ 'order'" }
    ],
    answer: "A",
    tip: "Nghe câu 'or' → gạch B (gần âm 'coffee ↔ copies') và C (lặp 'order'), chốt A ('Both')!"
  },
  {
    id: "p2_41", source: "C1-T8Q24", group: "p2_choice", core: true, tag: "A or B? (Bẫy Yes + Gần âm)",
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
    id: "p2_42", source: "C1-T1Q29", group: "p2_choice", core: true, tag: "A or B? (Bẫy Sure)",
    firstWords: "Should I submit ... now, or wait...?",
    question: "Should I submit the budget report now, or wait for the updated figures?",
    questionVi: "Tôi nên nộp báo cáo ngân sách ngay bây giờ hay đợi số liệu cập nhật?",
    options: [
      { key: "A", text: "Wait until the figures come in.", vi: "Hãy đợi đến khi số liệu về.", trapTag: "✅ Chuẩn câu lựa chọn A or B: chọn rõ phương án 2 ('đợi số liệu về')" },
      { key: "B", text: "About forty pages, I think.", vi: "Tôi nghĩ khoảng bốn mươi trang.", trapTag: "🚫 Trả lời độ dài/số trang (How many), không chọn 1 trong 2 phương án" },
      { key: "C", text: "Sure, that should be fine.", vi: "Chắc rồi, như thế là ổn.", trapTag: "🚫 Gạch ngay 1 giây: Câu hỏi lựa chọn có 'or' không bao giờ trả lời 'Sure / Yes / No'!" }
    ],
    answer: "A",
    tip: "Đừng bị 'Should I' đầu câu đánh lừa — nghe kỹ chữ 'or' ở giữa! Gạch C ('Sure') trong 1 giây → chốt A ('Wait until')."
  },
  {
    id: "p2_43", source: "C1-T10Q30", group: "p2_choice", core: true, tag: "A or B? (Phương án 3 — Bẫy 'plan/plane')",
    firstWords: "Would you like ... plan, or ...?",
    question: "Would you like to keep your current data plan, or upgrade to the larger one?",
    questionVi: "Bạn muốn giữ gói dữ liệu hiện tại hay nâng cấp lên gói lớn hơn?",
    options: [
      { key: "A", text: "My plane gets in around six.", vi: "Máy bay của tôi hạ cánh khoảng sáu giờ.", trapTag: "🚫 Gần âm 'plan ↔ plane'" },
      { key: "B", text: "The two-year contract.", vi: "Hợp đồng hai năm.", trapTag: "🚫 Đánh lạc hướng sang ngữ cảnh gói cước, không chọn 1 trong 2 phương án được hỏi" },
      { key: "C", text: "Actually, I'm switching to another company.", vi: "Thực ra, tôi đang chuyển sang công ty khác.", trapTag: "✅ Mẫu kinh điển cho Choice: từ chối cả 2 và nêu phương án thứ 3 với 'Actually, ...'" }
    ],
    answer: "C",
    tip: "Câu 'A or B?' rất hay chọn phương án 3 mở đầu bằng 'Actually'! Loại thẳng A vì bẫy gần âm kinh điển 'plan ↔ plane'."
  },
  // ==================== NHÓM 4: YES/NO, CÂU HỎI ĐUÔI & PHỦ ĐỊNH (14 CÂU THUẦN MẸO) ====================
  {
    id: "p2_44", source: "C1-T5Q18", group: "p2_yesno", core: true, tag: "Yes/No (Have you — Not yet)",
    firstWords: "Have you finished...",
    question: "Have you finished restocking the linen closet on the second floor?",
    questionVi: "Bạn đã bổ sung đồ xong cho tủ đồ vải ở tầng hai chưa?",
    options: [
      { key: "A", text: "I'd rather start on the top floor.", vi: "Tôi muốn bắt đầu từ tầng trên cùng hơn.", trapTag: "🚫 Bẫy lặp từ 'floor' + trả lời kiểu lựa chọn (Which), không báo xong hay chưa" },
      { key: "B", text: "The gift shop closes at nine.", vi: "Cửa hàng quà tặng đóng cửa lúc chín giờ.", trapTag: "🚫 Gần âm 'closet ↔ closes'" },
      { key: "C", text: "Not yet — the carts just arrived.", vi: "Vẫn chưa — xe đẩy vừa mới đến.", trapTag: "✅ Chuẩn 100% cho 'Have you finished...?': 'Not yet' + nêu lý do" }
    ],
    answer: "C",
    tip: "Nghe 'Have you finished?' → cụm 'Not yet' (= Chưa) gần như ăn chắc 100%! Loại A (lặp 'floor') và B (bẫy âm 'closet/closes')."
  },
  {
    id: "p2_45", source: "C1-T10Q12", group: "p2_yesno", core: true, tag: "Yes/No (Could you — Bẫy 'copy/coffee')",
    firstWords: "Could you copy...",
    question: "Could you copy this key for me while I wait?",
    questionVi: "Bạn có thể đánh bản sao chìa khóa này giúp tôi trong lúc tôi đợi không?",
    options: [
      { key: "A", text: "Thanks, but I don't drink coffee.", vi: "Cảm ơn, nhưng tôi không uống cà phê.", trapTag: "🚫 Gần âm 'copy ↔ coffee'" },
      { key: "B", text: "The lock's on the back gate.", vi: "Ổ khóa ở cổng sau.", trapTag: "🚫 Bẫy ngữ cảnh 'key ↔ lock' + trả lời vị trí (Where)" },
      { key: "C", text: "Of course, I'll have it done in a minute.", vi: "Tất nhiên rồi, tôi sẽ làm xong trong một phút nữa.", trapTag: "✅ Chuẩn lời nhờ vả 'Could you...': đồng ý ngay ('Of course, I'll...')" }
    ],
    answer: "C",
    tip: "Nghe 'Could you' → săn ngay 'Sure / Of course, I'll'. Cảnh giác cao độ cặp gần âm tủ 'copy ↔ coffee' ở A!"
  },
  {
    id: "p2_46", source: "C1-T1Q8", group: "p2_yesno", core: true, tag: "Yes/No (Do you want me to...)",
    firstWords: "Do you want me to...",
    question: "Do you want me to add you to the weekly project-update emails?",
    questionVi: "Bạn có muốn tôi thêm bạn vào danh sách email cập nhật dự án hằng tuần không?",
    options: [
      { key: "A", text: "The projector's in the other room.", vi: "Máy chiếu ở phòng bên kia.", trapTag: "🚫 Gần âm 'project ↔ projector'" },
      { key: "B", text: "We sent the schedule around yesterday.", vi: "Chúng tôi đã gửi lịch trình vào hôm qua.", trapTag: "🚫 Sai thời điểm (nói chuyện hôm qua 'yesterday') + lạc đề sang lịch trình" },
      { key: "C", text: "Sure, that would be helpful.", vi: "Chắc chắn rồi, điều đó sẽ rất hữu ích.", trapTag: "✅ Ăn chắc 100%: 'Sure' đồng ý ngay lời đề nghị giúp đỡ" }
    ],
    answer: "C",
    tip: "Nghe 'Do you want me to' (lời đề nghị giúp) → ưu tiên ngay 'Sure / Yes, please'. Gạch A ngay vì bẫy âm 'project ↔ projector'!"
  },
  {
    id: "p2_47", source: "C1-T1Q27", group: "p2_yesno", core: true, tag: "Yes/No (Can I... — Not yet)",
    firstWords: "Can I start restocking...",
    question: "Can I start restocking the shelves now?",
    questionVi: "Bây giờ tôi có thể bắt đầu xếp hàng lên kệ chưa?",
    options: [
      { key: "A", text: "The stocks dropped today.", vi: "Cổ phiếu hôm nay đã giảm.", trapTag: "🚫 Lặp gốc từ 'restocking ↔ stocks'" },
      { key: "B", text: "Not yet, let's wait for the morning delivery.", vi: "Chưa được, hãy đợi chuyến giao hàng buổi sáng đã.", trapTag: "✅ Chuẩn thay thế cho No: 'Not yet' (Chưa được) + lý do rõ ràng" },
      { key: "C", text: "They sold out really fast.", vi: "Chúng đã bán hết rất nhanh.", trapTag: "🚫 Lạc đề theo ngữ cảnh bán hàng" }
    ],
    answer: "B",
    tip: "Nghe 'Can I' → săn 'Sure / Not yet'. Gạch A trong 1 giây vì lặp gốc từ 'restocking ↔ stocks'!"
  },
  {
    id: "p2_48", source: "C1-T8Q19", group: "p2_yesno", core: true, tag: "Yes/No (Did you... — Bẫy gần âm)",
    firstWords: "Did you buy the...",
    question: "Did you buy the annual movie membership?",
    questionVi: "Bạn đã mua thẻ thành viên xem phim hằng năm chưa?",
    options: [
      { key: "A", text: "Yes, right at the start of the year.", vi: "Có, ngay từ đầu năm.", trapTag: "✅ Chuẩn 100%: Trả lời thẳng 'Yes' + mốc thời gian khớp với 'annual'" },
      { key: "B", text: "I've already found my seat.", vi: "Tôi đã tìm thấy chỗ ngồi của mình rồi.", trapTag: "🚫 Bẫy liên tưởng rạp chiếu phim ('movie' ↔ 'seat')" },
      { key: "C", text: "I'm reading the manual now.", vi: "Tôi đang đọc sách hướng dẫn sử dụng.", trapTag: "🚫 Gần âm 'annual ↔ manual'" }
    ],
    answer: "A",
    tip: "Nghe 'Did you buy' → chốt ngay A ('Yes, right at the start of the year.'). Nhớ cặp bẫy gần âm cực hay ra: annual ↔ manual (C)."
  },
  {
    id: "p2_49", source: "C1-T6Q21", group: "p2_yesno", core: true, tag: "Yes/No (Would you like — Bẫy gần âm)",
    firstWords: "Would you like...",
    question: "Would you like your ice cream in a cone?",
    questionVi: "Bạn có muốn đựng kem trong ốc quế không?",
    options: [
      { key: "A", text: "It's a brand-new phone.", vi: "Đó là một chiếc điện thoại mới tinh.", trapTag: "🚫 Gần âm 'cone ↔ phone'" },
      { key: "B", text: "No, in a cup, please.", vi: "Không, cho tôi vào cốc nhé.", trapTag: "✅ Chuẩn 100%: 'No' + nêu lựa chọn thay thế ('in a cone' ↔ 'in a cup')" },
      { key: "C", text: "They both liked it.", vi: "Cả hai người họ đều thích nó.", trapTag: "🚫 Bẫy lặp từ 'like ↔ liked' + sai người được hỏi (hỏi 'bạn' lại nói 'họ')" }
    ],
    answer: "B",
    tip: "Nghe mời 'Would you like?' → bắt ngay 'No, in a cup, please'. Gạch A (bẫy âm 'cone ↔ phone') và C (lặp 'like ↔ liked')!"
  },
  {
    id: "p2_50", group: "p2_yesno", core: true, tag: "Yes/No (Would you mind...?)",
    firstWords: "Would you mind...",
    question: "Would you mind turning down the air conditioner?",
    questionVi: "Bạn có phiền giảm điều hòa xuống một chút không?",
    options: [
      { key: "A", text: "Turn left at the corner.", vi: "Rẽ trái ở góc đường.", trapTag: "🚫 Lặp từ 'turn'" },
      { key: "B", text: "In good condition.", vi: "Trong tình trạng tốt.", trapTag: "🚫 Bẫy gần âm/cùng gốc 'conditioner ↔ condition'" },
      { key: "C", text: "Not at all, I'll adjust it now.", vi: "Không phiền chút nào, tôi chỉnh ngay đây.", trapTag: "✅ Chuẩn 'Would you mind': đồng ý giúp = 'Not at all / No'!" }
    ],
    answer: "C",
    tip: "Gặp 'Would you mind + V-ing?' → 'Not at all / Of course not' nghĩa là ĐỒNG Ý giúp ngay! Loại A, B vì lặp từ."
  },
  {
    id: "p2_51", source: "C1-T6Q29", group: "p2_yesno", core: true, tag: "Phủ định (Didn't... — Lặp từ)",
    firstWords: "Didn't Coach Delaney...",
    question: "Didn't Coach Delaney end practice early yesterday?",
    questionVi: "Hôm qua huấn luyện viên Delaney chẳng phải đã kết thúc buổi tập sớm sao?",
    options: [
      { key: "A", text: "The coach picks us up out front.", vi: "Xe khách đón chúng tôi ở phía trước.", trapTag: "🚫 Lặp từ 'coach'" },
      { key: "B", text: "No, she actually kept us going longer than usual.", vi: "Không, thực ra cô ấy còn bắt chúng tôi tập lâu hơn bình thường.", trapTag: "✅ Chuẩn câu hỏi phủ định: KHÔNG kết thúc sớm = 'No' + 'actually' đính chính!" },
      { key: "C", text: "I'm hoping to practice later today.", vi: "Tôi hy vọng sẽ tập luyện vào cuối ngày hôm nay.", trapTag: "🚫 Bẫy lặp từ 'practice' + lệch mốc thời gian ('yesterday' ↔ 'later today')" }
    ],
    answer: "B",
    tip: "Gặp phủ định 'Didn't' → kiểm tra sự thật: KHÔNG kết thúc sớm → chọn 'No, she actually'. Gạch A (lặp 'coach') và C (lặp 'practice')!"
  },
  {
    id: "p2_52", source: "C1-T2Q29", group: "p2_yesno", core: true, tag: "Phủ định (Isn't... — Bẫy 'ferry/fare')",
    firstWords: "Isn't the last ferry...",
    question: "Isn't the last ferry running tonight?",
    questionVi: "Chẳng phải chuyến phà cuối cùng tối nay vẫn chạy sao?",
    options: [
      { key: "A", text: "Yes, it leaves at nine.", vi: "Có, nó khởi hành lúc chín giờ.", trapTag: "✅ Chuẩn câu phủ định: sự thật CÓ chạy → chọn 'Yes' + báo giờ chạy" },
      { key: "B", text: "The fare went up last week.", vi: "Giá vé mới tăng tuần trước.", trapTag: "🚫 Gần âm 'ferry ↔ fare'" },
      { key: "C", text: "I'm having dinner beforehand.", vi: "Tôi sẽ ăn tối trước đó.", trapTag: "🚫 Lạc đề sang lịch ăn tối cá nhân" }
    ],
    answer: "A",
    tip: "Bỏ 'not' khỏi 'Isn't' → hỏi phà có chạy không, chọn thẳng A ('Yes, it leaves at nine'). Gạch ngay B vì bẫy 'ferry ↔ fare'!"
  },
  {
    id: "p2_53", source: "C1-T5Q26", group: "p2_yesno", core: true, tag: "Phủ định (Haven't you... — Bẫy tư duy Việt)",
    firstWords: "Haven't you confirmed...",
    question: "Haven't you confirmed the final guest count with the client yet?",
    questionVi: "Bạn vẫn chưa chốt số lượng khách cuối cùng với khách hàng à?",
    options: [
      { key: "A", text: "Around ninety guests, I believe.", vi: "Khoảng chín mươi khách, tôi nghĩ vậy.", trapTag: "🚫 Bẫy lặp từ 'guest' + trả lời số lượng (How many)" },
      { key: "B", text: "Yes, I settled it with them earlier today.", vi: "Rồi, tôi đã chốt với họ sớm hơn hôm nay.", trapTag: "✅ Chuẩn câu hỏi phủ định: ĐÃ LÀM RỒI = 'Yes' ('settled' = 'confirmed')!" },
      { key: "C", text: "Over at the main ballroom.", vi: "Ở phòng tiệc chính.", trapTag: "🚫 Nhầm sang nơi chốn (Where)" }
    ],
    answer: "B",
    tip: "Quy tắc vàng câu hỏi phủ định 'Haven't you?': ĐÃ LÀM = YES, CHƯA LÀM = NO! Loại A (lặp 'guests') và C (nơi chốn)."
  },
  {
    id: "p2_54", source: "C1-T3Q14", group: "p2_yesno", core: true, tag: "Câu hỏi đuôi (..., isn't it? — Bẫy kép)",
    firstWords: "The extended warranty's ..., isn't it?",
    question: "The extended warranty's included in this price, isn't it?",
    questionVi: "Bảo hành mở rộng đã được bao gồm trong giá này rồi, đúng không?",
    options: [
      { key: "A", text: "The meeting concluded right on time.", vi: "Cuộc họp đã kết thúc đúng giờ.", trapTag: "🚫 Gần âm 'included ↔ concluded'" },
      { key: "B", text: "No, that's actually an extra charge.", vi: "Không, đó thực ra là một khoản phí phát sinh.", trapTag: "✅ Chuẩn 100%: 'No' + giải thích phải trả thêm phí ('extra charge')" },
      { key: "C", text: "They picked up the top prize.", vi: "Họ đã giành giải cao nhất.", trapTag: "🚫 Gần âm 'price ↔ prize'" }
    ],
    answer: "B",
    tip: "1 câu gài 2 bẫy gần âm đỉnh cao: 'included ↔ concluded' và 'price ↔ prize'! Gạch A, C là ăn chắc B ('No')!"
  },
  {
    id: "p2_55", source: "C1-T3Q12", group: "p2_yesno", core: true, tag: "Câu hỏi đuôi (..., right? — Bẫy gần âm)",
    firstWords: "The dinner trays ..., right?",
    question: "The dinner trays will be delivered before the guests sit down, right?",
    questionVi: "Các khay đồ ăn tối sẽ được giao trước khi khách ngồi xuống, đúng không?",
    options: [
      { key: "A", text: "The trains run every twenty minutes.", vi: "Tàu chạy cứ mỗi hai mươi phút.", trapTag: "🚫 Gần âm 'trays ↔ trains'" },
      { key: "B", text: "There are forty guests on the list.", vi: "Có bốn mươi khách trong danh sách.", trapTag: "🚫 Bẫy lặp từ 'guests' + trả lời số lượng (How many)" },
      { key: "C", text: "Yes, the van's arriving at six.", vi: "Vâng, xe van sẽ đến lúc sáu giờ.", trapTag: "✅ Chuẩn câu hỏi đuôi: 'Yes' + xác nhận giờ xe giao hàng đến" }
    ],
    answer: "C",
    tip: "Câu hỏi đuôi 'right?' → ưu tiên 'Yes/No'. Gạch ngay A (bẫy âm 'trays ↔ trains') và B (lặp 'guests')!"
  },
  {
    id: "p2_56", source: "C1-T1Q9", group: "p2_yesno", core: true, tag: "Câu hỏi đuôi (..., have you? — Bẫy gần âm)",
    firstWords: "You haven't always ..., have you?",
    question: "You haven't always biked to work, have you?",
    questionVi: "Không phải trước giờ bạn luôn đạp xe đi làm, đúng không?",
    options: [
      { key: "A", text: "The bread baked all morning.", vi: "Bánh mì nướng cả buổi sáng.", trapTag: "🚫 Gần âm 'biked ↔ baked'" },
      { key: "B", text: "I don't like driving downtown.", vi: "Tôi không thích lái xe vào trung tâm thành phố.", trapTag: "🚫 Đánh lạc hướng theo ngữ cảnh đi lại ('driving downtown'), không trả lời đúng ý" },
      { key: "C", text: "No, just since this spring.", vi: "Không, chỉ từ mùa xuân này thôi.", trapTag: "✅ Chuẩn câu hỏi đuôi phủ định: 'No' (không phải luôn đạp xe) + mốc 'từ mùa xuân này'" }
    ],
    answer: "C",
    tip: "Gặp câu hỏi đuôi phủ định → ưu tiên 'Yes/No' khớp sự thật + thông tin làm rõ ('No, just since this spring'). Gạch A ngay vì bẫy gần âm 'biked ↔ baked'!"
  },
  {
    id: "p2_57", source: "C1-T3Q25", group: "p2_yesno", core: true, tag: "Câu hỏi đuôi (Vạn năng — Lặp gốc từ)",
    firstWords: "This afternoon's session ..., isn't it?",
    question: "This afternoon's session is being recorded for later, isn't it?",
    questionVi: "Buổi họp chiều nay đang được ghi hình để xem lại sau, phải không?",
    options: [
      { key: "A", text: "It should finish around five.", vi: "Nó sẽ kết thúc khoảng năm giờ.", trapTag: "🚫 Trả lời giờ kết thúc (When), không xác nhận có ghi hình hay không" },
      { key: "B", text: "She set a new sales record last month.", vi: "Cô ấy đã lập kỷ lục doanh số mới tháng trước.", trapTag: "🚫 Lặp gốc từ 'recorded ↔ record'" },
      { key: "C", text: "The audiovisual team would know.", vi: "Nhóm nghe nhìn sẽ biết.", trapTag: "✅ Câu trả lời Vạn năng đẩy trách nhiệm ('... would know')!" }
    ],
    answer: "C",
    tip: "Gạch ngay B vì lặp gốc từ 'recorded ↔ record' và A (nói giờ). Gặp mẫu 'would know' là chốt ngay!"
  },
  // ==================== NHÓM 5: MỜI/RỦ (LET'S, WOULD YOU LIKE), NHỜ VẢ & TRẦN THUẬT DỄ (ETS 2026) ====================
  {
    id: "p2_58", source: "ETS26-T1Q12", group: "p2_stmt", core: true, tag: "Rủ rê (Let's — Ăn 1 giây)",
    firstWords: "Let's go on...",
    question: "Let's go on the company retreat.",
    questionVi: "Chúng ta hãy đi chuyến dã ngoại công ty đi.",
    options: [
      { key: "A", text: "Oh, did he?", vi: "Ồ, anh ấy đã làm vậy sao?", trapTag: "🚫 Sai người (rủ 'chúng ta' lại hỏi 'anh ấy') + lạc đề" },
      { key: "B", text: "Yes, that's a good idea.", vi: "Vâng, đó là một ý kiến hay.", trapTag: "✅ Chuẩn 100% mẫu 'Let's': đồng ý ngay ('Yes, that's a good idea')" },
      { key: "C", text: "He tried to solve that problem.", vi: "Anh ấy đã cố giải quyết vấn đề đó.", trapTag: "🚫 Sai người ('anh ấy') + lạc đề" }
    ],
    answer: "B",
    tip: "Nghe 'Let's' (6 câu/10 đề ETS 2026!) → ưu tiên ngay 'Yes / Good idea / Sure / OK'! Gạch A và C vì nói sang 'anh ấy' (he)."
  },
  {
    id: "p2_59", source: "ETS26-T2Q13", group: "p2_stmt", core: true, tag: "Rủ rê (Let's — Bẫy No & Lặp từ)",
    firstWords: "Let's begin our...",
    question: "Let's begin our meeting about the Taylor project.",
    questionVi: "Hãy bắt đầu cuộc họp về dự án Taylor.",
    options: [
      { key: "A", text: "Good idea—we have a lot to get through.", vi: "Ý kiến hay đấy — chúng ta có nhiều việc phải giải quyết.", trapTag: "✅ Chuẩn 100% mẫu 'Let's': đồng ý ngay ('Good idea')" },
      { key: "B", text: "Some project proposals.", vi: "Một vài bản đề xuất dự án.", trapTag: "🚫 Bẫy lặp từ 'project'" },
      { key: "C", text: "No, in room 725.", vi: "Không, ở phòng 725.", trapTag: "🚫 Siêu bẫy ETS 2026: 'No,' lạc đề + trả lời vị trí (Where)" }
    ],
    answer: "A",
    tip: "Nghe 'Let's' → gạch ngay B (lặp 'project') và C (siêu bẫy 'No,' + nơi chốn), chốt A ('Good idea')!"
  },
  {
    id: "p2_60", source: "ETS26-T3Q21", group: "p2_stmt", core: true, tag: "Rủ rê (Let's — Đồng ý 'Sure')",
    firstWords: "Let's take a...",
    question: "Let's take a taxi to the airport.",
    questionVi: "Hãy bắt taxi ra sân bay đi.",
    options: [
      { key: "A", text: "My seats are in section 21.", vi: "Ghế của tôi ở khu 21.", trapTag: "🚫 Bẫy ngữ cảnh sân bay (airport ↔ seats)" },
      { key: "B", text: "Sure, that will be the easiest.", vi: "Chắc chắn rồi, đó sẽ là cách dễ nhất.", trapTag: "✅ Chuẩn 100% mẫu 'Let's': đồng ý ngay ('Sure')" },
      { key: "C", text: "The cafe is a few blocks away.", vi: "Quán cà phê cách đây vài dãy nhà.", trapTag: "🚫 Trả lời khoảng cách (How far)" }
    ],
    answer: "B",
    tip: "Nghe 'Let's' → gạch A (lạc đề) và C (khoảng cách/How far), chốt ngay B mở đầu bằng 'Sure'!"
  },
  {
    id: "p2_61", source: "ETS26-T4Q9", group: "p2_stmt", core: true, tag: "Mời (Would you like — Bẫy gần âm)",
    firstWords: "Would you like to...",
    question: "Would you like to attend our next company retreat?",
    questionVi: "Bạn có muốn tham dự chuyến dã ngoại công ty sắp tới không?",
    options: [
      { key: "A", text: "I'm parked next to that tree.", vi: "Tôi đỗ xe ngay cạnh cái cây đó.", trapTag: "🚫 Bẫy gần âm 'retreat ↔ tree' + lặp 'next'" },
      { key: "B", text: "Yes, I'd like that.", vi: "Vâng, tôi rất thích điều đó.", trapTag: "✅ Chuẩn 100% lời mời 'Would you like': 'Yes, I'd like that'" },
      { key: "C", text: "Just some grilled vegetables.", vi: "Chỉ một ít rau củ nướng thôi.", trapTag: "🚫 Lạc đề sang đồ ăn" }
    ],
    answer: "B",
    tip: "Nghe 'Would you like' → gạch A (gần âm 'retreat ↔ tree' + lặp 'next'), chốt ngay B ('Yes, I'd like that')!"
  },
  {
    id: "p2_62", source: "ETS26-T6Q12", group: "p2_stmt", core: true, tag: "Mời giúp (Would you like — 'have time')",
    firstWords: "Would you like me to...",
    question: "Would you like me to process your travel voucher?",
    questionVi: "Bạn có muốn tôi xử lý phiếu chi phí đi lại giúp bạn không?",
    options: [
      { key: "A", text: "I didn't know that.", vi: "Tôi không biết điều đó.", trapTag: "🚫 Lạc đề (không phản hồi lời đề nghị giúp)" },
      { key: "B", text: "A much larger convention center.", vi: "Một trung tâm hội nghị lớn hơn nhiều.", trapTag: "🚫 Lạc đề sang địa điểm" },
      { key: "C", text: "Yes, if you have time.", vi: "Vâng, nếu bạn có thời gian.", trapTag: "✅ Chuẩn 100%: 'Yes' + Keyword Vạn năng 'have time'" }
    ],
    answer: "C",
    tip: "Nghe 'Would you like me to' → chốt ngay C có cả 'Yes' lẫn Keyword Vạn năng ETS 2026 'have time'!"
  },
  {
    id: "p2_63", source: "C1-T1Q13", group: "p2_stmt", core: true, tag: "Nhờ vả (Please — Bẫy gần âm)",
    firstWords: "Please water the...",
    question: "Please water the plants before you leave for the weekend.",
    questionVi: "Nhớ tưới cây trước khi bạn nghỉ cuối tuần nhé.",
    options: [
      { key: "A", text: "My plans have changed.", vi: "Kế hoạch của tôi đã thay đổi.", trapTag: "🚫 Gần âm 'plants ↔ plans'" },
      { key: "B", text: "Sure, I'll take care of them.", vi: "Chắc chắn rồi, tôi sẽ lo việc đó.", trapTag: "✅ Chuẩn lời yêu cầu 'Please': đồng ý ngay ('Sure')" },
      { key: "C", text: "It's a brand-new leaf design.", vi: "Đó là một thiết kế hình chiếc lá hoàn toàn mới.", trapTag: "🚫 Gần âm 'leave ↔ leaf'" }
    ],
    answer: "B",
    tip: "Nghe 'Please' (nhờ vả) → gạch ngay A ('plants ↔ plans') và C ('leave ↔ leaf'), chốt B ('Sure')!"
  },
  {
    id: "p2_64", source: "ETS26-T8Q15", group: "p2_stmt", core: true, tag: "Trần thuật dễ (Bẫy 'No,' + Lặp từ)",
    firstWords: "I put out more...",
    question: "I put out more of our informational brochures in the waiting room.",
    questionVi: "Tôi đã bày thêm tờ rơi giới thiệu của công ty ở phòng chờ.",
    options: [
      { key: "A", text: "Thanks for doing that.", vi: "Cảm ơn bạn đã làm việc đó.", trapTag: "✅ Chuẩn Trần thuật dễ: cảm ơn đồng nghiệp ('Thanks for doing that')" },
      { key: "B", text: "No, he's still waiting.", vi: "Không, anh ấy vẫn đang chờ.", trapTag: "🚫 Bẫy kép ETS 2026: 'No,' ở câu Trần thuật + lặp từ 'waiting'" },
      { key: "C", text: "About eight pages, I think.", vi: "Khoảng tám trang thì phải.", trapTag: "🚫 Trả lời số lượng (How many)" }
    ],
    answer: "A",
    tip: "Câu Trần thuật không có từ hỏi → gạch ngay B (siêu bẫy 'No,' + lặp 'waiting') và C (số lượng), chốt A ('Thanks for doing that')!"
  },
  {
    id: "p2_65", source: "ETS26-T1Q17", group: "p2_stmt", core: true, tag: "Trần thuật dễ (Bẫy 'No,' + Lặp 'pick')",
    firstWords: "I picked up some...",
    question: "I picked up some flowers for Tunji's retirement party.",
    questionVi: "Tôi vừa mua ít hoa cho tiệc nghỉ hưu của Tunji.",
    options: [
      { key: "A", text: "No, pick any day.", vi: "Không, chọn ngày nào cũng được.", trapTag: "🚫 Bẫy kép ETS 2026: 'No,' ở câu Trần thuật + lặp từ 'picked ↔ pick'" },
      { key: "B", text: "That was thoughtful.", vi: "Bạn thật chu đáo.", trapTag: "✅ Chuẩn Trần thuật dễ: phản hồi khen ngợi/cảm kích" },
      { key: "C", text: "A delivery driver.", vi: "Một tài xế giao hàng.", trapTag: "🚫 Trả lời người (Who)" }
    ],
    answer: "B",
    tip: "Câu Trần thuật → gạch ngay A (siêu bẫy 'No,' + lặp 'pick') và C (chỉ người/Who), chốt B!"
  },
  {
    id: "p2_66", source: "ETS26-T10Q18", group: "p2_stmt", core: true, tag: "Trần thuật dễ (Keyword 'A technician')",
    firstWords: "The projector needs...",
    question: "The projector needs to be repaired before our presentation.",
    questionVi: "Máy chiếu cần được sửa trước buổi thuyết trình của chúng ta.",
    options: [
      { key: "A", text: "A technician has been notified.", vi: "Kỹ thuật viên đã được thông báo rồi.", trapTag: "✅ Chuẩn 100%: Keyword Vạn năng ETS 2026 'A technician'" },
      { key: "B", text: "The quarterly sales figures.", vi: "Số liệu doanh thu hàng quý.", trapTag: "🚫 Lạc đề hoàn toàn" },
      { key: "C", text: "These pens have our logo on them.", vi: "Mấy chiếc bút này có in logo của chúng ta.", trapTag: "🚫 Lạc đề sang đồ vật khác" }
    ],
    answer: "A",
    tip: "Trần thuật báo máy hỏng → bắt ngay Keyword Vạn năng ETS 2026 'A technician has been notified' ở A!"
  },
  {
    id: "p2_67", source: "ETS26-T9Q28", group: "p2_yesno", core: true, tag: "Phủ định (Can't we — Keyword 'over budget')",
    firstWords: "Can't we extend...",
    question: "Can't we extend the advertising campaign?",
    questionVi: "Chúng ta không thể kéo dài chiến dịch quảng cáo sao?",
    options: [
      { key: "A", text: "We're already over budget.", vi: "Chúng ta đã vượt quá ngân sách rồi.", trapTag: "✅ Đặc sản ETS 2026 (lặp 2 đề!): Keyword Vạn năng 'over budget'" },
      { key: "B", text: "Yes, it's a new printer.", vi: "Vâng, đó là một chiếc máy in mới.", trapTag: "🚫 Bẫy 'Yes' lạc đề hoàn toàn" },
      { key: "C", text: "A retirement bonus.", vi: "Tiền thưởng nghỉ hưu.", trapTag: "🚫 Lạc đề hoàn toàn" }
    ],
    answer: "A",
    tip: "Nghe 'Can't we' → bắt ngay Keyword Vạn năng ETS 2026 'We're already over budget' ở A, gạch B ('Yes' lạc đề)!"
  },
  {
    id: "p2_68", source: "ETS26-T1Q9", group: "p2_yesno", core: true, tag: "Câu hỏi đuôi (..., right? — Lặp 'park')",
    firstWords: "There's a nice park..., right?",
    question: "There's a nice park nearby, right?",
    questionVi: "Có một công viên đẹp ở gần đây, đúng không?",
    options: [
      { key: "A", text: "Did you order paper for the copier?", vi: "Bạn đã đặt giấy cho máy photocopy chưa?", trapTag: "🚫 Hỏi ngược nhưng lạc đề (hỏi công viên lại hỏi giấy photo)" },
      { key: "B", text: "Yes, it's next to Greendale Lake.", vi: "Đúng vậy, nó nằm ngay cạnh hồ Greendale.", trapTag: "✅ Chuẩn 100% câu hỏi đuôi 'right?': 'Yes' + xác nhận vị trí" },
      { key: "C", text: "They're in the parking garage.", vi: "Họ đang ở trong nhà để xe.", trapTag: "🚫 Bẫy lặp gốc từ 'park ↔ parking'" }
    ],
    answer: "B",
    tip: "Câu hỏi đuôi 'right?' → gạch C (lặp 'park ↔ parking') và A (hỏi ngược lạc đề), chốt B ('Yes')!"
  }
];

window.PART2_RULES = PART2_RULES;
window.PART2_GROUPS = PART2_GROUPS;
window.PART2_FORMULAS = PART2_FORMULAS;
window.PART2_UNIVERSAL = PART2_UNIVERSAL;
window.PART2_QUESTIONS = PART2_QUESTIONS;
