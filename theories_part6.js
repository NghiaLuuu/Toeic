// 4 Đặc sản riêng của TOEIC Part 6 (Ngữ pháp lõi Nhóm 0–6 dùng chung tại theories.js, không lặp lại)
const groupTheoriesP6 = {
  p6_4_1: {
    group: "Đặc sản Part 6 — 1. Chia thì theo mạch đoạn, Modal 'can be + V3' & Đại từ theo mạch",
    rule: "Quy tắc 4.1 — Chia thì theo mạch đoạn văn, 'can be + V3' & Soi dòng Date:",
    theory:
      "🔑 Chốt nhanh: Dấu hiệu chia thì Part 6 nằm ở MẠCH CÂU TRƯỚC/SAU (ra 47%) và mẫu bị động [ can be + V3 ] (ra 20%) — nếu là Email/Memo có dòng Date: thì đối chiếu thêm ngày!\n" +
      "● Mẹo 1 (Ăn điểm nhiều nhất!) — Liếc nhanh mạch động từ câu trước & câu sau:\n" +
      "  • Đoạn đang kể chuyện đã qua (was/were/V-ed) → giữ [ Quá khứ đơn ] — VD: The team met yesterday and finalized the schedule.\n" +
      "  • Đoạn thông báo sự kiện sắp tới (will, upcoming, next month) → chọn [ Tương lai ] (will + V / will be + V3) — VD: Next week, crews will install the new lights.\n" +
      "  • Bài báo đưa tin sự kiện mới ra mắt (không cần since/for) → hay dùng [ Hiện tại hoàn thành ] — VD: The company has launched a new line.\n" +
      "  • Mệnh đề thời gian / điều kiện (before, after, once, when, if) → KHÔNG dùng 'will', chia [ Hiện tại đơn ] — VD: once the audit ends.\n" +
      "● Mẹo 2 (Đặc sản ETS 2026 — 3 lần/10 đề!) — Mẫu Modal bị động [ can be ] (+ V3 sẵn phía sau):\n" +
      "  • Trong brochure/hướng dẫn/quy định, thấy sau chỗ trống có sẵn V3/ed (accessed, found, damaged, downloaded) → ưu tiên chốt [ can be ] — VD: Forms can be accessed online / Details can be found on our site.\n" +
      "● Mẹo 3 — Soi dòng 'Date:' (khi gặp Email / Memo) & Đại từ khớp ngôi câu trước:\n" +
      "  • Ngày sự kiện TRƯỚC dòng Date: → [ Quá khứ ] | Ngày sự kiện SAU dòng Date: → [ Tương lai ] (VD: Date: Sept 15 ... on Sept 25 → will be announced).\n" +
      "  • Đại từ Part 6 hay hỏi khớp NGÔI / SỐ ÍT-NHIỀU theo người viết hoặc danh từ câu trước (our / we / I / they / It / Its)."
  },
  p6_6_1: {
    group: "Đặc sản Part 6 — 2. Trạng từ liên kết đầu câu (Cập nhật ETS 2026)",
    rule: "Quy tắc 6.1 — Trạng từ liên kết đầu câu & Cụm chuyển mạch ETS 2026",
    theory:
      "🔑 Chốt nhanh: Đọc kẹp 1 câu trước + 1 câu chứa chỗ trống để bắt đúng quan hệ ý nghĩa — TOP 1 ETS 2026 là [ Alternatively ] (Hoặc là / Phương án 2)!\n" +
      "● 7 Nhóm Trạng từ liên kết ETS 2026 hay ra nhất:\n" +
      "  1. Phương án thay thế #2 (TOP 1 ETS 2026 — 3 lần/10 đề!): [ Alternatively ] (Hoặc là) — VD: Register via the app. Alternatively, visit any branch.\n" +
      "  2. Tương phản / Thay thế: [ However ] (Tuy nhiên) | [ Instead ] (Thay vào đó) | [ In contrast ] (Ngược lại — hay đi cặp Some ... In contrast, others...) | [ Even so ] (Dù vậy).\n" +
      "  3. Điều kiện / Tình huống ngắn đầu câu (rất hay ra ETS 2026!): [ If not ] (Nếu không thì — đồng nghĩa Otherwise) | [ In that case ] (Trong trường hợp đó) | [ Before you do ] (Trước khi làm vậy).\n" +
      "  4. Bổ sung ý (Ngoài ra): [ In addition ], [ Furthermore ], [ Moreover ], [ Also ] — và [ as well ] đứng CUỐI câu (VD: Drinks are included as well).\n" +
      "  5. Kết quả (Do đó): [ As a result ], [ Therefore ], [ Consequently ] — VD: As a result, unit costs fell sharply.\n" +
      "  6. Ví dụ minh họa: [ For instance ], [ For example ] — VD: Many perks are included. For instance, gym access is free.\n" +
      "  7. Thời gian / Nhấn mạnh: [ Before long ] (Chẳng bao lâu sau) | [ Most significantly ] (Quan trọng nhất là).\n" +
      "⚠️ Lưu ý dấu câu: Nhóm trạng từ liên kết (However, Alternatively, Therefore...) đứng sau dấu chấm (.) hoặc chấm phẩy (;) — KHÔNG nối 2 mệnh đề chỉ qua 1 dấu phẩy (,)."
  },
  p6_7_1: {
    group: "Nhóm 7: Dạng điền cả câu (Chiếm 4/16 câu Part 6)",
    rule: "Quy tắc 7.1 — Chiến thuật 5 bước làm câu điền cả câu (Chuẩn ETS 2026)",
    theory:
      "🔑 Chốt nhanh: Đọc kẹp 2 câu (trước + sau) → soi từ chuyển mạch đầu đáp án + bắt từ chỉ định (They/This) + từ đồng nghĩa/bao hàm + loại sai Thì!\n" +
      "● Bước 1 — Đọc kẹp 2 câu: Chỉ đọc kỹ 1 câu ngay trước và 1 câu ngay sau chỗ trống (không cần dịch cả bài dài).\n" +
      "● Bước 2 — Soi Từ chuyển mạch ngay ĐẦU đáp án (17.5% câu ETS 2026!): [ But ], [ Or ], [ Then, ], [ Nonetheless ], [ Accordingly ], [ Doing so ] — đối chiếu thẳng mạch xuôi/ngược hoặc bước tiếp theo với câu trước!\n" +
      "● Bước 3 — Bắt cặp Từ chỉ định (this / that / these / those / it / they / he / she):\n" +
      "  • Đại từ phải khớp số ít/nhiều với danh từ câu trước (VD: 'twelve specialists' → 'They will begin...').\n" +
      "  • ⚠️ Bẫy mới ETS 2026: Nếu cả 4 đáp án dùng CHUNG 1 đại từ (đều là 'They...' hoặc 'more of them') → chuyển ngay sang Bước 4 (từ đồng nghĩa/thái độ tích cực-tiêu cực) & Bước 5 (loại sai Thì)!\n" +
      "● Bước 4 — Bắt cặp Từ đồng nghĩa / Từ bao hàm & Vị trí CUỐI bài:\n" +
      "  • VD: No additional fee ↔ complimentary | on a budget ↔ inexpensive | candid ↔ honest | Winning recipes ↔ Contest winners.\n" +
      "  • Chỗ trống ở CUỐI / GẦN CUỐI bài → ưu tiên câu kêu gọi hành động (CTA), lời mời hoặc cảm ơn (VD: Contact us if..., Visit our site today...).\n" +
      "● Bước 5 — Loại trừ bằng Thì (Tense): Đoạn đang thông báo kế hoạch Tương lai → gạch ngay đáp án kể Quá khứ đã xong!"
  },
  p6_8_1: {
    group: "Nhóm 8: Từ vựng theo ngữ cảnh (Mẹo 'This + N bao hàm' & Chủ đề ETS 2026)",
    rule: "Quy tắc 8.1 — Bắt cặp 'This/The + Danh từ bao hàm' & Chủ đề ETS 2026",
    theory:
      "🔑 Chốt nhanh: 67.5% câu từ vựng Part 6 là DANH TỪ — đặc biệt 27.5% ăn điểm siêu nhanh nhờ mẹo 'This / That / These / Those / The + [Danh từ bao hàm]' lặp lại ý câu trước!\n" +
      "● Bước 1 (Vũ khí ăn điểm nhanh nhất 450+!) — Soi 'This / That / These / Those / The + [ ___ ]':\n" +
      "  • Chỉ cần quay lên câu trước tìm vật/sự kiện vừa nhắc rồi chọn Danh từ bao hàm tương ứng (không cần dịch cả bài!):\n" +
      "  • VD thật ETS 2026: bicycle racks → [ This equipment ] | Flexmerge crates → [ These containers ] | different paints → [ those colors ] | online payroll portal → [ the system ] | lease → [ your contract ] | acquisition → [ This purchase ] | bistro → [ The eatery ] | 30th anniversary → [ this milestone ] | art director → [ this role ] | critics argue → [ that criticism ].\n" +
      "● Bước 2 — Soi Tiêu đề bài viết / dòng 'Subject:' (nếu là Email/Memo) + 4 Chủ đề lớn nhất ETS 2026:\n" +
      "  1. Quảng cáo / Sản phẩm & Dịch vụ (14/40 đoạn): [ complimentary ], [ durable ], [ launch ], [ customize ], [ outlet / eatery ].\n" +
      "  2. Thông báo / Quy định / Hệ thống online (7/40 đoạn): [ portal / system ], [ access ], [ regarding ], [ compliance ], [ outage ].\n" +
      "  3. Tin tức / Sự kiện / Hội thảo (10/40 đoạn): [ milestone ], [ keynote ], [ attendees ], [ itinerary ], [ acquisition / purchase ].\n" +
      "  4. Nhân sự nội bộ & Bảo trì CSVC (6/40 đoạn): [ role / position ], [ promotion ], [ relocate ], [ disruption ], [ renovation ]."
  }
};

if (typeof module !== 'undefined') module.exports = { groupTheoriesP6 };
if (typeof window !== 'undefined') {
  window.THEORIES_P6_SPECIAL = groupTheoriesP6;
  window.THEORIES_P6 = groupTheoriesP6;
}
