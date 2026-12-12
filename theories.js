const groupTheories = {
  g0: {
    group: "Nhóm 0: Mẹo kẹp ranh giới Cụm danh từ (Dùng chung Nhóm 1, 2 & 3)",
    rule: "Quy tắc 0 — Mẹo kẹp ranh giới Cụm danh từ & Ký hiệu dùng chung",
    theory:
      "🔑 Chốt nhanh: [Mở đầu bên trái] + (Trạng từ) + (Tính từ) + [Từ cuối = Danh từ chính] + [Chốt chặn bên phải] — thiếu mắt xích nào điền đúng từ loại đó (3.1 Danh từ | 1.1 Tính từ | 2.1 Trạng từ)!\n" +
      "📌 Ký hiệu dùng chung: S = Chủ ngữ | V = Động từ | O = Tân ngữ (người/vật nhận hành động ngay sau V) | N = Danh từ | Adj = Tính từ | Adv = Trạng từ | V-bare = Động từ nguyên mẫu (không thêm -s/-ed/-ing) | V2/ed = Quá khứ cột 2 hoặc thêm -ed | V3/ed = Động từ cột 3 hoặc thêm -ed.\n" +
      "● 6 Nhóm MỞ ĐẦU bên trái (học trước nhóm cốt lõi 450+):\n" +
      "  1. Mạo từ: a, an, the — VD: the annual budget.\n" +
      "  2. Sở hữu: my, your, his, her, its, our, their & sở hữu cách 's — VD: the company's headquarters.\n" +
      "  3. Từ chỉ định: this, that, these, those — VD: these quarterly reports.\n" +
      "  4. Lượng từ & Số đếm: many, some, any, several, each, every, no, all, most, another, other, two, three — VD: several qualified applicants.\n" +
      "  5. Giới từ cốt lõi: for, in, on, at, of, with, to, by, from, during, upon — VD: upon arrival / during the meeting. (Lưu ý: nếu ngay sau chỗ trống có sẵn 1 Cụm Danh từ đứng liền, không có 'of' → chọn V-ing, VD: for [reviewing] the contract ≠ for the [review] of the contract — xem 4.3.)\n" +
      "  6. 'there + be' hoặc Động từ đọc lên phải hỏi \"làm CÁI GÌ?\" (require = yêu cầu, provide = cung cấp, offer, receive, complete, announce, develop, submit = nộp, gain, express, schedule) — VD: there is a slight delay / require managerial approval.\n" +
      "● 5 Nhóm CHỐT CHẶN bên phải:\n" +
      "  1. Giới từ (for, to, in, of, on, at, with, by, from) — VD: the [approval] [of] the board.\n" +
      "  2. Dấu câu (. , ; : ! ?) — VD: We need a reliable [supplier].\n" +
      "  3. Liên từ (and, or, but, so, because, although, while, if, before, after, that) — VD: high [quality] [and] low cost.\n" +
      "  4. Đại từ quan hệ (who, whom, which, that, whose, where, when) — VD: the [branch] [where] she works.\n" +
      "  5. Động từ của câu (is/are/was/were, will/can/must/should, has/have/had, hoặc động từ chia theo thì) — VD: our new [policy] [will] take effect.\n" +
      "● Ví dụ kẹp thực chiến:\n" +
      "  • [The company's] annual financial [report] [will be] distributed → N chính = 'report'.\n" +
      "  • We need [several] experienced [technicians] [for] the project → N chính = 'technicians'.\n" +
      "⚠️ Bẫy tưởng thiếu Danh từ nhưng thực ra đã đủ rồi (hay lộn Danh từ vs Trạng từ — xem thêm 2.3):\n" +
      "  • Mẹo 1 (Lấy tay CHE chỗ trống): Che đi thấy câu bị CỤT nghĩa, phải hỏi \"cái gì?\" (VD: submit their [ ___ ] through → nộp cái gì?) → thiếu [ Danh từ ] (requests) | Che đi thấy câu ĐÃ ĐỦ Ý rồi (VD: submit their checkout requests [ ___ ] through → nộp yêu cầu qua app) → chốt [ Trạng từ -ly ] (directly).\n" +
      "  • Mẹo 2 (Nhìn đuôi -s ngay trước chỗ trống): Nếu câu ĐÃ có Động từ chính, mà ngay trước chỗ trống là Danh từ số nhiều có -s (requests, reports, orders...) → cụm Danh từ đã hết chỗ rồi (không ghép thêm Danh từ phía sau nữa) → gạch Danh từ, chốt [ Trạng từ -ly ]!\n" +
      "  ↳ 2 ngoại lệ của Mẹo 2: (a) 3 tên phòng ban sales / operations / human resources vẫn ghép tiếp Danh từ được (VD: sales manager); (b) dấu nháy sở hữu s' (VD: customers' inquiries) là dấu hiệu MỞ ĐẦU nên vẫn điền Danh từ. (Và nếu cả câu CHƯA có Động từ chính → phải điền Động từ chính.)"
  },
  g1_1: {
    group: "Nhóm 1: Tính từ (Adjectives) & So sánh",
    rule: "Quy tắc 1.1 — Đứng trước Danh từ là Tính từ (Gồm bẫy -ed vs -ing, -ly & -al)",
    theory:
      "🔑 Chốt nhanh: [Mở đầu Cụm N] + (Trạng từ) + [ Tính từ ] + Danh từ. Có cả Tính từ gốc & dạng -ed/-ing → LUÔN chọn Tính từ gốc! (Lưu ý: nếu sau chỗ trống ĐÃ CÓ sẵn Tính từ / V3/ed / V-ing → chọn Trạng từ, xem Quy tắc 2.1.)\n" +
      "● Đuôi Tính từ chuẩn 450+:\n" +
      "  • -ive (productive, innovative, competitive) | -al (seasonal, financial, confidential)\n" +
      "  • -able / -ible (profitable, reliable, eligible) | -ous (spacious, various, numerous)\n" +
      "  • -ic (specific, automatic) | -ful / -less (successful, wireless, seamless)\n" +
      "  • -ant / -ent (significant, efficient) | -ary / -ory (temporary, mandatory)\n" +
      "● Ưu tiên Tính từ gốc: Thấy cả Tính từ gốc (-ive, -al, -able, -ful, -ous) và Động từ thêm -ed/-ing → chọn Tính từ gốc.\n" +
      "  • VD: an attractive offer / an innovative design / a competitive price (loại attracting / innovated / competing).\n" +
      "⚠️ Bẫy #1 — Chọn đuôi -ed hay -ing trước Danh từ (đừng học vẹt \"vật = -ed\" hay \"vật = -ing\" vì dễ sai!):\n" +
      "  • Chọn [ V3/ed ] (Bị tác động / Đã làm xong / Cảm xúc người): giấy tờ, sản phẩm, quy định hoặc Người.\n" +
      "    VD: attached file, updated schedule, limited time, required documents, installed machines, restricted access, satisfied customers, experienced staff.\n" +
      "  • Chọn [ V-ing ] (Tự diễn ra / Đang tăng-giảm / Mang tính chất gây cảm giác đó / Chỉ công dụng): sự kiện, số liệu/xu hướng, công ty, công việc, loại hình.\n" +
      "    VD: upcoming event, rising costs, growing demand, leading company, existing clients, challenging task, manufacturing plant, parking restrictions.\n" +
      "⚠️ Bẫy #2 — Tính từ đuôi -ly & ngoại lệ 'former' (đứng trước N là TÍNH TỪ):\n" +
      "  • timely (in a timely manner), costly (costly repairs), friendly (friendly staff), likely (a likely outcome), daily / weekly / monthly / quarterly (a monthly report), former (cựu/trước đây — VD: former director, KHÔNG phải danh từ đuôi -er!).\n" +
      "⚠️ Bẫy #3 — Danh từ đuôi -al (nhìn tưởng Tính từ): approval, proposal, renewal, arrival, removal — VD: written approval / automatic renewal (xem Quy tắc 3.1).\n" +
      "● Mẹo loại trừ 450: Tính từ không bao giờ chia số nhiều thêm -s / -es (trừ đuôi tính từ -ous như famous, various và đuôi -less như wireless, seamless)."
  },
  g1_2: {
    group: "Nhóm 1: Tính từ (Adjectives) & So sánh",
    rule: "Quy tắc 1.2 — Sau Động từ nối (Linking Verbs) là Tính từ",
    theory:
      "🔑 Chốt nhanh: Sau be / Động từ nối (nhóm từ giống dấu '=', nối Chủ ngữ với đặc điểm của nó) LUÔN soi ngay phía sau — CHƯA có Adj / V3/ed / V-ing (sau là Giới từ / Dấu câu / to + V-bare) → [ Tính từ ] | ĐÃ CÓ sẵn Adj / V3/ed / V-ing → [ Trạng từ -ly ] (Quy tắc 2.1)!\n" +
      "● Đối chiếu 3 nhánh sau be / Động từ nối (thống nhất 100% với Quy tắc 2.1 & 4.2):\n" +
      "  1. Sau là Giới từ / Dấu câu / to + V-bare (trống) → [ Tính từ ] — VD: has been successful in reducing complaints / Prices remain competitive / is likely to increase.\n" +
      "  2. Sau ĐÃ CÓ sẵn Adj / V3/ed / V-ing → [ Trạng từ -ly ] — VD: became remarkably popular / is widely considered / is currently reviewing.\n" +
      "  3. Nếu 4 đáp án là chia Động từ sau 'to be' → có Cụm Danh từ ngay sau chọn [ V-ing ], không có chọn [ V3/ed ] (xem Quy tắc 4.2).\n" +
      "● 8 Động từ nối LÕI 450+ (ra 90% đề thi):\n" +
      "  • be (am/is/are/was/were/been) — VD: The training has been successful.\n" +
      "  • become (trở nên) — VD: Mobile banking has become popular.\n" +
      "  • remain / stay (vẫn duy trì) — VD: Prices remain competitive / Units stayed operational.\n" +
      "  • seem / appear (có vẻ / dường như) — VD: Customers seemed pleased / The outlook appears favorable.\n" +
      "  • prove (chứng tỏ là) — VD: The guide has proven valuable.\n" +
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
      "🔑 Chốt nhanh: make (làm cho) / keep (giữ cho) / find (thấy rằng) / consider (coi là) / leave (để lại trong tình trạng) + O + [ Tính từ ] (và bị động: be made / be kept / be found / be considered / be left + [ Tính từ ]).\n" +
      "● Chủ động & Bị động nhóm 5 từ cốt lõi:\n" +
      "  • Chủ động — VD: make it easier / keep employees informed / find the manual helpful (thấy cuốn hướng dẫn hữu ích) / consider the plan feasible / leave the door unlocked.\n" +
      "  • Bị động (áp dụng cho CẢ 5 TỪ) — VD: be made accessible / be kept confidential / be found defective / be considered essential / be left unattended.\n" +
      "● 3 Dạng So sánh ăn điểm nhanh (từ ngắn 1 âm tiết thêm -er/-est; từ dài dùng more/most):\n" +
      "  • So sánh hơn (có 'than' / 2 đối tượng): [ Adj-er ] hoặc [ more + Adj ] (+ than). Nhấn mạnh bằng: much / far / even — VD: far easier, quicker than, more efficient than.\n" +
      "  • So sánh nhất (3+ đối tượng / in / of / among / to date = tính đến nay): the / sở hữu + [ most + Adj / Adj-est ] — VD: its most innovative feature / the fastest route.\n" +
      "  • So sánh bằng: as + [ Adj / Adv NGUYÊN MẪU ] + as (loại -er, more, most) — VD: as reliable as / as quickly as possible.\n" +
      "● 5 So sánh bất quy tắc (kèm ví dụ):\n" +
      "  • good/well → better → best (VD: performs better than last year / the best candidate)\n" +
      "  • bad → worse → worst (VD: worse delays) | much/many → more → most (VD: more orders)\n" +
      "  • little → less → least (VD: less time / the least expensive) | far → further → furthest (VD: for further details)."
  },
  g2_1: {
    group: "Nhóm 2: Trạng từ (Adverbs — Đuôi -ly)",
    rule: "Quy tắc 2.1 — Đứng trước Tính từ hoặc V3/ed / V-ing",
    theory:
      "🔑 Chốt nhanh: [Mở đầu Cụm N] hoặc [be / Động từ nối] + [ Trạng từ (-ly) ] + Tính từ / V3/ed / V-ing!\n" +
      "● Đối chiếu nhanh với Quy tắc 1.1 & 1.2 (chỉ đổi 1 chữ phía sau → đổi từ loại):\n" +
      "  • Sau chỗ trống là Danh từ → [ Tính từ ] (1.1) | Sau be/Động từ nối là Giới từ / Dấu câu / to + V-bare (chưa có Adj/V3/ed/V-ing) → [ Tính từ ] (1.2).\n" +
      "  • Sau chỗ trống ĐÃ CÓ sẵn Tính từ / V3/ed / V-ing → chốt [ Trạng từ (-ly) ] (2.1)!\n" +
      "● 3 Vị trí chuẩn 450+ (khoảng 90% chọn đuôi -ly):\n" +
      "  • Trước Tính từ — VD: a surprisingly affordable plan / became remarkably popular / fairly straightforward.\n" +
      "  • Trước V3/ed — VD: competitively priced lunch boxes / is widely considered / newly hired staff.\n" +
      "  • Trước V-ing sau 'to be' — VD: is currently reviewing the contract / are actively seeking.\n" +
      "⚠️ Biết thêm 550+ — Ngoại lệ Adj + Adj + N:\n" +
      "  • Nếu tính từ sau chỗ trống là Tính từ chỉ thời gian / loại hình (daily, weekly, monthly, annual, local, financial — coi 'monthly rate = mức giá hằng tháng' là 1 cụm dính liền) → chọn [ Tính từ ].\n" +
      "  • VD: a competitive monthly rate (chọn Adj) ≠ a competitively priced rate (chọn Adv trước V3/ed)."
  },
  g2_2: {
    group: "Nhóm 2: Trạng từ (Adverbs — Đuôi -ly)",
    rule: "Quy tắc 2.2 — Đứng cạnh hoặc xen giữa Động từ (Gồm bẫy to + Adv + V)",
    theory:
      "🔑 Chốt nhanh: Kẹp giữa Trợ động từ & Động từ chính → [ Trạng từ (-ly) ]. Sau 'to' ĐÃ CÓ V-bare → điền [ Trạng từ (-ly) ]!\n" +
      "● 2 Vị trí kẹp Động từ kinh điển:\n" +
      "  • Trợ động từ / Modal (be / will / can / must / has / have) + [ Adv ] + V chính.\n" +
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
      "🔑 Chốt nhanh: Vế câu đã đủ ý (đủ S + V + O, hoặc đã có sẵn bị động be + V3/ed — lấy tay CHE chỗ trống đi câu vẫn trọn nghĩa) → chốt [ Trạng từ (-ly) ].\n" +
      "● 4 Mẫu đuôi câu hay ra nhất:\n" +
      "  • Sau 6 nhóm Động từ 'tự đủ nghĩa' (đứng 1 mình đã rõ ý, không cần danh từ phía sau: tăng rise/increase/grow, giảm fall/decline, đến arrive, xảy ra happen/occur, hết hạn expire, hoạt động work/operate) + [ Adv ] — VD: The new printers operate reliably / Sales rose sharply (nhóm này cũng KHÔNG chia bị động be + V3/ed, xem 4.2).\n" +
      "  • S + V + O (đã đủ) + [ Adv ] — VD: Representatives handle inquiries professionally.\n" +
      "  • Bị động (be + V3/ed) + [ Adv ] — VD: Every application is evaluated carefully.\n" +
      "  • Cấu trúc nhờ/cho làm gì (have / get + vật + V3/ed) + [ Adv ] — VD: have your cards printed promptly (cho thẻ của bạn được in nhanh chóng).\n" +
      "⚠️ 2 Phép thử 2 giây chống lộn Danh từ vs Trạng từ (KHÔNG cần dịch hết cả câu):\n" +
      "  • Test 1 (CHE chỗ trống): Bỏ đi thấy câu CỤT ('cần cái gì?', 'nộp cái gì?') → [ Danh từ ] (3.2 — VD: submit their [ requests ] through) | Bỏ đi câu ĐÃ ĐỦ Ý → [ Trạng từ -ly ] (VD: submit their checkout requests [ directly ] through).\n" +
      "  • Test 2 (Soi đuôi -s trước chỗ trống): Câu ĐÃ có V chính + ngay trước chỗ trống là N số nhiều có -s (requests, inquiries, reports — trừ 3 phòng ban: sales / operations / human resources; và nhớ sở hữu cách s' như customers' là MỞ ĐẦU cụm N) → cụm N đã hết chỗ (không ghép thêm Danh từ phía sau) → gạch Danh từ, chọn [ Trạng từ -ly ]! (Nếu CHƯA có V chính → điền Động từ chính.)\n" +
      "⚠️ Bẫy Trạng từ bất quy tắc (KHÔNG có -ly hoặc đổi nghĩa khi thêm -ly):\n" +
      "  • well (trạng từ của good — VD: performs well) | fast (KHÔNG có 'fastly' — VD: runs fast).\n" +
      "  • near (gần) ≠ nearly (gần như — VD: nearly 4,000 systems / nearly caused) | short (ngắn) ≠ shortly (sắp sửa — VD: will be e-mailed shortly).\n" +
      "  • hard (chăm chỉ — VD: work hard) ≠ hardly (hầu như không) | late (muộn) ≠ lately (gần đây) | high (cao) ≠ highly (rất, đánh giá cao)."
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
      "🔑 Chốt nhanh: [Mở đầu Cụm N] + (Trạng từ) + (Tính từ) + [ Danh từ ] + [Chốt chặn: of / Giới từ / Dấu câu / V chính]. Danh từ đếm được số ít KHÔNG đứng trơ 1 mình (phải có a/an/the/sở hữu phía trước, hoặc thêm -s — ❌ need computer → ✅ need a computer / computers). (Lưu ý: sau Giới từ mà có Cụm Danh từ đứng liền không có 'of' → chọn V-ing, VD: for [reviewing] the contract — xem 4.3.)\n" +
      "● Đuôi Danh từ chuẩn (kèm từ mẫu):\n" +
      "  • Vật / Khái niệm: -tion (production), -sion (decision), -ment (agreement), -ance (performance), -ence (conference), -ty/-ity (quality, safety), -ness (awareness), -sis (analysis), -ship (partnership).\n" +
      "  • Chỉ Người: -er (manager), -or (operator), -ist (specialist), -ant (applicant), -ent (client), -ee (employee).\n" +
      "⚠️ Bẫy #1 — 5 DANH TỪ đuôi -al (nhìn tưởng Tính từ, ETS ra cực đều):\n" +
      "  • approval (sự phê duyệt) | proposal (đề xuất) | renewal (gia hạn) | arrival (sự đến) | removal (loại bỏ).\n" +
      "  • VD: written approval / detailed proposal / automatic renewal / upon arrival / the removal of old cabling.\n" +
      "⚠️ Bẫy #2 — 4 Danh từ đuôi -ive hay gặp:\n" +
      "  • representative (a sales representative) | executive (senior executives) | objective (our main objective) | alternative (a viable alternative).\n" +
      "⚠️ Bẫy #3 (Cực hay ra ETS 2026) — Phân biệt N Chỉ NGƯỜI vs N Chỉ VẬT/KHÁI NIỆM & N đếm được số ít KHÔNG đứng trơ 1 mình:\n" +
      "  • Cùng gốc từ có cả Người (-er/-or) & Vật/Sự việc → đối chiếu ngữ cảnh/động từ (VD: supplier ≠ supply | reviewer ≠ review | producer ≠ productivity | inquirers ≠ inquiries | copier ≠ copies).\n" +
      "  • Trước chỗ trống KHÔNG có a/an/the/sở hữu (hoặc V chia số nhiều) → LOẠI Danh từ đếm được số ít trơ trọi, chọn [ N số nhiều -s ] hoặc [ N không đếm được ] — VD: unlimited transfers / holding auditions / parking restrictions have been... / Production (loại Product trơ).\n" +
      "● Danh từ ghép (N + N): Trước Danh từ chính nhưng 4 đáp án không có Tính từ phù hợp → chọn thêm 1 Danh từ ghép trước nó.\n" +
      "  • VD: maintenance schedule (lịch bảo trì), application form (đơn đăng ký), safety regulations."
  },
  g3_2: {
    group: "Nhóm 3: Danh từ (Nouns)",
    rule: "Quy tắc 3.2 — 4 Vị trí Danh từ (không có a/an/the sát trước) & Danh từ không đếm được",
    theory:
      "🔑 Chốt nhanh: 4 vị trí Danh từ không có a/an/the sát trước + Danh từ KHÔNG ĐẾM ĐƯỢC không dùng a/an, không thêm -s!\n" +
      "● 4 Vị trí nhận diện nhanh (KHÔNG cần dịch hết cả câu):\n" +
      "  1. Sau Động từ đọc lên phải hỏi \"làm CÁI GÌ?\" (require, provide, offer, receive, complete, submit, gain, express, schedule, develop, announce) — CHE chỗ trống đi thấy câu CỤT ('cần cái gì?', 'bày tỏ cái gì?') → [ Danh từ ] — VD: express confidence, schedule deliveries, gain experience. (Nếu câu đã ĐỦ Ý hoặc thuộc 6 nhóm động từ tự đủ nghĩa như rise/grow/operate → chọn Trạng từ, xem 2.3.)\n" +
      "  2. Sau Lượng từ: every / each + [ N số ít ] (VD: every applicant, each room) | numerous / several / many / all + [ N số nhiều ] (VD: several clients, numerous complaints).\n" +
      "  3. Đầu câu làm Chủ ngữ trước V chính — VD: Comfort is a top priority.\n" +
      "  4. Song song N + and / or + N — VD: speed and reliability / time or money.\n" +
      "⚠️ 6 Danh từ KHÔNG ĐẾM ĐƯỢC vàng 450+ (LOẠI ngay đuôi -s, động từ chia SỐ ÍT):\n" +
      "  • information, equipment, furniture, advice, feedback, luggage (lưu ý: 'staff' cũng không thêm -s, nhưng thường chia V số nhiều như 'staff receive').\n" +
      "  • Biết thêm 550+: merchandise, access, funding, research, software, progress, maintenance.\n" +
      "  • VD: All equipment is ready (loại equipments) / additional information / valuable advice / customer feedback / office furniture / carry-on luggage."
  },
  g4_1: {
    group: "Nhóm 4: Động từ — Chia thì, Thể bị động & Dạng động từ",
    rule: "Quy tắc 4.1 — Chia thì cơ bản, Hiện tại tiếp diễn & Chia Động từ Số ít / Số nhiều theo Chủ ngữ",
    theory:
      "🔑 Chốt nhanh: Luật 1 vế câu = 1 Động từ chia thì! Bắt từ khóa thời gian để chốt Thì; khi nói về tương lai, sau before/after/once/when/if KHÔNG dùng 'will'; đầu câu là V-ing → V luôn chia SỐ ÍT!\n" +
      "● Bước 0 (Bắt buộc trước mọi câu Động từ) — Đếm xem câu ĐÃ CÓ Động từ chính chưa (Động từ chia thì = động từ chính báo thời gian như V-s, V-ed, is/are V-ing, will V, has V3/ed; còn 'to + V-bare' và 'V-ing' đứng 1 mình KHÔNG làm động từ chính được):\n" +
      "  • CHƯA có V chính → bắt buộc chọn [ Động từ CHIA THÌ ] (gạch ngay 'to + V-bare' và 'V-ing' đứng trơ 1 mình) — VD: The manager [ reviewed ] the draft.\n" +
      "  • ĐÃ có V chính rồi (và không có từ nối and / because / although / who / which...) → GẠCH SẠCH mọi V chia thì! Chọn dạng phụ (xem Quy tắc 4.3) — VD: will contact each supplier [ to confirm ] the shipments.\n" +
      "● 6 Thì cốt lõi 450+:\n" +
      "  1. Hiện tại đơn (Chủ ngữ số ít → V-s/es | Chủ ngữ số nhiều → V-bare): every day/week, regularly, usually, annually — VD: posts updates weekly.\n" +
      "  2. Hiện tại tiếp diễn (am/is/are + V-ing): currently, now, at the moment, right now (hoặc chỉ lịch trình tương lai đã lên kế hoạch khi không có 'will' — VD: is representing the hospital at next weekend's fair).\n" +
      "  3. Quá khứ đơn (V2/ed = quá khứ cột 2 hoặc thêm -ed): yesterday, last week/Saturday, ago, this morning, in 2022 — VD: hosted a seminar last month.\n" +
      "  4. Tương lai đơn (will + V-bare): tomorrow, next week/month, soon, upcoming — VD: will update next week.\n" +
      "  5. Khi nói về tương lai, sau before / after / once / when / until / if → KHÔNG dùng 'will', chia [ Hiện tại đơn ] — VD: Once the shipment arrives / If the budget allows / before the contract expires.\n" +
      "  6. Hiện tại hoàn thành (has/have + V3/ed): since + mốc thời gian / Quá khứ đơn (since Monday / since 2020), for + khoảng thời gian (for 3 years), over/in the past, recently, already — VD: has inspected the site since Monday.\n" +
      "  • Biết thêm 550+ (Quá khứ hoàn thành): By the time + Quá khứ đơn → [ had + V3/ed ] — VD: By the time he arrived, crews had replaced it.\n" +
      "⚠️ 3 Bẫy Chia Số ít / Số nhiều theo Chủ ngữ cực hay ra:\n" +
      "  • Bẫy #1 (Giới từ chen giữa): N1 + of / in / at / with + N2 + [ V ] → chia theo N1 — VD: The list of technicians is posted.\n" +
      "  • Bẫy #2 (V-ing làm chủ ngữ): V-ing + (N số nhiều) + [ V SỐ ÍT ] — VD: Attending these workshops is mandatory.\n" +
      "  • Bẫy #3: The number of + N nhiều + [ V SỐ ÍT ] ≠ A number of + N nhiều + [ V SỐ NHIỀU ] — VD: The number of applicants IS rising ≠ A number of applicants ARE waiting."
  },
  g4_2: {
    group: "Nhóm 4: Động từ — Chia thì, Thể bị động & Dạng động từ",
    rule: "Quy tắc 4.2 — Sau to be: Thể Bị động (V3/ed) vs Chủ động tiếp diễn (V-ing)",
    theory:
      "🔑 Chốt nhanh: Sau to be PHẢI soi ngay phía sau — 4 đáp án chia Động từ: CÓ Cụm Danh từ ngay sau (người/vật nhận hành động) → [ V-ing ] (đang làm gì) | KHÔNG có Cụm Danh từ (chỉ thấy Giới từ / Trạng từ / Dấu câu) → [ V3/ed ] (được/bị làm gì)! (Nếu 4 đáp án là từ loại N/Adj/Adv: chưa có Adj/V3/ed/V-ing → Tính từ 1.2; ĐÃ có sẵn → Trạng từ 2.1.)\n" +
      "● Đối chiếu 2 vế chia Động từ sau to be:\n" +
      "  1. Chủ động tiếp diễn: to be + [ V-ing ] + Cụm Danh từ.\n" +
      "     • VD: is reviewing the revised contract / will be hosting a seminar / are expanding their sections.\n" +
      "  2. Thể Bị động: to be + [ V3/ed ] + Giới từ (by, in, to, at, for, on) / Trạng từ / Dấu câu.\n" +
      "     • VD: is reviewed by the committee / are reflected in the totals / will be shipped promptly.\n" +
      "● Mẹo phụ: Chủ ngữ là đồ vật / báo cáo / quy định + sau chỗ trống không có Cụm Danh từ → ưu tiên Bị động.\n" +
      "⚠️ Mẹo 6 nhóm Động từ 'tự đủ nghĩa' KHÔNG BAO GIỜ chia bị động (tăng rise/increase/grow, giảm fall/decline, đến arrive, xảy ra happen/occur, hết hạn expire, hoạt động work/operate):\n" +
      "  • Hành động tự diễn ra/vận hành → LOẠI ngay 'be + V3/ed' (và sau nó thường đi với Trạng từ -ly, xem 2.3) — VD: Interest has grown steadily (LOẠI has been grown) / The voucher expires on May 31 / An error occurred."
  },
  g4_3: {
    group: "Nhóm 4: Động từ — Chia thì, Thể bị động & Dạng động từ",
    rule: "Quy tắc 4.3 — Dạng Động từ (Modal, to + V-bare, Ngoại lệ to & Bẫy Giới từ + V-ing vs Danh từ)",
    theory:
      "🔑 Chốt nhanh: Modal (can/will/must/should) + [ V-bare ] | to + [ V-bare ] (trừ 5 cụm ngoại lệ to + N/V-ing) | Giới từ + [ V-ing ] + Cụm Danh từ ≠ Giới từ + (the) + [ Danh từ gốc ] + Giới từ / Dấu câu.\n" +
      "● 1. Sau Modal (can, could, will, would, should, must, may) → [ V-bare ] — VD: must submit, will notify, can access.\n" +
      "● 2. Sau 'to' & Nhóm Động từ kéo [ to + V-bare ] / bị động [ to be + V3/ed ] (ra cực dày ETS 2026!):\n" +
      "  • Sau 'to' thường (chưa có V-bare phía sau) → [ V-bare ] (nếu ĐÃ có V-bare thì điền Trạng từ — VD: to quickly finish, Quy tắc 2.2).\n" +
      "  • Nhóm động từ hay kéo theo [ to + V-bare ] (dù đứng trực tiếp, có người/vật chen giữa, hay ở thể bị động): prefer, promise, decide (hoặc decide + what/which/how + to + V-bare), allow, ask, cause, require, expect — VD: prefers to commute / allows customers to place / are asked to respect / decide which printer to buy.\n" +
      "  • Dạng bị động sau 'to' [ to be + V3/ed ] (= được/bị làm gì — chọn khi phía sau có 'by' hoặc không có Cụm Danh từ) — VD: cause small businesses to be forgotten by their customers.\n" +
      "⚠️ Bẫy #1 — 5 Ngoại lệ vàng 'to' là Giới từ (+ [ Danh từ / V-ing ]):\n" +
      "  • look forward to (mong đợi — VD: look forward to meeting you)\n" +
      "  • prior to (trước khi — VD: prior to receiving access)\n" +
      "  • in addition to (ngoài ra — VD: in addition to updating the site)\n" +
      "  • due to (do, bởi vì — VD: due to construction)\n" +
      "  • be dedicated / committed to (cam kết — VD: committed to providing top service)\n" +
      "⚠️ Bẫy #2 — Sau Giới từ (for, of, in, on, by, after, before, without): V-ing vs Danh từ gốc:\n" +
      "  • Giới từ + [ V-ing ] + Cụm Danh từ — VD: responsible for reviewing the contract.\n" +
      "  • Giới từ + (a/an/the/sở hữu) + [ Danh từ gốc ] + Giới từ khác / Dấu câu — VD: for the review of the contract.\n" +
      "● 3. 4 Động từ hay ra theo sau bởi [ V-ing ]: consider, recommend, suggest, avoid — VD: consider expanding / recommend booking early / suggest revising the draft / avoid making errors.\n" +
      "⚠️ Bẫy #3 — Câu ĐÃ CÓ V chính rồi (Luật 1 vế câu = 1 V chia thì — KHÔNG có từ nối):\n" +
      "  • GẠCH NGAY mọi đáp án chia thì (V-s, V-ed, had V3/ed, will V)! Rồi soi ngay SAU chỗ trống:\n" +
      "  • Sau là Cụm Danh từ đứng liền → chọn [ to + V-bare ] (= để làm gì) hoặc [ V-ing ] (đứng sau danh từ chỉ người/vật đang tự làm) — VD: will contact each supplier [ to confirm ] the delayed shipments (= để xác nhận; gạch Danh từ 'confirmation' vì thiếu 'of'!).\n" +
      "  • Sau là by / in / on / at / dấu câu (không có Cụm Danh từ) → chọn [ V3/ed ] (= được/bị làm gì, dạng lược bỏ 'which is/was') — VD: the report [ submitted ] by Ms. Park (= báo cáo được nộp bởi cô Park).\n" +
      "  • Lưu ý: Nếu trước là 'the / a / Giới từ' và sau là 'of + Danh từ' → chọn [ Danh từ ] — VD: the [ confirmation ] of the order (KHÔNG phải V3/ed!)."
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
      "● Mẹo loại trừ: Loại ngay V-s, V-ed, V-ing, to + V-bare, Danh từ."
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
      "🔑 Chốt nhanh: Người + [ who / that ] + V | Vật + [ which / that ] + V | [ whose ] + N không mạo từ | Nơi chốn + [ where ] + Chủ ngữ + Động từ.\n" +
      "● 5 Từ quan hệ cốt lõi 450+:\n" +
      "  • [ who ] + Động từ (chỉ người làm chủ ngữ) — VD: staff members who attend the session.\n" +
      "  • [ which ] + Động từ (dùng cho vật, hoặc nơi chốn khi ngay sau chỗ trống là Động từ luôn) — VD: the branch which employs 50 people.\n" +
      "  • [ that ] + Động từ (thay ĐƯỢC cho cả Người & Vật khi KHÔNG có dấu phẩy và KHÔNG có giới từ ngay trước!) — VD: a one-year warranty that includes free repair.\n" +
      "  • [ whose ] + Danh từ không có a/an/the (nghĩa là \"của...\", chốt nhanh 5 giây!) — VD: employees whose badges have expired (nhân viên mà thẻ của họ đã hết hạn).\n" +
      "  • [ where ] + Chủ ngữ + Động từ (dùng sau nơi chốn khi ngay sau chỗ trống đã có sẵn Chủ ngữ riêng) — VD: the branch where she works.\n" +
      "  • Biết thêm 550+: Giới từ + [ which / whom ] (VD: at 6:00 P.M., after which attendees may ask questions / with whom we met).\n" +
      "⚠️ Khi nào CẤM chọn 'that' (chỉ 2 trường hợp duy nhất):\n" +
      "  • KHÔNG chọn 'that' sau dấu phẩy (,) → chọn [ which ] (vật) hoặc [ who ] (người) — VD: the report, which was updated... / Ms. Lee, who leads HR...\n" +
      "  • KHÔNG chọn 'that' ngay sau Giới từ — VD: the room in which we met / after which attendees..."
  },
  g5_4: {
    group: "Nhóm 5: Đại từ, Đại từ quan hệ & Lượng từ",
    rule: "Quy tắc 5.4 — Lượng từ cơ bản & Bộ lượng từ bẫy ETS",
    theory:
      "🔑 Chốt nhanh: Trước CON SỐ / 'all' → [ nearly / almost / roughly / around / up to ] | [ those who + V nhiều ] ≠ [ Anyone who + V ít ] | [ neither ] (2) ≠ [ one ] (3+).\n" +
      "● ⭐ Ăn điểm 3 giây (Đặc sản ETS 2026 — 6 lần/10 đề): Từ ước lượng ngay trước CON SỐ hoặc 'all':\n" +
      "  • [ nearly / almost / roughly / around / up to ] + Con số / all — VD: roughly €5,000 / Almost 4,000 systems / up to five files / nearly all of the sales / end around 4:00 P.M.\n" +
      "● ⭐ Cặp đại từ hay ra ETS 2026 (dễ ăn điểm 450+):\n" +
      "  • [ those who ] + V SỐ NHIỀU (những người mà — VD: for those who want...) ≠ [ Anyone who ] + V SỐ ÍT (bất kỳ ai — VD: Anyone who is unable...).\n" +
      "  • [ neither ] (= không ai trong cả 2 — VD: both were qualified, but neither got the job) ≠ [ one ] (= 1 trong 3+ người/vật — VD: among seven candidates, choose only one; LOẠI 'either' vì 'either' chỉ dùng cho 2 đối tượng!).\n" +
      "  • [ Something ] + V SỐ ÍT (VD: Something is preventing...) | [ enough ] + to + V-bare (VD: enough to approve).\n" +
      "● Bộ lượng từ cổ điển (phòng hờ):\n" +
      "  • [ another ] + Danh từ số ít (another location) | [ other ] + Danh từ số nhiều (other departments) | [ others ] đứng 1 mình (= những người/cái khác — VD: some stayed, others left).\n" +
      "  • [ One of the ] + Danh từ số nhiều + V số ít (One of the files is missing) | [ Each / Every ] + Danh từ số ít + V số ít (Every room has Wi-Fi) | Câu phủ định: not + [ any ] (do not have any questions).\n" +
      "  • [ Most ] + N (Most employees) ≠ [ Almost all / Almost every ] + N (Almost KHÔNG đứng trực tiếp trước N hoặc 'of')."
  },
  g6_1: {
    group: "Nhóm 6: Giới từ, Liên từ & Bẫy dấu câu",
    rule: "Quy tắc 6.1 — Liên từ (+ S+V) vs Giới từ (+ Cụm N) & Bẫy dấu câu Từ chuyển ý",
    theory:
      "🔑 Chốt nhanh: Nhìn sau chỗ trống — CÓ Động từ chia thì (S + V) → [ Liên từ ] | KHÔNG có Động từ chia thì (chỉ có Cụm Danh từ / V-ing) → [ Giới từ ] (⚠️ Ngoại lệ: thấy 'the fact that...' → vì 'the fact' = sự thật là Danh từ nên chọn Giới từ Despite!). Thấy 'S+V, [___] S+V' → LOẠI ngay however / therefore / meanwhile / otherwise!\n" +
      "● 5 Nhóm Liên từ vs Giới từ cốt lõi ETS 2026 (chiếm tới 6.4 câu/đề!):\n" +
      "  1. Bởi vì: Liên từ [ because / since / as ] (+ S+V) ≠ Giới từ [ because of / due to / owing to / given (= xét đến) ] (+ Cụm N — VD: Given its sound reputation...).\n" +
      "  2. Mặc dù: Liên từ [ although / even though / though / while (đầu câu = mặc dù) ] (+ S+V) ≠ Giới từ [ despite / in spite of ] (+ Cụm N / V-ing / the fact that + S+V — VD: despite being new / Despite the fact that social media is widespread!).\n" +
      "  3. Mục đích (ăn 3 giây — 3 lần ETS 2026!): [ so that ] + S + can/could/may (+ V) — VD: gave approval so that the project can move forward ≠ [ in order to ] + V-bare.\n" +
      "  4. Thay vì / Song song (4 lần ETS 2026!): [ rather than ] (thay vì — VD: posted online rather than mailed) | [ as well as ] (cũng như).\n" +
      "  5. Thời gian & Điều kiện: [ while ] (+ S+V) ≠ [ during ] (+ Cụm N) | [ if / unless (= trừ khi) / in case (= phòng khi) / whenever (= bất cứ khi nào) ] (+ S+V — VD: in case Mr. Chen arrives late) ≠ [ without / in case of (= trong trường hợp có) ] (+ N) | [ before / after / until ] dùng được cho CẢ S+V lẫn Cụm N/V-ing!\n" +
      "⚠️ Bẫy dấu câu sống còn — Từ chuyển ý đầu câu (However = Tuy nhiên, Therefore = Do đó, Meanwhile = Trong khi đó, Otherwise = Nếu không thì):\n" +
      "  • Nhóm này KHÔNG nối được 2 vế câu đủ S + V chỉ bằng dấu phẩy (,). Chúng chỉ đứng sau dấu chấm (.) hoặc chấm phẩy (;).\n" +
      "  • VD chuẩn: Sales rose, but costs also grew (chọn Liên từ 'but', LOẠI 'however') ≠ Sales rose. However, costs also grew (sau dấu chấm mới dùng 'However')."
  },
  g6_2: {
    group: "Nhóm 6: Giới từ, Liên từ & Bẫy dấu câu",
    rule: "Quy tắc 6.2 — 5 Cặp từ đi liền với nhau & Sau before / after / by + V-ing",
    theory:
      "🔑 Chốt nhanh: Thấy vế đầu chốt ngay vế sau — either...or | neither...nor | both...and | not only...but also | whether...or.\n" +
      "● 5 Cặp từ đi liền với nhau:\n" +
      "  • [ either ... or ... ] (hoặc... hoặc...) — VD: either online or at the kiosk.\n" +
      "  • [ neither ... nor ... ] (không... cũng không...) — VD: neither Monday nor Tuesday.\n" +
      "  • [ both ... and ... ] (cả... và...) — VD: Both full-time and part-time staff.\n" +
      "  • [ not only ... but also ... ] (không những... mà còn...) — VD: not only faster but also compatible.\n" +
      "  • [ whether ... or ... ] (liệu... hay...) — VD: inform us whether you attend in person or remotely.\n" +
      "● Sau 5 từ before / after / upon / without / by (khi phía sau KHÔNG có Chủ ngữ) → chọn ngay [ V-ing ] — VD: before leaving the office / after reviewing the draft / upon arriving at the desk / without notifying HR / by reducing waste."
  },
  g6_3: {
    group: "Nhóm 6: Giới từ, Liên từ & Bẫy dấu câu",
    rule: "Quy tắc 6.3 — Giới từ thời gian, between vs among & 12 Cụm giới từ cố định hay ra nhất 450+",
    theory:
      "🔑 Chốt nhanh: [ between ] = 2 đối tượng (hay có 'and') ≠ [ among ] = 3+ đối tượng / N số nhiều | [ by ] = hạn chót 1 lần ≠ [ until ] = kéo dài liên tục.\n" +
      "● Cặp phạm vi bẫy kinh điển:\n" +
      "  • [ between ] (2 đối tượng / A and B) — VD: between 8 and 11 A.M. / between the two branches.\n" +
      "  • [ among ] (3+ đối tượng / tập thể số nhiều) — VD: popular among employees / distributed among all five teams.\n" +
      "● Bộ Giới từ thời gian & phương thức chuẩn ETS 2026:\n" +
      "  • [ following ] (= after + N — VD: served following the meeting) | [ over ] + the past/last + thời gian (VD: over the past ten years).\n" +
      "  • [ by ] + mốc hạn chót (by 5 P.M.) / + V-ing phương thức (reached by calling) / + phương tiện (commute by train).\n" +
      "  • [ until ] + mốc (kéo dài liên tục — remain open until 10 P.M.) | [ before / after ] (+ N / V-ing / S+V, và mẫu ', after which' = sau đó thì — VD: ends at 6 P.M., after which guests may leave).\n" +
      "  • [ since ] + mốc thời gian / Quá khứ đơn (đi với Hiện tại hoàn thành) | [ for ] + khoảng thời gian | [ within ] + khoảng (within five days) | [ prior to ] (= before).\n" +
      "  • [ at ] + giờ / địa điểm (at 9 A.M., available at select stores) | [ on ] + thứ / ngày | [ in ] + tháng / năm / mùa.\n" +
      "● 12 Cụm Giới từ cố định ăn điểm trong 2 giây (450+ siêu hay ra):\n" +
      "  • [ available at / for ] (có sẵn tại/cho) | [ responsible for ] (chịu trách nhiệm) | [ eligible for ] (đủ điều kiện) | [ role in ] (vai trò trong) | [ in response to ] (để phản hồi) | [ serve as ] (đóng vai trò là)\n" +
      "  • [ interested in ] (quan tâm đến) | [ participate in ] (tham gia) | [ familiar with ] (quen thuộc với) | [ comply with ] (tuân thủ) | [ depend on ] (phụ thuộc vào) | [ feedback about/on ] (phản hồi về)."
  }
};

