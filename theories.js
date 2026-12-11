const groupTheories = {
  g0: {
    group: "Nhóm 0: Mẹo kẹp ranh giới Cụm danh từ (Dùng chung Nhóm 1, 2 & 3)",
    rule: "Quy tắc 0 — Mẹo kẹp ranh giới Cụm danh từ",
    theory:
      "🔑 Chốt nhanh: [Mở đầu bên trái] + (Trạng từ) + (Tính từ) + [Từ cuối = Danh từ chính] + [Chốt chặn bên phải] — thiếu mắt xích nào điền đúng từ loại đó (3.1 Danh từ | 1.1 Tính từ | 2.1 Trạng từ)!\n" +
      "● 6 Nhóm MỞ ĐẦU bên trái (học trước nhóm cốt lõi 450+):\n" +
      "  1. Mạo từ: a, an, the — VD: the annual budget.\n" +
      "  2. Sở hữu: my, your, his, her, its, our, their & sở hữu cách 's — VD: the company's headquarters.\n" +
      "  3. Từ chỉ định: this, that, these, those — VD: these quarterly reports.\n" +
      "  4. Lượng từ & Số đếm: many, some, any, several, each, every, no, all, most, another, other, two, three — VD: several qualified applicants.\n" +
      "  5. Giới từ cốt lõi: for, in, on, at, of, with, to, by, from, during — VD: upon arrival / during the meeting (lưu ý: nếu sau chỗ trống có Tân ngữ đứng liền không có 'of' → chọn V-ing, xem 4.3).\n" +
      "  6. 'there + be' hoặc Động từ cần tân ngữ phía sau (require, provide, offer, receive, complete, announce, develop, submit, gain, express, schedule) — VD: there is a slight delay / require managerial approval.\n" +
      "● 5 Nhóm CHỐT CHẶN bên phải:\n" +
      "  1. Giới từ (for, to, in, of, on, at, with, by, from) — VD: the [approval] [of] the board.\n" +
      "  2. Dấu câu (. , ; : ! ?) — VD: We need a reliable [supplier].\n" +
      "  3. Liên từ (and, or, but, so, because, although, while, if, before, after, that) — VD: high [quality] [and] low cost.\n" +
      "  4. Đại từ quan hệ (who, whom, which, that, whose, where, when) — VD: the [branch] [where] she works.\n" +
      "  5. Động từ chính, Trợ động từ & Modal (is, are, was, were, will, can, must, should, has, have, had; hoặc V chia thì) — VD: our new [policy] [will] take effect.\n" +
      "● Ví dụ kẹp thực chiến:\n" +
      "  • [The company's] annual financial [report] [will be] distributed → N chính = 'report'.\n" +
      "  • We need [several] experienced [technicians] [for] the project → N chính = 'technicians'.\n" +
      "⚠️ Bẫy kẹp quá tay (hay lộn Danh từ vs Trạng từ — đồng bộ với Quy tắc 2.3):\n" +
      "  • CHE chỗ trống đi: nếu câu bị CỤT → [ Danh từ ] | nếu câu đã ĐỦ S + V + O → chọn [ Trạng từ -ly ] — VD: submit their checkout requests [ directly ] through the app.\n" +
      "  • Mẹo soi đuôi -s: ĐÃ có V chính + ngay trước chỗ trống là N số nhiều đuôi -s (trừ 3 phòng ban: sales, operations, human resources) → Cụm N đã đóng sổ → gạch Danh từ, chốt [ Trạng từ -ly ]! (Nếu CHƯA có V chính → điền Động từ chính.)"
  },
  g1_1: {
    group: "Nhóm 1: Tính từ (Adjectives) & So sánh",
    rule: "Quy tắc 1.1 — Đứng trước Danh từ là Tính từ (Gồm bẫy -ed vs -ing, -ly & -al)",
    theory:
      "🔑 Chốt nhanh: [Mở đầu Cụm N] + (Trạng từ) + [ Tính từ ] + Danh từ. Có cả Tính từ gốc & Phân từ → LUÔN chọn Tính từ gốc! (Lưu ý: nếu sau chỗ trống ĐÃ CÓ sẵn Tính từ mô tả / V3-ed / V-ing → chọn Trạng từ, xem Quy tắc 2.1.)\n" +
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
      "🔑 Chốt nhanh: Sau be / Linking Verb LUÔN soi ngay phía sau — CHƯA có Adj / V3-ed / V-ing (sau là Giới từ / Dấu câu / to-V) → [ Tính từ ] | ĐÃ CÓ sẵn Adj / V3-ed / V-ing → [ Trạng từ -ly ] (Quy tắc 2.1)!\n" +
      "● Đối chiếu 3 nhánh sau be / Linking Verb (thống nhất 100% với Quy tắc 2.1 & 4.2):\n" +
      "  1. Sau là Giới từ / Dấu câu / to-V (trống) → [ Tính từ ] — VD: has been successful in reducing complaints / Prices remain competitive / is likely to increase.\n" +
      "  2. Sau ĐÃ CÓ sẵn Adj / V3-ed / V-ing → [ Trạng từ -ly ] — VD: became remarkably popular / is widely considered / is currently reviewing.\n" +
      "  3. Nếu 4 đáp án là chia Động từ sau 'to be' → có Tân ngữ chọn [ V-ing ], không có Tân ngữ chọn [ V3/ed ] (xem Quy tắc 4.2).\n" +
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
      "  • 'likely' là Tính từ: be likely to + [ V-bare ] — VD: Ridership is likely to increase."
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
    rule: "Quy tắc 2.1 — Đứng trước Tính từ hoặc Phân từ V3-ed / V-ing",
    theory:
      "🔑 Chốt nhanh: [Mở đầu Cụm N] hoặc [be / Linking Verb] + [ Trạng từ (-ly) ] + Tính từ mô tả / V3-ed / V-ing!\n" +
      "● Đối chiếu nhanh với Quy tắc 1.1 & 1.2 (chỉ đổi 1 chữ phía sau → đổi từ loại):\n" +
      "  • Sau chỗ trống là Danh từ → [ Tính từ ] (1.1) | Sau be/Linking Verb là Giới từ / Dấu câu / to-V (chưa có Adj/V3/V-ing) → [ Tính từ ] (1.2).\n" +
      "  • Sau chỗ trống ĐÃ CÓ sẵn Tính từ mô tả / V3-ed / V-ing → chốt [ Trạng từ (-ly) ] (2.1)!\n" +
      "● 3 Vị trí chuẩn 450+ (khoảng 90% chọn đuôi -ly):\n" +
      "  • Trước Tính từ mô tả — VD: a surprisingly affordable plan / became remarkably popular / fairly straightforward.\n" +
      "  • Trước Phân từ V3-ed — VD: competitively priced lunch boxes / is widely considered / newly hired staff.\n" +
      "  • Trước V-ing sau 'to be' — VD: is currently reviewing the contract / are actively seeking.\n" +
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
      "🔑 Chốt nhanh: Mệnh đề đã đủ S + V (+ O) hoặc bị động hoàn chỉnh (CHE chỗ trống đi câu vẫn đủ) → chốt [ Trạng từ (-ly) ].\n" +
      "● 4 Mẫu đuôi mệnh đề hay ra nhất:\n" +
      "  • Sau 8 Động từ 'tự đủ nghĩa' (không cần vật phía sau: rise/increase/grow, fall/decline, arrive, happen/occur, expire, work/operate) + [ Adv ] — VD: The new printers operate reliably / Sales rose sharply (nhóm này cũng KHÔNG chia bị động be+V3, xem 4.2).\n" +
      "  • S + V + O (đã đủ) + [ Adv ] — VD: Representatives handle inquiries professionally.\n" +
      "  • Bị động (be + V3/ed) + [ Adv ] — VD: Every application is evaluated carefully.\n" +
      "  • Nhờ vả (have / get + O + V3/ed) + [ Adv ] — VD: have your cards printed promptly.\n" +
      "⚠️ 2 Phép thử 2 giây chống lộn Danh từ vs Trạng từ (KHÔNG cần thuộc khái niệm nội/ngoại động từ):\n" +
      "  • Test 1 (CHE chỗ trống): Bỏ đi thấy câu CỤT ('cần cái gì?', 'nộp cái gì?') → [ Danh từ ] (3.2 — VD: submit their [ requests ] through) | Bỏ đi câu ĐÃ ĐỦ S+V(+O) → [ Trạng từ -ly ] (VD: submit their checkout requests [ directly ] through).\n" +
      "  • Test 2 (Soi đuôi -s trước chỗ trống): ĐÃ có V chính + trước chỗ trống là N số nhiều đuôi -s (requests, inquiries, reports — trừ 3 phòng ban: sales / operations / human resources) → Cụm N đã đóng sổ → gạch Danh từ, chọn [ Trạng từ -ly ]! (Nếu CHƯA có V chính → điền Động từ chính.)\n" +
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
      "🔑 Chốt nhanh: [Mở đầu Cụm N] + (Trạng từ) + (Tính từ) + [ Danh từ ] + [Chốt chặn: of / Giới từ / Dấu câu / V chính]. Danh từ đếm được số ít KHÔNG đứng trơ 1 mình! (Lưu ý: sau Giới từ mà phía sau CÓ Tân ngữ đứng liền không có 'of' → chọn V-ing, xem 4.3.)\n" +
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
    rule: "Quy tắc 3.2 — 4 Vị trí Danh từ (không có a/an/the sát trước) & Danh từ không đếm được",
    theory:
      "🔑 Chốt nhanh: 4 vị trí Danh từ không có a/an/the sát trước + Danh từ KHÔNG ĐẾM ĐƯỢC không dùng a/an, không thêm -s!\n" +
      "● 4 Vị trí nhận diện nhanh (KHÔNG cần nhớ khái niệm 'ngoại động từ'):\n" +
      "  1. Sau Động từ cần tân ngữ (require, provide, offer, receive, complete, submit, gain, express, schedule, develop, announce) — CHE chỗ trống đi thấy câu CỤT ('cần cái gì?', 'bày tỏ cái gì?') → [ Danh từ ] — VD: express confidence, schedule deliveries, gain experience. (Nếu câu đã ĐỦ hoặc là 8 động từ tự đủ nghĩa như rise/grow/operate → chọn Trạng từ, xem 2.3.)\n" +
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
      "🔑 Chốt nhanh: Sau to be PHẢI soi ngay phía sau — 4 đáp án chia Động từ: CÓ Tân ngữ → [ V-ing ] | KHÔNG có Tân ngữ (Giới từ / Trạng từ / Dấu câu) → [ V3/ed ]! (Nếu 4 đáp án là từ loại N/Adj/Adv: chưa có Adj/V3/V-ing → Tính từ 1.2; ĐÃ có sẵn Adj/V3/V-ing → Trạng từ 2.1.)\n" +
      "● Đối chiếu 2 vế chia Động từ sau to be:\n" +
      "  1. Chủ động tiếp diễn: to be + [ V-ing ] + Tân ngữ (Cụm danh từ).\n" +
      "     • VD: is reviewing the revised contract / will be hosting a seminar / are expanding their sections.\n" +
      "  2. Thể Bị động: to be + [ V3/ed ] + Giới từ (by, in, to, at, for, on) / Trạng từ / Dấu câu.\n" +
      "     • VD: is reviewed by the committee / are reflected in the totals / will be shipped promptly.\n" +
      "● Mẹo phụ: Chủ ngữ là đồ vật / báo cáo / quy định + sau chỗ trống không có tân ngữ → ưu tiên Bị động.\n" +
      "⚠️ Mẹo 8 Động từ 'tự đủ nghĩa' KHÔNG BAO GIỜ chia bị động (rise/increase/grow, fall/decline, arrive, happen/occur, expire, work/operate):\n" +
      "  • Hành động tự diễn ra/vận hành → LOẠI ngay 'be + V3' (và sau nó thường đi với Trạng từ -ly, xem 2.3) — VD: Interest has grown steadily (LOẠI has been grown) / The voucher expires on May 31 / An error occurred."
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
      "  3. Ngay sau Động từ khi hành động quay lại chính Chủ ngữ — VD: promote yourselves / acquaint herself with the new system."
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

// ==================== TAB 1: KHUNG CÂU & MẸO NHẬN BIẾT CẤU TRÚC PART 5 ====================
// Không lặp lại bảng đuôi từ/bẫy chi tiết của Tab 2 — chỉ tập trung vào:
// (A) 4 bước đọc vị khung 1 câu tiếng Anh không cần dịch
// (B) 8 Khung cấu trúc phổ biến nhất lọc trực tiếp từ 258 câu thật trong part5_data.js
const PART5_SENTENCE_STEPS = [
  {
    step: "Bước 1",
    title: "Nhìn 4 ĐÁP ÁN trước (2 giây) để biết bài hỏi cái gì",
    points: [
      "4 đáp án cùng gốc từ khác đuôi (productive / productively / production / produce) → Bài Từ loại (dùng Khung 1–3 bên dưới, KHÔNG dịch câu).",
      "4 đáp án cùng động từ khác thì/dạng (confirms / had confirmed / to confirm / confirming) → Bài Động từ (chuyển thẳng Bước 2).",
      "4 đáp án khác nghĩa hẳn nhau → Bài Từ vựng (quá 15 giây không biết nghĩa → lụi nhanh để giữ thời gian cho câu dễ)."
    ]
  },
  {
    step: "Bước 2",
    title: "Luật sắt '1 mệnh đề = 1 Động từ chính CHIA THÌ' & 4 dấu hiệu nhận ra V chính",
    points: [
      "Cách nhận ra Động từ chính mà không cần dịch — chỉ cần tìm 1 trong 4 dấu hiệu: (1) is / are / was / were; (2) will / can / could / must / should / may + V; (3) has / have / had + V3; (4) từ thêm -ed (reviewed, launched) hoặc thêm -s/-es (processes, posts) đứng ngay sau Chủ ngữ.",
      "CHƯA có V chính → bắt buộc điền [ V CHIA THÌ ] (gạch ngay 'to V' & 'V-ing' đứng trơ 1 mình).",
      "ĐÃ có V chính rồi (và không có từ nối and / because / although / who / which...) → GẠCH SẠCH mọi V chia thì! Chỉ còn chọn dạng phụ: có Tân ngữ (không có 'of') → [ to-V / V-ing ]; không có Tân ngữ → [ V3/ed ]."
    ]
  },
  {
    step: "Bước 3",
    title: "Mẹo 'Cắt râu ria' — Bỏ mọi cụm Giới từ để lộ khung thật S + V + O",
    points: [
      "Mọi cụm bắt đầu bằng Giới từ (of, in, at, on, for, with, by, during, through, across, before, after) đều là phần phụ bổ sung — tạm che hết đi!",
      "Ví dụ thật (p5_25): 'The operations department [at Harnett Industrial] is ___ modernizing its supply-chain network.' → Bỏ [at Harnett Industrial] lộ ngay khung: S + is ___ modernizing + O → kẹp giữa 'is' và 'modernizing' chốt ngay Trạng từ (progressively)!"
    ]
  },
  {
    step: "Bước 4",
    title: "Mẹo 'CHE chỗ trống' + Soi đuôi -s (Khỏi học nội/ngoại động từ, diệt lỗi lộn N vs Adv!)",
    points: [
      "CHE chỗ trống lại: bỏ đi thấy câu bị CỤT ('cần cái gì?', 'nộp cái gì?') → điền [ Danh từ ] | bỏ đi câu ĐÃ ĐỦ S + V (+ O) → điền [ Trạng từ -ly ].",
      "Soi đuôi -s ngay trước chỗ trống: ĐÃ có V chính + ngay trước chỗ trống là N số nhiều đuôi -s (requests, orders, inquiries — trừ 3 phòng ban: sales, operations, human resources) → Cụm N đã đóng sổ → gạch Danh từ, chốt [ Trạng từ -ly ]!",
      "Chỉ cần nhớ 8 Động từ 'tự đủ nghĩa' (rise/increase/grow, fall/decline, arrive, happen/occur, expire, work/operate): sau nó là Giới từ/Dấu câu → điền [ Trạng từ -ly ] (Sales rose sharply), và CẤM chọn bị động 'be + V3'!"
    ]
  }
];

const PART5_FRAMEWORKS = [
  {
    id: "fw_1", cat: "wordform",
    title: "Khung 1 — Cụm Danh từ: [Mở đầu] → (Adv) → (Adj) → [Danh từ] → [Chốt chặn]",
    freq: "78/258 câu (~30% đề — Chiếm nhiều nhất!)",
    skeleton: "[a / an / the / sở hữu / lượng từ] + (Trạng từ) + (Tính từ) + [Danh từ] + [Giới từ / Dấu câu / V chính]",
    flips: [
      "Sau chỗ trống là Giới từ / Dấu câu / V chính (hết cụm N) → [ Danh từ ] (Quy tắc 3.1)",
      "Sau chỗ trống là Danh từ → lùi 1 nấc chọn [ Tính từ ] (Quy tắc 1.1)",
      "Sau chỗ trống ĐÃ CÓ Tính từ mô tả / V3-ed / V-ing (+ N) → lùi thêm 1 nấc chọn [ Trạng từ -ly ] (Quy tắc 2.1)"
    ],
    example: "the Elmcrest branch has remained [the chain's most consistently (profitable) location] to date. (sau là N 'location' → Adj)"
  },
  {
    id: "fw_2", cat: "wordform",
    title: "Khung 2 — Khung sau 'be / Linking Verb' (CÙNG phía trước, ĐỔI 1 chữ phía sau → ĐỔI đáp án!)",
    freq: "22/258 câu (~9% đề)",
    skeleton: "S + [be / become / remain / stay / seem / appear / prove / look / feel / sound] + [ ___ ] + ...",
    flips: [
      "Sau trống (Giới từ / Dấu câu / to-V) & 4 đáp án là từ loại → [ Tính từ ] (Quy tắc 1.2)",
      "Sau ĐÃ CÓ sẵn Tính từ mô tả / V3-ed / V-ing → [ Trạng từ -ly ] (Quy tắc 1.2 & 2.1)",
      "Sau 'to be' & 4 đáp án là chia Động từ: sau CÓ Tân ngữ (Cụm N) → [ V-ing ] | sau không có Tân ngữ → [ V3/ed ] (Quy tắc 4.2)"
    ],
    example: "has been remarkably (successful) in reducing complaints (sau là 'in' → Adj) ≠ was (extensively) revised (sau có V3 'revised' → Adv)."
  },
  {
    id: "fw_3", cat: "wordform",
    title: "Khung 3 — Khung Đủ S + V (+ O) & Kẹp Động từ (Chống lộn Danh từ vs Trạng từ)",
    freq: "43/258 câu (~17% đề)",
    skeleton: "S + [ ___ ] + V chính  |  Modal/Trợ ĐT + [ ___ ] + V chính  |  S + V + (O) + [ ___ ] + Giới từ/Dấu câu",
    flips: [
      "Kẹp trước V chính (S + ___ + V) hoặc kẹp giữa Modal/Trợ ĐT & V chính → [ Trạng từ -ly ] (Quy tắc 2.2)",
      "Cuối khung ĐÃ ĐỦ S + V + O (nhất là trước có N đuôi -s) HOẶC sau 8 V tự đủ nghĩa (rise, grow, operate...) → [ Trạng từ -ly ] (Quy tắc 2.3)",
      "Sau động từ cần tân ngữ (require, offer, submit, express, gain...) mà CHE chỗ trống thấy câu CỤT → [ Danh từ ] (Quy tắc 3.2)"
    ],
    example: "can submit their checkout requests (directly) through the app. (đủ S+V+O + 'requests' đuôi -s → Adv)"
  },
  {
    id: "fw_4", cat: "verb",
    title: "Khung 4 — Khung Động từ: Chia thì vs Dạng phụ ('to' & Giới từ)",
    freq: "35/258 câu (~14% đề)",
    skeleton: "S + [V chia thì] ...  |  to + [V-bare / Adv+V-bare]  |  Giới từ + [V-ing+O / (the)+N+of]",
    flips: [
      "Câu CHƯA có V chính → [ Động từ CHIA THÌ ] (chốt thì theo từ khóa thời gian, sau once/before/if KHÔNG dùng 'will', Quy tắc 4.1)",
      "Câu ĐÃ CÓ V chính (không có từ nối) → gạch sạch V chia thì: sau có Tân ngữ (không có 'of') → [ to-V / V-ing ] | sau là Giới từ/Dấu câu → [ V3/ed ] (Quy tắc 4.3)",
      "Sau 'to' thường: chưa có V → [ V-bare ] | ĐÃ có V-bare → [ Trạng từ -ly ] | 5 ngoại lệ (look forward to, prior to, in addition to, due to, committed to) → [ N / V-ing ]",
      "Sau Giới từ (for, of, in, on, by, after, before, without): CÓ Tân ngữ → [ V-ing ] | sau là 'of'/dấu câu → [ Danh từ ] (Quy tắc 4.3)"
    ],
    example: "The store manager will contact each supplier (to confirm) the delayed shipments. (đã có 'will contact', sau có O → to-V)"
  },
  {
    id: "fw_5", cat: "connector",
    title: "Khung 5 — Khung Ghép 2 vế: Liên từ vs Giới từ & Bẫy dấu phẩy",
    freq: "40/258 câu (~16% đề)",
    skeleton: "Vế 1 (S + V) + [ Liên từ + S + V  |  Giới từ + Cụm N ]",
    flips: [
      "Sau chỗ trống có S + V → [ Liên từ ] (because, although, while, unless) | Chỉ có Cụm N / V-ing → [ Giới từ ] (due to, despite, during) (Quy tắc 6.1)",
      "Thấy 'S + V, [ ___ ] S + V' (nối qua 1 dấu phẩy) → GẠCH NGAY however / therefore / meanwhile / otherwise (chỉ đứng sau dấu chấm/chấm phẩy!)",
      "Cặp tương quan cứng (either...or, neither...nor, both...and, not only...but also, whether...or) & Giới từ cố định (eligible for, comply with...) (Quy tắc 6.2 & 6.3)"
    ],
    example: "The lobby elevators will be unavailable this weekend (because) the maintenance crew must replace cables. (sau có S+V → Liên từ)"
  },
  {
    id: "fw_6", cat: "connector",
    title: "Khung 6 — Khung Mệnh đề quan hệ (Nối thông tin bổ nghĩa cho Danh từ)",
    freq: "11/258 câu (~4% đề)",
    skeleton: "Danh từ (Người / Vật / Nơi chốn) + [ who / which / whose / where ] + ...",
    flips: [
      "Sau là Động từ (thiếu S): Người → [ who ] | Vật → [ which ]",
      "Sau là Danh từ trơ KHÔNG có a/an/the → chốt 3 giây [ whose ]",
      "Sau Nơi chốn + Mệnh đề S + V đầy đủ → [ where ] | CẤM chọn 'that' sau dấu phẩy (,) hoặc sau Giới từ! (Quy tắc 5.3)"
    ],
    example: "Attendees (who) register before noon will receive a printed name badge. (Người + V 'register' → who)"
  },
  {
    id: "fw_7", cat: "verb",
    title: "Khung 7 — Khung Mở đầu đặc biệt (Ăn điểm chắc chắn trong 3 giây!)",
    freq: "8/258 câu (~3% đề)",
    skeleton: "[ Trạng từ -ly ], S + V ...  |  (Please / Do not / Always) + [ V-bare ] + Tân ngữ",
    flips: [
      "Ngay đầu câu + dấu phẩy (,) phía sau → chốt [ Trạng từ -ly ] (Quy tắc 2.4)",
      "Đầu câu (hoặc sau Please / Always / Do not / Never), KHÔNG có Chủ ngữ, sau là Tân ngữ → chốt [ V-bare ] (Quy tắc 4.4)"
    ],
    example: "(Recently), Meridian Logistics expanded its fleet.  |  Please (submit) your signed receipts by Thursday."
  },
  {
    id: "fw_8", cat: "connector",
    title: "Khung 8 — Khung Cấu trúc cố định: make/keep/find + O + Adj, So sánh & Đại từ/Lượng từ",
    freq: "34/258 câu (~13% đề)",
    skeleton: "make/keep/find/consider/leave + O + [Adj]  |  Đại từ 4 cột / -self  |  Lượng từ",
    flips: [
      "Bộ 5 động từ (make, keep, find, consider, leave) + O + [ Tính từ ] — và bị động be made/kept/found/considered/left + [ Tính từ ] (Quy tắc 1.3)",
      "Đại từ 4 cột: Trước V → S | Sau V/Giới từ → O | Trước N → Sở hữu | Đứng 1 mình → Đại từ sở hữu; sau 'by' → -self/-selves (Quy tắc 5.1 & 5.2)",
      "Lượng từ bẫy: another + N ít | other + N nhiều | others (1 mình) | One of the + N nhiều + V ÍT | Most + N ≠ Almost all + N (Quy tắc 5.4)"
    ],
    example: "Self-checkout terminals make it far (easier) for shoppers.  |  One of the printers (is) missing."
  }
];

if (typeof module !== 'undefined') module.exports = { groupTheories, PART5_SENTENCE_STEPS, PART5_FRAMEWORKS };
if (typeof window !== 'undefined') {
  window.THEORIES_CORE = groupTheories;
  window.THEORIES_P5 = groupTheories;
  window.PART5_SENTENCE_STEPS = PART5_SENTENCE_STEPS;
  window.PART5_FRAMEWORKS = PART5_FRAMEWORKS;
}
