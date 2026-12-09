const groupTheories = {
  g_triage: {
    group: "⚡ 5 Phép thử cốt lõi & Chiến thuật 3 giây (Đọc kỹ bảng này trước khi làm bài!)",
    rule: "Quy tắc vàng 450+ — 5 Phép thử nhận diện nhanh (Giải 85% Part 5 không cần dịch)",
    theory:
      "🔑 Chốt nhanh: Luôn nhìn 4 ĐÁP ÁN trước! Cùng gốc từ khác đuôi (Word Family) hoặc chia Động từ → KHÔNG dịch câu, dùng đúng 5 Phép thử nhận diện dưới đây là ra trong 5–10 giây!\n" +
      "● Phép thử 1 — Phân biệt DANH TỪ vs TRẠNG TỪ (chống sai liên tục):\n" +
      "  • CHE chỗ trống lại: bỏ đi thấy câu bị CỤT → [ Danh từ ] (VD: submit their [ requests ] through) | bỏ đi câu ĐÃ ĐỦ S+V+O → [ Trạng từ -ly ] (VD: submit their checkout requests [ directly ] through).\n" +
      "  • Soi đuôi -s ngay trước chỗ trống: ĐÃ có V chính + trước chỗ trống là N số nhiều đuôi -s (requests, inquiries, reports — trừ 3 phòng ban: sales, operations, human resources) → Cụm N đã đóng sổ → gạch Danh từ, chốt [ Trạng từ -ly ]!\n" +
      "● Phép thử 2 — Giải 80% câu ĐỘNG TỪ (Luật sắt: 1 mệnh đề = 1 V chia thì):\n" +
      "  • CHƯA có V chính → bắt buộc chọn [ Động từ CHIA THÌ ] (V-s, V-ed, will V, has V3), gạch ngay 'to V' & 'V-ing' đứng trơ 1 mình.\n" +
      "  • ĐÃ có V chính rồi (không có từ nối and / because / which...) → GẠCH SẠCH mọi V chia thì! Rồi soi sau chỗ trống: CÓ Tân ngữ (không có 'of') → ưu tiên [ to + V-bare ] (chỉ mục đích — VD: will contact each supplier [ to confirm ] the shipments) hoặc [ V-ing ] | KHÔNG có Tân ngữ (Giới từ / Dấu câu) → [ V3/ed ].\n" +
      "● Phép thử 3 — Phân biệt TÍNH TỪ vs TRẠNG TỪ (nhìn ngay từ ĐỨNG SAU chỗ trống):\n" +
      "  • Sau chỗ trống là Danh từ → [ Tính từ ] (VD: an [ annual ] budget) | Sau là Tính từ / V-ed / V chính → [ Trạng từ -ly ] (VD: [ surprisingly ] affordable / was [ largely ] financed).\n" +
      "● Phép thử 4 — Sau 'to be' chọn [ V-ing ] hay [ V3/ed ]:\n" +
      "  • Sau CÓ Tân ngữ (Cụm N) → [ V-ing ] (VD: is [ reviewing ] the report) | Sau là Giới từ / Trạng từ / Dấu câu → [ V3/ed ] (VD: is [ reviewed ] by HR).\n" +
      "● Phép thử 5 — Liên từ vs Giới từ & Bẫy dấu phẩy:\n" +
      "  • Sau có S + V → [ Liên từ ] (because / although / while) | Chỉ có Cụm N / V-ing → [ Giới từ ] (due to / despite / during).\n" +
      "  • Thấy 'S+V, [ ___ ] S+V' (nối bằng 1 dấu phẩy) → GẠCH NGAY however / therefore / meanwhile / otherwise → chọn [ but / so / although / because ].\n" +
      "● 5 Công thức ăn điểm 3 giây (gặp là khoanh ngay):\n" +
      "  1. Đầu câu [ ___ ], S + V → [ Trạng từ -ly ] — VD: Recently, sales rose sharply.\n" +
      "  2. Please / Đầu câu [ ___ ] + Tân ngữ (không có S) → [ V-bare ] — VD: Please submit the signed form.\n" +
      "  3. the [ ___ ] of → [ Danh từ gốc ] — VD: the completion of the project.\n" +
      "  4. Danh từ + [ whose ] + Danh từ không mạo từ — VD: staff whose badges have expired.\n" +
      "  5. 4 đáp án từ vựng KHÁC NGHĨA hẳn → quá 15 giây không biết nghĩa → lụi nhanh & chuyển câu!"
  },
  g0: {
    group: "Nhóm 0: Mẹo kẹp ranh giới Cụm danh từ (Dùng chung Nhóm 1 & Nhóm 3)",
    rule: "Quy tắc 0 — Mẹo kẹp ranh giới Cụm danh từ",
    theory:
      "🔑 Chốt nhanh: [Mở đầu bên trái] + (Adv / Adj / N phụ) + [Từ cuối = Danh từ chính] + [Chốt chặn bên phải].\n" +
      "● 6 Nhóm MỞ ĐẦU bên trái (học trước nhóm cốt lõi 450+):\n" +
      "  1. Mạo từ: a, an, the — VD: the annual budget.\n" +
      "  2. Sở hữu: my, your, his, her, its, our, their & sở hữu cách 's — VD: the company's headquarters.\n" +
      "  3. Từ chỉ định: this, that, these, those — VD: these quarterly reports.\n" +
      "  4. Lượng từ & Số đếm: many, some, any, several, each, every, no, all, most, another, other, two, three — VD: several qualified applicants.\n" +
      "  5. Giới từ cốt lõi: for, in, on, at, of, with, to, by, from, during — VD: upon arrival / during the meeting.\n" +
      "  6. 'there + be' hoặc Ngoại động từ hay ra (require, provide, offer, receive, complete, announce, develop, submit) — VD: there is a slight delay / require managerial approval.\n" +
      "● 5 Nhóm CHỐT CHẶN bên phải:\n" +
      "  1. Giới từ (for, to, in, of, on, at, with, by, from) — VD: the [approval] [of] the board.\n" +
      "  2. Dấu câu (. , ; : ! ?) — VD: We need a reliable [supplier].\n" +
      "  3. Liên từ (and, or, but, so, because, although, while, if, before, after, that) — VD: high [quality] [and] low cost.\n" +
      "  4. Đại từ quan hệ (who, whom, which, that, whose, where, when) — VD: the [branch] [where] she works.\n" +
      "  5. Động từ chính, Trợ động từ & Modal (is, are, was, were, will, can, must, should, has, have, had; hoặc V chia thì) — VD: our new [policy] [will] take effect.\n" +
      "● Ví dụ kẹp thực chiến:\n" +
      "  • [The company's] annual financial [report] [will be] distributed → N chính = 'report'.\n" +
      "  • We need [several] experienced [technicians] [for] the project → N chính = 'technicians'.\n" +
      "⚠️ Bẫy kẹp quá tay (hay lộn Danh từ vs Trạng từ):\n" +
      "  • Đừng chỉ thấy mở đầu bên trái + chốt chặn bên phải là chọn Danh từ! Hãy CHE chỗ trống đi: nếu câu đã ĐỦ S + V + O → chọn [ Trạng từ -ly ] — VD: submit their checkout requests [ directly ] through the app (bỏ đi câu vẫn đủ).\n" +
      "  • Mẹo soi đuôi -s: Danh từ phụ (N+N) hiếm khi số nhiều (trừ 3 phòng ban: sales, operations, human resources). Thấy ĐÃ CÓ V chính + N đuôi -s ngay trước chỗ trống → Cụm N đã kết thúc → gạch Danh từ, chốt [ Trạng từ -ly ]!"
  },
  g1_1: {
    group: "Nhóm 1: Tính từ (Adjectives) & So sánh",
    rule: "Quy tắc 1.1 — Đứng trước Danh từ là Tính từ (Gồm bẫy -ed vs -ing, -ly & -al)",
    theory:
      "🔑 Chốt nhanh: [Mở đầu Cụm N] + (Trạng từ) + [ Tính từ ] + Danh từ. Có cả Tính từ gốc & Phân từ → LUÔN chọn Tính từ gốc!\n" +
      "● Đuôi Tính từ chuẩn 450+:\n" +
      "  • -ive (productive, innovative, competitive) | -al (seasonal, financial, confidential)\n" +
      "  • -able / -ible (profitable, reliable, eligible) | -ous (spacious, various, numerous)\n" +
      "  • -ic (specific, automatic) | -ful / -less (successful, wireless, seamless)\n" +
      "  • -ant / -ent (significant, efficient) | -ary / -ory (temporary, mandatory)\n" +
      "● Ưu tiên Tính từ gốc: Thấy cả Tính từ gốc (-ive, -al, -able, -ful, -ous) và Phân từ (-ed, -ing) → chọn Tính từ gốc.\n" +
      "  • VD: chọn attractive / innovative / competitive (loại attracting / innovated / competing).\n" +
      "⚠️ Bẫy #1 — Phân từ -ed vs -ing trước Danh từ (KHÔNG máy móc 'vật = V-ed'):\n" +
      "  • Chọn [ V-ed ] (Bị tác động / Đã hoàn tất / Cảm xúc người): giấy tờ, sản phẩm, quy định hoặc Người.\n" +
      "    VD: attached file, updated schedule, limited time, required documents, installed machines, restricted access, satisfied customers, experienced staff.\n" +
      "  • Chọn [ V-ing ] (Tự diễn ra / Xu hướng / Gây tính chất): sự kiện, số liệu/xu hướng, công ty, công việc.\n" +
      "    VD: upcoming event, rising costs, growing demand, leading company, existing clients, challenging task.\n" +
      "⚠️ Bẫy #2 — Tính từ đuôi -ly (đứng trước N là TÍNH TỪ, KHÔNG phải Trạng từ):\n" +
      "  • timely (in a timely manner), costly (costly repairs), friendly (friendly staff), likely (a likely outcome), daily / weekly / monthly / quarterly (a monthly report).\n" +
      "⚠️ Bẫy #3 — Danh từ đuôi -al (nhìn tưởng Tính từ): approval, proposal, renewal, arrival, removal — VD: written approval / automatic renewal (xem Quy tắc 3.1).\n" +
      "● Mẹo loại trừ 450: Tính từ không bao giờ chia số nhiều thêm -s / -es (trừ đuôi tính từ -ous như famous, various và đuôi -less như wireless, seamless)."
  },
  g1_2: {
    group: "Nhóm 1: Tính từ (Adjectives) & So sánh",
    rule: "Quy tắc 1.2 — Sau Động từ nối (Linking Verbs) là Tính từ",
    theory:
      "🔑 Chốt nhanh: Linking Verb + (Trạng từ) + [ Tính từ ] (nếu sau chỗ trống chưa có sẵn Adj / V3-ed / V-ing).\n" +
      "● 8 Động từ nối LÕI 450+ (ra 90% đề thi):\n" +
      "  • be (am/is/are/was/were/been) — VD: The training has been successful.\n" +
      "  • become (trở nên) — VD: Mobile banking has become remarkably popular.\n" +
      "  • remain / stay (vẫn duy trì) — VD: Prices remain competitive / Units stayed operational.\n" +
      "  • seem / appear (có vẻ / dường như) — VD: Customers seemed pleased / The outlook appears favorable.\n" +
      "  • prove (chứng tỏ là) — VD: The guide has proven extremely valuable.\n" +
      "  • 3 Giác quan cơ bản — look (trông: looks spacious), feel (cảm thấy: feel confident), sound (nghe có vẻ: sounds reasonable).\n" +
      "  • Biết thêm 550+: grow (grew strong), turn (turned profitable), get (gets crowded), smell (smells fresh), taste (tastes delicious).\n" +
      "⚠️ Bẫy phân biệt 'like' vs 'likely':\n" +
      "  • 'like' KHÔNG đi với Tính từ! look / seem / sound + [ Tính từ ] ≠ look like / seem like / sound like + [ Danh từ ] — VD: looks solid ≠ looks like a solid plan / sounds like a fair offer.\n" +
      "  • 'likely' là Tính từ: be likely to + [ V-bare ] — VD: Ridership is likely to increase.\n" +
      "● 2 Vai trò của to be:\n" +
      "  • be + [ Tính từ ] + Giới từ / Dấu câu — VD: has been successful in reducing complaints.\n" +
      "  • be + [ Trạng từ ] + V3-ed / V-ing / Adj — VD: is widely considered / is currently reviewing."
  },
  g1_3: {
    group: "Nhóm 1: Tính từ (Adjectives) & So sánh",
    rule: "Quy tắc 1.3 — Cấu trúc make / keep / find / consider + O + Adj & Các dạng So sánh",
    theory:
      "🔑 Chốt nhanh: make / keep / find / consider / leave + O + [ Tính từ ] (và bị động: be made / be kept / be found / be considered / be left + [ Tính từ ]).\n" +
      "● Chủ động & Bị động nhóm 5 từ cốt lõi:\n" +
      "  • Chủ động — VD: make it easier / keep employees informed / find the manual helpful / consider the plan feasible / leave the door unlocked.\n" +
      "  • Bị động (áp dụng cho CẢ 5 TỪ) — VD: be made accessible / be kept strictly confidential / be found defective / be considered essential / be left unattended.\n" +
      "● 3 Dạng So sánh ăn điểm nhanh:\n" +
      "  • So sánh hơn (có 'than' / 2 đối tượng): [ Adj-er ] hoặc [ more + Adj ] (+ than). Nhấn mạnh bằng: much / far / even — VD: far easier, quicker than, more efficient than.\n" +
      "  • So sánh nhất (3+ đối tượng / in / of / among / to date): the / sở hữu + [ most + Adj / Adj-est ] — VD: its most innovative feature / the fastest route.\n" +
      "  • So sánh bằng: as + [ Adj / Adv NGUYÊN MẪU ] + as (loại -er, more, most) — VD: as reliable as / as quickly as possible.\n" +
      "● 5 So sánh bất quy tắc (kèm ví dụ):\n" +
      "  • good/well → better → best (VD: performs better than last year / the best candidate)\n" +
      "  • bad → worse → worst (VD: worse delays) | much/many → more → most (VD: more orders)\n" +
      "  • little → less → least (VD: less time / the least expensive) | far → further → furthest (VD: for further details)."
  },
  g2_1: {
    group: "Nhóm 2: Trạng từ (Adverbs — Đuôi -ly)",
    rule: "Quy tắc 2.1 — Đứng trước Tính từ hoặc Phân từ V-ed",
    theory:
      "🔑 Chốt nhanh: a / an / the / be / Linking Verb + [ Trạng từ (-ly) ] + Tính từ mô tả / V-ed.\n" +
      "● Vị trí chuẩn 450+ (khoảng 90% chọn đuôi -ly):\n" +
      "  • Trước Tính từ mô tả — VD: surprisingly affordable, remarkably successful, fairly straightforward.\n" +
      "  • Trước Phân từ V-ed — VD: competitively priced lunch boxes, widely recognized authority, newly hired staff.\n" +
      "⚠️ Biết thêm 550+ — Ngoại lệ Adj + Adj + N:\n" +
      "  • Nếu tính từ sau chỗ trống là Tính từ thời gian/phân loại (daily, weekly, monthly, annual, local, financial) → coi nó dính liền với N → chọn [ Tính từ ].\n" +
      "  • VD: a competitive monthly rate (chọn Adj) ≠ a competitively priced rate (chọn Adv trước V-ed)."
  },
  g2_2: {
    group: "Nhóm 2: Trạng từ (Adverbs — Đuôi -ly)",
    rule: "Quy tắc 2.2 — Đứng cạnh hoặc xen giữa Động từ (Gồm bẫy to + Adv + V)",
    theory:
      "🔑 Chốt nhanh: Kẹp giữa Trợ động từ & Động từ chính → [ Trạng từ (-ly) ]. Sau 'to' ĐÃ CÓ V-bare → điền [ Trạng từ (-ly) ]!\n" +
      "● 2 Vị trí kẹp Động từ kinh điển:\n" +
      "  • Trợ động từ / Modal + [ Adv ] + V chính: be / will / can / must / has / have + [ Adv ] + V.\n" +
      "    VD: was largely financed / will promptly notify / has steadily increased.\n" +
      "  • Trước Động từ thường: S + [ Adv ] + V thường — VD: strongly recommends / directly oversees.\n" +
      "⚠️ Bẫy 'to + Adv + V-bare' vs 'to + V-bare' (soi ngay sau chỗ trống):\n" +
      "  • Sau chỗ trống ĐÃ CÓ V-bare → chọn [ Trạng từ (-ly) ] — VD: to significantly reduce costs / to quickly resolve inquiries.\n" +
      "  • Sau chỗ trống CHƯA CÓ V-bare (là Tân ngữ / Giới từ / Dấu câu) → chọn [ V-bare ] — VD: to complete the module."
  },
  g2_3: {
    group: "Nhóm 2: Trạng từ (Adverbs — Đuôi -ly)",
    rule: "Quy tắc 2.3 — Đứng sau Động từ hoặc cuối cụm S + V + O",
    theory:
      "🔑 Chốt nhanh: Mệnh đề đã đủ S + V (+ O) hoặc bị động hoàn chỉnh (bỏ chỗ trống câu vẫn đúng ngữ pháp) → chốt [ Trạng từ (-ly) ].\n" +
      "● 4 Mẫu đuôi mệnh đề hay ra nhất:\n" +
      "  • S + V nội động + [ Adv ] — VD: The new printers operate reliably / Sales rose sharply.\n" +
      "  • S + V + O + [ Adv ] — VD: Representatives handle inquiries professionally.\n" +
      "  • Bị động (be + V3/ed) + [ Adv ] — VD: Every application is evaluated carefully.\n" +
      "  • Nhờ vả (have / get + O + V3/ed) + [ Adv ] — VD: have your cards printed promptly.\n" +
      "⚠️ 2 Phép thử 2 giây chống lộn Danh từ vs Trạng từ:\n" +
      "  • Test 1 (Che chỗ trống): Bỏ chỗ trống đi thấy câu CỤT → [ Danh từ ] (VD: submit their [ requests ] through) | Bỏ đi câu ĐÃ ĐỦ S+V+O → [ Trạng từ -ly ] (VD: submit their checkout requests [ directly ] through).\n" +
      "  • Test 2 (Soi đuôi -s trước chỗ trống): ĐÃ có V chính + trước chỗ trống là N số nhiều đuôi -s (requests, inquiries, reports — trừ 3 từ sales / operations / human resources) → Cụm N đã đóng sổ → gạch Danh từ, chọn [ Trạng từ -ly ]! (Nếu CHƯA có V chính → điền Động từ chính.)\n" +
      "⚠️ Bẫy Trạng từ bất quy tắc (KHÔNG có -ly hoặc đổi nghĩa khi thêm -ly):\n" +
      "  • well (trạng từ của good — VD: performs well) | fast (KHÔNG có 'fastly' — VD: runs fast).\n" +
      "  • hard (chăm chỉ — VD: work hard) ≠ hardly (hầu như không — VD: hardly ever misses a deadline).\n" +
      "  • late (muộn — VD: arrived late) ≠ lately (gần đây — VD: Lately, orders have increased).\n" +
      "  • high (cao — VD: aim high) ≠ highly (rất, đánh giá cao — VD: highly recommended / highly qualified)."
  },
  g2_4: {
    group: "Nhóm 2: Trạng từ (Adverbs — Đuôi -ly)",
    rule: "Quy tắc 2.4 — Đứng đầu câu, trước dấu phẩy",
    theory:
      "🔑 Chốt nhanh: [ Trạng từ (-ly) ], S + V. Thấy chỗ trống ngay đầu câu + dấu phẩy (,) phía sau → chốt ngay đuôi -ly trong 5 giây!\n" +
      "● 8 Trạng từ đầu câu hay ra nhất 450+ (đều có VD):\n" +
      "  • Recently (gần đây) — VD: Recently, Meridian Logistics expanded its fleet.\n" +
      "  • Unfortunately (không may là) — VD: Unfortunately, weather forced delays.\n" +
      "  • Additionally (ngoài ra) — VD: Additionally, staff receive free parking.\n" +
      "  • Specifically (cụ thể là) — VD: Specifically, the warranty covers parts and labor.\n" +
      "  • Previously (trước đây) — VD: Previously, orders were processed manually.\n" +
      "  • Currently (hiện tại) — VD: Currently, the team is testing new software.\n" +
      "  • Fortunately (may mắn là) — VD: Fortunately, no data was lost.\n" +
      "  • Typically (thông thường) — VD: Typically, shipping takes three business days."
  },
  g3_1: {
    group: "Nhóm 3: Danh từ (Nouns)",
    rule: "Quy tắc 3.1 — Sau Mạo từ, Tính từ, Sở hữu hoặc Giới từ (Gồm bẫy Danh từ đuôi -al)",
    theory:
      "🔑 Chốt nhanh: [Mở đầu Cụm N] + (Tính từ) + [ Danh từ ] (+ of / in / chốt chặn). Danh từ đếm được số ít KHÔNG bao giờ đứng trơ trọi 1 mình!\n" +
      "● Đuôi Danh từ chuẩn (kèm từ mẫu):\n" +
      "  • Vật / Khái niệm: -tion (production), -sion (decision), -ment (agreement), -ance (performance), -ence (conference), -ty/-ity (quality, safety), -ness (awareness), -sis (analysis), -ship (partnership).\n" +
      "  • Chỉ Người: -er (manager), -or (operator), -ist (specialist), -ant (applicant), -ent (client), -ee (employee).\n" +
      "⚠️ Bẫy #1 — 5 DANH TỪ đuôi -al (nhìn tưởng Tính từ, ETS ra cực đều):\n" +
      "  • approval (sự phê duyệt) | proposal (đề xuất) | renewal (gia hạn) | arrival (sự đến) | removal (loại bỏ).\n" +
      "  • VD: written approval / detailed proposal / automatic renewal / upon arrival / the removal of old cabling.\n" +
      "⚠️ Bẫy #2 — 4 Danh từ đuôi -ive hay gặp:\n" +
      "  • representative (a sales representative) | executive (senior executives) | objective (our main objective) | alternative (a viable alternative).\n" +
      "● Danh từ ghép (N + N): Sau chỗ trống đã có N chính nhưng 4 đáp án không có Tính từ phù hợp → chọn Danh từ phụ.\n" +
      "  • VD: maintenance schedule, application form, safety regulations."
  },
  g3_2: {
    group: "Nhóm 3: Danh từ (Nouns)",
    rule: "Quy tắc 3.2 — Sau Ngoại động từ, Lượng từ, Làm chủ ngữ, Song song & Danh từ không đếm được",
    theory:
      "🔑 Chốt nhanh: 4 vị trí Danh từ không có a/an/the sát trước + Danh từ KHÔNG ĐẾM ĐƯỢC không dùng a/an, không thêm -s!\n" +
      "● 4 Vị trí nhận diện nhanh:\n" +
      "  1. Sau Ngoại động từ cần tân ngữ — VD: express confidence, schedule deliveries, gain experience.\n" +
      "  2. Sau Lượng từ: every / each + [ N số ít ] (VD: every applicant, each room) | numerous / several / many / all + [ N số nhiều ] (VD: several clients, numerous complaints).\n" +
      "  3. Đầu mệnh đề làm Chủ ngữ trước V chính — VD: Comfort is a top priority.\n" +
      "  4. Song song N + and / or + N — VD: speed and reliability / time or money.\n" +
      "⚠️ 6 Danh từ KHÔNG ĐẾM ĐƯỢC vàng 450+ (LOẠI ngay đuôi -s, động từ chia SỐ ÍT):\n" +
      "  • information, equipment, furniture, advice, feedback, luggage (lưu ý: 'staff' cũng không thêm -s, nhưng thường chia V số nhiều như 'staff receive').\n" +
      "  • Biết thêm 550+: merchandise, access, funding, research, software, progress, maintenance.\n" +
      "  • VD: All equipment is ready (loại equipments) / additional information / valuable advice / customer feedback / office furniture / carry-on luggage."
  },
  g4_1: {
    group: "Nhóm 4: Động từ — Chia thì, Thể bị động & Dạng động từ",
    rule: "Quy tắc 4.1 — Chia thì cơ bản, Hiện tại tiếp diễn & Hòa hợp S - V",
    theory:
      "🔑 Chốt nhanh: Luật 1 mệnh đề = 1 V chia thì! Bắt từ khóa thời gian để chốt Thì; sau before/after/once/when/if KHÔNG dùng 'will'; đầu câu là V-ing → V luôn chia SỐ ÍT!\n" +
      "● Bước 0 (Bắt buộc trước mọi câu Động từ) — Đếm xem câu ĐÃ CÓ V chính chưa:\n" +
      "  • CHƯA có V chính → bắt buộc chọn [ Động từ CHIA THÌ ] (V-s, V-ed, will V, has V3) — gạch ngay 'to V' và 'V-ing' đứng trơ 1 mình — VD: The manager [ reviewed ] the draft.\n" +
      "  • ĐÃ có V chính rồi (và không có từ nối and / because / although / who / which...) → GẠCH SẠCH mọi V chia thì! Chọn dạng không chia thì (xem Quy tắc 4.3) — VD: will contact each supplier [ to confirm ] the shipments.\n" +
      "● 6 Thì cốt lõi 450+:\n" +
      "  1. Hiện tại đơn (V-s/es | V-bare): every day/week, regularly, usually, annually — VD: posts updates weekly.\n" +
      "  2. Hiện tại tiếp diễn (am/is/are + V-ing): currently, now, at the moment, right now — VD: Currently, the group is developing a new app.\n" +
      "  3. Quá khứ đơn (V2/ed): yesterday, last week/Saturday, ago, this morning, in 2022 — VD: hosted a seminar last month.\n" +
      "  4. Tương lai đơn (will + V-bare): tomorrow, next week/month, soon, upcoming — VD: will update next week.\n" +
      "  5. Mệnh đề thời gian / điều kiện (before, after, once, when, until, if): KHÔNG dùng 'will' → chia Hiện tại đơn — VD: Once the shipment arrives / If the budget allows / before the contract expires.\n" +
      "  6. Hiện tại hoàn thành (has/have + V3/ed): since + mốc/QKĐ, for + khoảng, over/in the past, recently, already — VD: has inspected the site since Monday.\n" +
      "  • Biết thêm 550+ (QKHT): By the time + QKĐ → [ had + V3/ed ] — VD: By the time he arrived, crews had replaced it.\n" +
      "⚠️ 3 Bẫy Hòa hợp S–V cực hay ra:\n" +
      "  • Bẫy #1 (Giới từ chen giữa): N1 + of / in / at / with + N2 + [ V ] → chia theo N1 — VD: The list of technicians is posted.\n" +
      "  • Bẫy #2 (V-ing làm chủ ngữ): V-ing + (N số nhiều) + [ V SỐ ÍT ] — VD: Attending these workshops is mandatory.\n" +
      "  • Bẫy #3: The number of + N nhiều + [ V SỐ ÍT ] ≠ A number of + N nhiều + [ V SỐ NHIỀU ] — VD: The number of applicants IS rising ≠ A number of applicants ARE waiting."
  },
  g4_2: {
    group: "Nhóm 4: Động từ — Chia thì, Thể bị động & Dạng động từ",
    rule: "Quy tắc 4.2 — Sau to be: Thể Bị động (V3/ed) vs Chủ động tiếp diễn (V-ing)",
    theory:
      "🔑 Chốt nhanh: Sau to be PHẢI soi phía sau chỗ trống — CÓ Tân ngữ → [ V-ing ] | KHÔNG có Tân ngữ (là Giới từ / Trạng từ / Dấu câu) → [ V3/ed ]!\n" +
      "● Đối chiếu 2 vế sau to be:\n" +
      "  1. Chủ động tiếp diễn: to be + [ V-ing ] + Tân ngữ (Cụm danh từ).\n" +
      "     • VD: is reviewing the revised contract / will be hosting a seminar / are expanding their sections.\n" +
      "  2. Thể Bị động: to be + [ V3/ed ] + Giới từ (by, in, to, at, for, on) / Trạng từ / Dấu câu.\n" +
      "     • VD: is reviewed by the committee / are reflected in the totals / will be shipped promptly.\n" +
      "● Mẹo phụ: Chủ ngữ là đồ vật / báo cáo / quy định + sau chỗ trống không có tân ngữ → ưu tiên Bị động.\n" +
      "⚠️ Biết thêm 550+ — 6 Nội động từ KHÔNG chia bị động (grow, rise, arrive, happen, occur, expire):\n" +
      "  • VD: Interest has grown steadily (LOẠI has been grown) / The voucher expires on May 31 / An error occurred."
  },
  g4_3: {
    group: "Nhóm 4: Động từ — Chia thì, Thể bị động & Dạng động từ",
    rule: "Quy tắc 4.3 — Dạng Động từ (Modal, to-V, Ngoại lệ to & Bẫy Giới từ + V-ing vs Danh từ)",
    theory:
      "🔑 Chốt nhanh: Modal + [ V-bare ] | to + [ V-bare ] (trừ 5 cụm ngoại lệ to + N/V-ing) | Giới từ + [ V-ing ] + Tân ngữ ≠ Giới từ + (the) + [ Danh từ gốc ] + Giới từ / Dấu câu.\n" +
      "● 1. Sau Modal verbs (can, could, will, would, should, must, may) → [ V-bare ] — VD: must submit, will notify, can access.\n" +
      "● 2. Sau 'to' thông thường (chưa có V-bare phía sau) → [ V-bare ] — VD: required to complete, agreed to confirm.\n" +
      "  • Lưu ý: nếu sau chỗ trống ĐÃ có V-bare thì điền Trạng từ — VD: to quickly finish (Quy tắc 2.2).\n" +
      "⚠️ Bẫy #1 — 5 Ngoại lệ vàng 'to' là Giới từ (+ [ Danh từ / V-ing ]):\n" +
      "  • look forward to (mong đợi — VD: look forward to meeting you)\n" +
      "  • prior to (trước khi — VD: prior to receiving access)\n" +
      "  • in addition to (ngoài ra — VD: in addition to updating the site)\n" +
      "  • due to (do, bởi vì — VD: due to construction)\n" +
      "  • be dedicated / committed to (cam kết — VD: committed to providing top service)\n" +
      "⚠️ Bẫy #2 — Sau Giới từ (for, of, in, on, by, after, before, without): V-ing vs Danh từ gốc:\n" +
      "  • Giới từ + [ V-ing ] + Tân ngữ (N) — VD: responsible for reviewing the contract.\n" +
      "  • Giới từ + (a/an/the/sở hữu) + [ Danh từ gốc ] + Giới từ khác / Dấu câu — VD: for the review of the contract.\n" +
      "● 3. 4 Động từ hay ra theo sau bởi [ V-ing ]: consider, recommend, suggest, avoid — VD: consider expanding / recommend booking early / suggest revising the draft / avoid making errors.\n" +
      "⚠️ Bẫy #3 — Câu ĐÃ CÓ V chính rồi (Luật 1 câu = 1 V chia thì — KHÔNG có từ nối):\n" +
      "  • GẠCH NGAY mọi đáp án chia thì (V-s, V-ed, had V3, will V)! Rồi soi ngay SAU chỗ trống:\n" +
      "  • Sau có Tân ngữ (Cụm N, không có 'of') → ưu tiên [ to + V-bare ] (chỉ mục đích: để làm gì) hoặc [ V-ing ] (chủ động) — VD: will contact each supplier [ to confirm ] the delayed shipments (loại 'confirms', 'had confirmed' vì đã có 'will contact', loại N 'confirmation' vì sau không có 'of').\n" +
      "  • Sau là Giới từ / Dấu câu (không có Tân ngữ) → chọn [ V3/ed ] (rút gọn bị động) — VD: the report [ submitted ] by Ms. Park."
  },
  g4_4: {
    group: "Nhóm 4: Động từ — Chia thì, Thể bị động & Dạng động từ",
    rule: "Quy tắc 4.4 — Câu mệnh lệnh (Imperatives)",
    theory:
      "🔑 Chốt nhanh: Đầu câu (hoặc sau Please / Do not / Never / Always), không có Chủ ngữ, sau là Tân ngữ → chốt ngay [ V-bare ] trong 5 giây!\n" +
      "● Công thức khẳng định & phủ định:\n" +
      "  • [ V-bare ] + Tân ngữ / Trạng từ — VD: Complete the enclosed card / Contact our support desk.\n" +
      "  • Please / Always + [ V-bare ] — VD: Please submit your signed receipts by Thursday / Always wear a badge.\n" +
      "  • Do not / Never + [ V-bare ] — VD: Do not leave personal bags near exits / Never share your password.\n" +
      "● Mẹo loại trừ: Loại ngay V-s, V-ed, V-ing, to-V, Danh từ."
  },
  g5_1: {
    group: "Nhóm 5: Đại từ, Đại từ quan hệ & Lượng từ",
    rule: "Quy tắc 5.1 — Bảng 4 cột Đại từ (Chủ ngữ, Tân ngữ, Tính từ sở hữu & Đại từ sở hữu)",
    theory:
      "🔑 Chốt nhanh: Trước V → [ Chủ ngữ ] | Sau V / Giới từ → [ Tân ngữ ] | Trước N → [ Tính từ sở hữu ] | Đứng 1 mình thay 'sở hữu + N' → [ Đại từ sở hữu ].\n" +
      "● Bảng chuẩn 4 cột (7 ngôi):\n" +
      "  • I (S)    | me (O)   | my (+ N)    | mine (1 mình)\n" +
      "  • you (S)  | you (O)  | your (+ N)  | yours (1 mình)\n" +
      "  • he (S)   | him (O)  | his (+ N)   | his (1 mình)\n" +
      "  • she (S)  | her (O)  | her (+ N)   | hers (1 mình)\n" +
      "  • it (S)   | it (O)   | its (+ N)   | — (tên công ty số ít dùng 'its')\n" +
      "  • we (S)   | us (O)   | our (+ N)   | ours (1 mình)\n" +
      "  • they (S) | them (O) | their (+ N) | theirs (1 mình)\n" +
      "● Ví dụ thực chiến cả 4 cột:\n" +
      "  • Chủ ngữ — VD: They announced a merger | Tân ngữ — VD: contact us / sent it to him.\n" +
      "  • Tính từ sở hữu (+ N) — VD: his schedule / Apex Corp. expanded its branch | Đại từ sở hữu (1 mình) — VD: That desk is hers (= her desk) / My laptop is older than yours."
  },
  g5_2: {
    group: "Nhóm 5: Đại từ, Đại từ quan hệ & Lượng từ",
    rule: "Quy tắc 5.2 — Đại từ phản thân (-self / -selves)",
    theory:
      "🔑 Chốt nhanh: Khớp đúng ngôi với Chủ ngữ — I → myself | you → yourself / yourselves | he → himself | she → herself | it → itself | we → ourselves | they → themselves.\n" +
      "● 3 Vị trí hay ra nhất:\n" +
      "  1. Sau 'by' (= tự mình làm / on one's own) — VD: assembled the display by themselves / completed the report by himself.\n" +
      "  2. Ngay sau Chủ ngữ hoặc cuối câu để nhấn mạnh — VD: The director herself approved the budget / We checked the figures ourselves.\n" +
      "  3. Sau ngoại động từ có tân ngữ trùng chủ ngữ — VD: promote yourselves / acquaint herself with the new system."
  },
  g5_3: {
    group: "Nhóm 5: Đại từ, Đại từ quan hệ & Lượng từ",
    rule: "Quy tắc 5.3 — Đại từ & Trạng từ quan hệ (who, which, that, whose, where)",
    theory:
      "🔑 Chốt nhanh: Người + [ who ] + V | Vật + [ which ] + V | [ whose ] + N không mạo từ | Nơi chốn + [ where ] + S + V đầy đủ.\n" +
      "● 5 Từ quan hệ cốt lõi 450+:\n" +
      "  • [ who ] + V (chỉ người làm chủ ngữ) — VD: staff members who attend the session.\n" +
      "  • [ which ] + V (vật / nơi chốn thiếu chủ ngữ) — VD: the branch which employs 50 people.\n" +
      "  • [ whose ] + Danh từ không có a/an/the (lụi 5 giây!) — VD: employees whose badges have expired.\n" +
      "  • [ where ] + Mệnh đề ĐẦY ĐỦ (S + V, sau danh từ nơi chốn) — VD: the branch where she works.\n" +
      "  • Biết thêm 550+: Giới từ + [ whom ] (VD: the consultant with whom we met) | [ when ] + S + V (VD: the day when the store opens).\n" +
      "⚠️ Bẫy CẤM tuyệt đối của 'that':\n" +
      "  • KHÔNG chọn 'that' sau dấu phẩy (,) → chọn [ which ] (vật) hoặc [ who ] (người) — VD: the report, which was updated... / Ms. Lee, who leads HR... (LOẠI that!).\n" +
      "  • KHÔNG chọn 'that' ngay sau Giới từ — VD: the room in which we met / the client with whom we worked."
  },
  g5_4: {
    group: "Nhóm 5: Đại từ, Đại từ quan hệ & Lượng từ",
    rule: "Quy tắc 5.4 — Lượng từ cơ bản & Bộ lượng từ bẫy ETS",
    theory:
      "🔑 Chốt nhanh: another + N ít | other + N nhiều | others đứng 1 mình | One of the + N nhiều + V ÍT | Most + N ≠ Almost all + N.\n" +
      "● Bộ 4 từ dễ nhầm nhất:\n" +
      "  • [ another ] + N đếm được số ít — VD: open another location.\n" +
      "  • [ other ] + N số nhiều / không đếm được — VD: managers from other departments.\n" +
      "  • [ the other ] (+ N, cái còn lại trong 2 cái) — VD: One office is downtown; the other (office) is near the airport.\n" +
      "  • [ others ] đứng một mình (KHÔNG có N sau) — VD: Some requested print, while others have chosen digital.\n" +
      "● Số ít vs Số nhiều & Phủ định:\n" +
      "  • Phủ định: not + [ any ] — VD: did not receive any complaints.\n" +
      "  • [ Each / Every ] + N số ít + V ÍT (VD: Each member receives a badge) | [ One of the ] + N số nhiều + V ÍT (VD: One of the files is missing).\n" +
      "  • [ All / Several / Numerous / Many ] + N số nhiều + V NHIỀU — VD: Several clients have requested a refund.\n" +
      "⚠️ Bẫy 'Most' vs 'Almost':\n" +
      "  • [ Most ] + N (VD: Most employees) hoặc [ Most of the ] + N (VD: Most of the interns completed the course).\n" +
      "  • 'Almost' là trạng từ → KHÔNG đứng trực tiếp trước N hoặc 'of' — VD: Almost all of the interns / Almost every room."
  },
  g6_1: {
    group: "Nhóm 6: Giới từ, Liên từ & Bẫy dấu câu",
    rule: "Quy tắc 6.1 — Liên từ (+ S+V) vs Giới từ (+ Cụm N) & Bẫy dấu câu Trạng từ liên kết",
    theory:
      "🔑 Chốt nhanh: Sau chỗ trống có S + V → chọn [ Liên từ ] | Chỉ có Cụm N / V-ing → chọn [ Giới từ ]. Thấy 'S+V, [___] S+V' → LOẠI ngay however/therefore/meanwhile/otherwise!\n" +
      "● 3 Bộ đôi cốt lõi 450+ (thuộc mặt chữ là ăn điểm):\n" +
      "  1. Bởi vì: Liên từ [ because / since / as ] (+ S+V) ≠ Giới từ [ because of / due to / owing to ] (+ Cụm N) — VD: because it rained ≠ due to high winds.\n" +
      "  2. Mặc dù: Liên từ [ although / even though / though ] (+ S+V) ≠ Giới từ [ despite / in spite of ] (+ Cụm N) — VD: although costs rose ≠ despite supply delays.\n" +
      "  3. Trong khi / Trong suốt: Liên từ [ while ] (+ S+V) ≠ Giới từ [ during ] (+ Cụm N) — VD: while it ran ≠ during the renovation.\n" +
      "  • Biết thêm: Điều kiện [ if / unless ] (+ S+V — VD: unless he confirms) ≠ [ without / in case of ] (+ N — VD: in case of rain) | Mục đích [ so that ] (+ S+V — VD: so that staff can rest) ≠ [ in order to ] (+ V-bare — VD: in order to save time).\n" +
      "⚠️ Bẫy dấu câu sống còn — Trạng từ liên kết (However, Therefore, Meanwhile, Otherwise):\n" +
      "  • Nhóm này KHÔNG nối được 2 mệnh đề S + V chỉ bằng dấu phẩy (,). Chúng chỉ đứng sau dấu chấm (.) hoặc chấm phẩy (;).\n" +
      "  • VD chuẩn: Sales rose, but costs also grew (chọn Liên từ 'but', LOẠI 'however') ≠ Sales rose. However, costs also grew (sau dấu chấm mới dùng 'However')."
  },
  g6_2: {
    group: "Nhóm 6: Giới từ, Liên từ & Bẫy dấu câu",
    rule: "Quy tắc 6.2 — Cặp từ nối tương quan & Giới từ thời gian + V-ing",
    theory:
      "🔑 Chốt nhanh: Thấy 1 vế chốt ngay vế còn lại — either...or | neither...nor | both...and | not only...but also | whether...or.\n" +
      "● 5 Cặp từ nối tương quan cứng:\n" +
      "  • [ either ... or ... ] (hoặc... hoặc...) — VD: either online or at the kiosk.\n" +
      "  • [ neither ... nor ... ] (không... cũng không...) — VD: neither Monday nor Tuesday.\n" +
      "  • [ both ... and ... ] (cả... và...) — VD: Both full-time and part-time staff.\n" +
      "  • [ not only ... but also ... ] (không những... mà còn...) — VD: not only faster but also compatible.\n" +
      "  • [ whether ... or ... ] (liệu... hay...) — VD: inform us whether you attend in person or remotely.\n" +
      "● Rút gọn cùng chủ ngữ: before / after / upon / without / by + [ V-ing ] — VD: before leaving the office / after reviewing the draft / upon arriving at the desk / without notifying HR / by reducing waste."
  },
  g6_3: {
    group: "Nhóm 6: Giới từ, Liên từ & Bẫy dấu câu",
    rule: "Quy tắc 6.3 — Giới từ thời gian, between vs among & 8 Cụm giới từ vàng 450+",
    theory:
      "🔑 Chốt nhanh: [ between ] = 2 đối tượng (hay có 'and') ≠ [ among ] = 3+ đối tượng / N số nhiều | [ by ] = hạn chót 1 lần ≠ [ until ] = kéo dài liên tục.\n" +
      "● Cặp phạm vi bẫy kinh điển:\n" +
      "  • [ between ] (2 đối tượng / A and B) — VD: between 8 and 11 A.M. / between the two branches.\n" +
      "  • [ among ] (3+ đối tượng / tập thể số nhiều) — VD: popular among employees / distributed among all five teams.\n" +
      "● Bộ Giới từ thời gian chuẩn ETS:\n" +
      "  • [ by ] + mốc (hạn chót 1 lần — submit, finish, register) — VD: submit by 5 P.M. on Friday.\n" +
      "  • [ until ] + mốc (kéo dài liên tục — remain open, stay, wait) — VD: remain open until 10 P.M.\n" +
      "  • [ since ] + mốc / QKĐ (đi với HTHT — VD: since 2020 / since she joined) | [ for ] + khoảng thời gian (VD: for twenty years).\n" +
      "  • [ within ] + khoảng (trong vòng — VD: within five business days) | [ prior to ] (= before — VD: prior to the inspection).\n" +
      "  • [ at ] + giờ (VD: at 9 A.M.) | [ on ] + thứ / ngày (VD: on May 12) | [ in ] + tháng / năm / mùa (VD: in June, in 2026).\n" +
      "● 8 Cặp Giới từ cố định ăn điểm trong 2 giây (450+ siêu hay ra):\n" +
      "  • [ eligible for ] (VD: eligible for a discount) | [ responsible for ] (VD: responsible for auditing)\n" +
      "  • [ interested in ] (VD: interested in joining) | [ participate in ] (VD: participate in the survey)\n" +
      "  • [ familiar with ] (VD: familiar with the policy) | [ comply with ] (VD: comply with safety rules)\n" +
      "  • [ depend on ] (VD: depend on demand) | [ available for / at ] (VD: available at the front desk)."
  }
};