// ==================== TAB 1: 4 BƯỚC ĐỌC VỊ CÂU PART 5 (NGẮN GỌN, DỄ HIỂU) ====================
const PART5_SENTENCE_STEPS = [
  {
    step: "Bước 1",
    title: "Nhìn 4 ĐÁP ÁN trước (2 giây) để biết nên làm kiểu gì",
    points: [
      "Cùng gốc từ, khác đuôi (VD: direct / direction / directly / directing) → Bài Từ loại (KHÔNG cần dịch, dùng Bước 3 & 4 rồi soi Tab Ngữ pháp chi tiết).",
      "Cùng 1 động từ, khác thì / khác dạng (VD: confirm / confirms / confirmed / to confirm) → Bài Động từ (chuyển thẳng Bước 2).",
      "4 từ khác hẳn nhau (VD: engage / undergo / absorb / overwhelm) → Bài Từ vựng (quá 15 giây không biết nghĩa → lụi nhanh chuyển câu!)."
    ]
  },
  {
    step: "Bước 2",
    title: "Đếm xem câu ĐÃ CÓ Động từ chính chưa (1 câu chỉ có 1 Động từ chia thì)",
    points: [
      "4 dấu hiệu nhận ra Động từ chính mà không cần dịch: (1) is / are / was / were; (2) will / can / must / should + V; (3) has / have / had + V3/ed; (4) động từ hành động đứng ngay sau Chủ ngữ (thường có đuôi -s/-ed, hoặc giữ nguyên mẫu khi Chủ ngữ số nhiều như 'Staff submit reports').",
      "CHƯA có Động từ chính → bắt buộc chọn [ Động từ chia thì ] (gạch ngay 'to + V-bare' & 'V-ing' đứng trơ 1 mình).",
      "ĐÃ có Động từ chính rồi (không có từ nối and / because / who / which...) → GẠCH SẠCH mọi Động từ chia thì! Rồi nhìn ngay sau chỗ trống:",
      "↳ Sau là Cụm Danh từ đứng liền → chọn [ to + V-bare ] (= để làm gì) hoặc [ V-ing ] (VD: will contact suppliers [ to confirm ] the order — gạch Danh từ 'confirmation' vì thiếu 'of'!).",
      "↳ Sau là by / in / on / at / dấu câu (không có Cụm Danh từ phía sau) → chọn [ V3/ed ] (= được/bị làm gì, lược bỏ 'which is/was' — VD: the report [ submitted ] by Ms. Park).",
      "↳ Lưu ý: Nếu trước là 'the / a / Giới từ' và sau là 'of + Danh từ' → chọn [ Danh từ ] (VD: the [ confirmation ] of the order — KHÔNG phải V3/ed!)."
    ]
  },
  {
    step: "Bước 3",
    title: "Bỏ cụm Giới từ để câu ngắn gọn, lộ ngay khung chính",
    points: [
      "Mọi cụm bắt đầu bằng of / in / at / on / for / with / by / during / through đều là phần phụ → tạm che đi để lộ rõ Chủ ngữ + Động từ + Tân ngữ.",
      "VD: 'The team (at Harnett Industrial) is ___ modernizing its network.' → Bỏ (at Harnett Industrial) đi là thấy ngay 'is ___ modernizing' → kẹp giữa 2 động từ chốt [ Trạng từ -ly ] (progressively)!"
    ]
  },
  {
    step: "Bước 4",
    title: "Mẹo chống lộn Danh từ vs Trạng từ (khi tưởng thiếu Danh từ nhưng thực ra đã đủ rồi)",
    points: [
      "Mẹo lấy tay CHE chỗ trống: Che đi thấy câu bị CỤT (VD: submit their ___ through → nộp cái gì?) → thiếu [ Danh từ ] (requests) | Che đi thấy câu ĐÃ ĐỦ Ý rồi (VD: submit their checkout requests ___ through) → chốt [ Trạng từ -ly ] (directly).",
      "Mẹo soi đuôi -s ngay trước chỗ trống: Câu đã có Động từ chính + ngay trước là danh từ số nhiều có -s (requests, orders, payments) → cụm Danh từ đã hết chỗ, không ghép thêm Danh từ phía sau nữa → gạch Danh từ, chốt [ Trạng từ -ly ]! (Chú ý: có dấu nháy s' như customers' ___ là sở hữu → vẫn điền Danh từ.)",
      "6 nhóm động từ tự đủ nghĩa (tăng rise/increase/grow, giảm fall/decline, đến arrive, xảy ra happen/occur, hết hạn expire, hoạt động work/operate): không cần Cụm Danh từ phía sau → sau là Giới từ/Dấu câu thì chọn [ Trạng từ -ly ] (VD: Sales rose sharply) và KHÔNG chọn bị động 'be + V3/ed'."
    ]
  }
];

if (typeof module !== 'undefined') module.exports = { groupTheories, PART5_SENTENCE_STEPS };
if (typeof window !== 'undefined') {
  window.THEORIES_CORE = groupTheories;
  window.THEORIES_P5 = groupTheories;
  window.PART5_SENTENCE_STEPS = PART5_SENTENCE_STEPS;
}