const PART5_QUICK_MAP = [
  // --- NHÓM A: TỪ LOẠI (DANH TỪ / TÍNH TỪ / TRẠNG TỪ) — 10 MẪU ---
  {
    id: "qm_1", cat: "wordform",
    before: "Đầu câu (trống)",
    after: "Dấu phẩy (,) + S + V",
    fill: "Trạng từ (-ly)",
    why: "Bổ nghĩa cho cả câu phía sau — gặp là khoanh trong 3 giây!",
    example: "Recently, Meridian Logistics expanded its fleet."
  },
  {
    id: "qm_2", cat: "wordform",
    before: "a / an / the / sở hữu (my, its, their, 's) / Giới từ",
    after: "Giới từ / Dấu câu / V chính (CHE chỗ trống → câu bị CỤT!)",
    fill: "Danh từ (N)",
    why: "Chỗ trống là từ cuối Cụm danh từ; bỏ đi câu bị cụt vô nghĩa (submit their ___ through → cụt).",
    example: "assessed the reliability of the courier."
  },
  {
    id: "qm_3", cat: "wordform",
    before: "a / an / the / sở hữu / Lượng từ",
    after: "Danh từ (chưa có Tính từ bổ nghĩa)",
    fill: "Tính từ (Adj)",
    why: "Tính từ đứng ngay trước Danh từ để bổ nghĩa (ưu tiên Tính từ gốc hơn V-ed/V-ing; nhớ bẫy Adj đuôi -ly như timely, friendly, monthly).",
    example: "considered its most innovative feature."
  },
  {
    id: "qm_4", cat: "wordform",
    before: "a / an / the / be / Linking Verb",
    after: "Tính từ mô tả / Phân từ V-ed",
    fill: "Trạng từ (-ly)",
    why: "Trạng từ đứng trước để tăng mức độ/bổ nghĩa cho Tính từ hoặc V-ed phía sau.",
    example: "a surprisingly compact exterior / competitively priced lunch boxes."
  },
  {
    id: "qm_5", cat: "wordform",
    before: "Câu ĐÃ ĐỦ S + V + O (nhất là ngay trước có N đuôi -s như requests, inquiries, reports)",
    after: "Giới từ / Dấu câu (CHE chỗ trống → câu ĐÃ ĐỦ 100%!)",
    fill: "Trạng từ (-ly)",
    why: "Cụm danh từ đã kết thúc ở từ có -s (N phụ ghép hiếm khi số nhiều, trừ 3 phòng ban: sales / operations / human resources). Bỏ chỗ trống câu vẫn đúng → chỉ còn Trạng từ!",
    example: "can submit their checkout requests directly through the app."
  },
  {
    id: "qm_6", cat: "wordform",
    before: "Trợ động từ / Modal (be, will, can, must, has, have)",
    after: "Động từ chính (V-bare / V-ed / V-ing)",
    fill: "Trạng từ (-ly)",
    why: "Kẹp chính giữa Trợ động từ và Động từ chính luôn là Trạng từ!",
    example: "was extensively revised / will promptly notify."
  },
  {
    id: "qm_7", cat: "wordform",
    before: "Chủ ngữ (S)",
    after: "Động từ thường (V chia thì)",
    fill: "Trạng từ (-ly)",
    why: "Câu đã có sẵn Động từ chính ngay phía sau → điền Trạng từ đứng trước để bổ nghĩa cách thức.",
    example: "Norwood Office Supplies efficiently processes online orders."
  },
  {
    id: "qm_8", cat: "wordform",
    before: "Linking Verb (be, become, remain, stay, seem, appear, prove, look, feel, sound)",
    after: "Giới từ / Dấu câu (CHƯA có sẵn Adj / V3 / V-ing)",
    fill: "Tính từ (Adj)",
    why: "Sau Động từ nối mô tả tính chất Chủ ngữ → bắt buộc chọn Tính từ (KHÔNG chọn Trạng từ!).",
    example: "The renovation timeline sounds reasonable / seemed pleased by..."
  },
  {
    id: "qm_9", cat: "wordform",
    before: "make / keep / find / consider / leave + Tân ngữ (hoặc bị động be made/kept/found/considered/left)",
    after: "Giới từ / Dấu câu / to-V",
    fill: "Tính từ (Adj)",
    why: "Cấu trúc cố định bộ 5 động từ + O + Adj (làm cho / giữ cho / thấy / xem là / để ở trạng thái...).",
    example: "keep all stakeholders informed / must never be left unattended."
  },
  {
    id: "qm_10", cat: "wordform",
    before: "Ngoại động từ (require, offer, gain, complete) / Lượng từ (every, several, all) / and",
    after: "Giới từ / Dấu câu / V chính (CHE chỗ trống → câu CỤT)",
    fill: "Danh từ (N)",
    why: "Ngoại động từ cần Tân ngữ, lượng từ cần Danh từ (chú ý 6 N không đếm được KHÔNG thêm -s: information, equipment, furniture, advice, feedback, luggage).",
    example: "expressed confidence / All office furniture has been delivered."
  },

  // --- NHÓM B: ĐỘNG TỪ (V CHIA THÌ / V-BARE / TO-V / V-ING / V3-ED) — 6 MẪU ---
  {
    id: "qm_11", cat: "verb",
    before: "Đầu câu / Please / Always / Do not / Never (KHÔNG có Chủ ngữ S)",
    after: "Tân ngữ (Cụm danh từ)",
    fill: "V-bare (Nguyên mẫu)",
    why: "Câu mệnh lệnh yêu cầu/hướng dẫn — gạch ngay V-s, V-ed, V-ing, to-V, Danh từ!",
    example: "Please submit your signed receipts / Complete the enclosed card."
  },
  {
    id: "qm_12", cat: "verb",
    before: "Chủ ngữ (S) — câu CHƯA có Động từ chính",
    after: "Tân ngữ / Giới từ / Trạng từ",
    fill: "Động từ CHIA THÌ",
    why: "Luật sắt 1 câu = 1 V chia thì! Chưa có V chính → gạch ngay 'to V' và 'V-ing' đứng trơ 1 mình; chốt thì theo từ khóa thời gian (và nhớ sau once/before/if KHÔNG dùng 'will').",
    example: "Mr. Osei posts a daily report / One of the printers is missing."
  },
  {
    id: "qm_13", cat: "verb",
    before: "Câu ĐÃ CÓ V chính rồi (KHÔNG có từ nối and / because / which...)",
    after: "Tân ngữ (Cụm N, không có 'of') vs Giới từ / Dấu câu",
    fill: "to + V-bare (có O) | V3/ed (không O)",
    why: "1 câu cấm 2 V chia thì → GẠCH SẠCH mọi V chia thì (V-s, V-ed, had V3, will V)! Sau có Tân ngữ (không có 'of' nên gạch Danh từ) → chọn 'to V' (để làm gì) hoặc V-ing; sau là Giới từ/Dấu câu → chọn V3/ed.",
    example: "will contact each supplier to confirm the delayed shipments."
  },
  {
    id: "qm_14", cat: "verb",
    before: "Modal (can, will, must, should) hoặc 'to' thường",
    after: "CHƯA có V-bare (là Tân ngữ/Giới từ) vs ĐÃ CÓ V-bare",
    fill: "V-bare (chưa có V) | Adv -ly (đã có V)",
    why: "Modal + V-bare; 'to' + V-bare (nhưng nếu sau 'to' ĐÃ CÓ V-bare thì kẹp Adv vào giữa: 'to significantly reduce'). Nhớ 5 ngoại lệ 'to + N/V-ing': look forward to, prior to, in addition to, due to, committed to.",
    example: "allows managers to schedule... ≠ to significantly reduce costs."
  },
  {
    id: "qm_15", cat: "verb",
    before: "to be (am / is / are / was / were / will be / must be)",
    after: "CÓ Tân ngữ (Cụm N) vs Giới từ / Trạng từ / Dấu câu",
    fill: "V-ing (có O) | V3/ed (không O)",
    why: "Sau 'to be' bắt buộc soi bên phải: CÓ Tân ngữ = Chủ động tiếp diễn (V-ing); KHÔNG có Tân ngữ = Thể Bị động (V3/ed)!",
    example: "is reviewing the revised contract ≠ is reviewed by the committee."
  },
  {
    id: "qm_16", cat: "verb",
    before: "Giới từ (for, of, in, on, by, after, before, without, upon)",
    after: "CÓ Tân ngữ (N) vs Giới từ khác (of...) / Dấu câu",
    fill: "V-ing (có O) | Danh từ gốc (không O)",
    why: "Giới từ đi được với cả V-ing lẫn Danh từ: V-ing kéo thẳng Tân ngữ; Danh từ gốc không kéo Tân ngữ mà chặn bằng giới từ khác ('of').",
    example: "responsible for reviewing the contract ≠ for the review of the contract."
  },

  // --- NHÓM C: ĐẠI TỪ QUAN HỆ, LIÊN TỪ & GIỚI TỪ — 2 MẪU ---
  {
    id: "qm_17", cat: "connector",
    before: "Danh từ (Người / Vật / Nơi chốn) — có thể có dấu phẩy (,)",
    after: "V (thiếu S) | N trơ không mạo từ | Mệnh đề S + V đầy đủ",
    fill: "who / which | whose | where",
    why: "Thiếu chủ ngữ → who (người) / which (vật); sau là N không có a/an/the → whose; nơi chốn + S+V đầy đủ → where. CẤM chọn 'that' sau dấu phẩy (,) hoặc sau Giới từ!",
    example: "staff who attend... / employees whose badges expired / the branch where she works."
  },
  {
    id: "qm_18", cat: "connector",
    before: "Đầu câu hoặc Giữa 2 vế câu (chú ý dấu phẩy , hay dấu chấm .)",
    after: "Mệnh đề S + V vs Cụm Danh từ / V-ing",
    fill: "Liên từ (+ S+V) | Giới từ (+ N)",
    why: "Có S+V chọn Liên từ (because, although, while, unless); chỉ có Cụm N chọn Giới từ (due to, despite, during). Thấy 'S+V, [___] S+V' → GẠCH NGAY however / therefore / meanwhile / otherwise!",
    example: "because it rained ≠ due to high winds | Sales rose, but costs also grew."
  }
];

if (typeof module !== 'undefined') module.exports = { groupTheories, PART5_QUICK_MAP };
if (typeof window !== 'undefined') {
  window.THEORIES_CORE = groupTheories;
  window.THEORIES_P5 = groupTheories;
  window.PART5_QUICK_MAP = PART5_QUICK_MAP;
}
