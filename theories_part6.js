// 4 Đặc sản riêng của TOEIC Part 6 (Ngữ pháp lõi Nhóm 0–6 dùng chung tại theories.js, không lặp lại)
const groupTheoriesP6 = {
  p6_4_1: {
    group: "Đặc sản Part 6 — 1. Chia thì theo mạch đoạn & Soi dòng Date:",
    rule: "Quy tắc 4.1 — Chia thì theo mạch đoạn văn & Soi dòng Date:",
    theory:
      "🔑 Chốt nhanh: Dấu hiệu thời gian Part 6 thường ẩn ở câu trước/sau hoặc trên dòng Date: đầu thư!\n" +
      "● Mẹo 1 — Soi dòng 'Date' (Email / Memo / Notice) trong 3 giây:\n" +
      "  • Ngày sự kiện trong bài TRƯỚC dòng Date: → đã xảy ra → chọn [ Quá khứ đơn ] (V2/ed hoặc was/were + V3).\n" +
      "    VD: Date: May 14 ... On May 8 → approved / was received.\n" +
      "  • Ngày sự kiện trong bài SAU dòng Date: → sắp diễn ra → chọn [ Tương lai ] (will + V hoặc will be + V3).\n" +
      "    VD: Date: October 4 ... on October 12 → will repave / will be held.\n" +
      "● Mẹo 2 — Liếc nhanh mạch động từ câu trước & câu sau:\n" +
      "  • Đoạn đang kể chuyện đã qua (was/were/V-ed) → giữ Quá khứ — VD: The team met yesterday and finalized the schedule.\n" +
      "  • Đoạn thông báo sự kiện sắp tới (will, upcoming, next month) → chọn Tương lai — VD: Next week, crews will install the new lights.\n" +
      "  • Mệnh đề thời gian / điều kiện (before, after, once, when, if) → KHÔNG dùng 'will', chia [ Hiện tại đơn ] — VD: once the audit ends.\n" +
      "  • Mục đích / khả năng hiện tại → [ can + V-bare ] — VD: so that we can arrange seating.\n" +
      "● Mẹo 3 — Kết hợp Ngữ pháp lõi: HTĐ cho lịch cố định (VD: Each unit maintains a log), HTHT với since/for (VD: has grown steadily since 2022)."
  },
  p6_6_1: {
    group: "Đặc sản Part 6 — 2. Trạng từ liên kết đầu câu & Bẫy dấu câu",
    rule: "Quy tắc 6.1 — Trạng từ liên kết đầu câu & Bẫy dấu phẩy",
    theory:
      "🔑 Chốt nhanh: Đọc kẹp 1 câu trước + 1 câu chứa chỗ trống để bắt 6 quan hệ ý nghĩa. Nhớ: trạng từ liên kết KHÔNG nối 2 mệnh đề qua dấu phẩy (,)!\n" +
      "● 6 Nhóm Trạng từ liên kết ETS ra đều nhất:\n" +
      "  1. Bổ sung ý (Ngoài ra): [ In addition ], [ Furthermore ], [ Moreover ], [ Also ] — VD: In addition, members get free parking.\n" +
      "  2. Kết quả (Do đó): [ Therefore ], [ As a result ], [ Consequently ] — VD: Therefore, unit costs fell sharply.\n" +
      "  3. Tương phản / Thay thế: [ However ], [ Nevertheless ] (Tuy nhiên — VD: Sales rose. However, profit fell) | [ Instead ] (Thay vào đó — VD: The hall is booked. Instead, we will meet in Room C).\n" +
      "  4. Song song cùng thời điểm: [ Meanwhile ] (Trong khi đó) — VD: Crews are upgrading heating. Meanwhile, heaters are available.\n" +
      "  5. Hậu quả nếu KHÔNG làm theo: [ Otherwise ] (Nếu không thì — đứng sau yêu cầu/hạn chót) — VD: Submit before May 1. Otherwise, reservations will be canceled.\n" +
      "  6. Ví dụ minh họa: [ For example ], [ For instance ] — VD: Many perks are included. For example, gym access is free.\n" +
      "⚠️ Bẫy dấu câu sống còn:\n" +
      "  • However, Therefore, Meanwhile, Otherwise CHỈ đứng sau dấu chấm (.) hoặc chấm phẩy (;).\n" +
      "  • Thấy 'S + V, [ ___ ] S + V' → LOẠI NGAY nhóm này, chọn Liên từ [ but / so / although / because / while ] — VD: Costs rose, so we adjusted prices (LOẠI 'therefore')."
  },
  p6_7_1: {
    group: "Nhóm 7: Dạng điền cả câu (Chiếm 4/16 câu Part 6)",
    rule: "Quy tắc 7.1 — Chiến thuật 5 bước làm câu điền cả câu",
    theory:
      "🔑 Chốt nhanh: Đọc kẹp 2 câu (trước + sau) → bắt từ chỉ định (They/This) + từ bao hàm + vị trí đầu/cuối + loại sai Thì!\n" +
      "● Bước 1 — Đọc kẹp 2 câu: Chỉ đọc kỹ 1 câu ngay trước và 1 câu ngay sau chỗ trống (không cần dịch cả bài dài).\n" +
      "● Bước 2 — Bắt cặp Từ chỉ định (this / that / these / those / it / they / he / she):\n" +
      "  • Đại từ trong đáp án (hoặc câu liền sau) BẮT BUỘC khớp số ít/nhiều với danh từ câu trước.\n" +
      "  • VD: 'twelve newly hired specialists' (số nhiều) → chọn câu bắt đầu bằng 'They will begin...'.\n" +
      "● Bước 3 — Mẹo vị trí ĐẦU & CUỐI bài (Email / Thông báo):\n" +
      "  • ĐẦU BÀI → ưu tiên câu nêu lý do viết thư (VD: I am writing to..., We are pleased to announce...).\n" +
      "  • CUỐI BÀI → ưu tiên câu kêu gọi hành động hoặc cảm ơn (VD: Contact us if..., Thank you for your patience...).\n" +
      "● Bước 4 — Bắt cặp Từ đồng nghĩa / Từ bao hàm:\n" +
      "  • VD: laptops & scanners → this equipment; delay / storm → this inconvenience; discount → this special offer; cloud platform → the new system.\n" +
      "● Bước 5 — Loại trừ bằng Thì (Tense): Đoạn đang thông báo kế hoạch Tương lai → loại ngay đáp án kể Quá khứ đã xong — VD: bài thông báo 'will reopen next week' → loại 'The grand opening was a success'."
  },
  p6_8_1: {
    group: "Nhóm 8: Từ vựng theo ngữ cảnh (Soi Subject: & Từ khóa lặp)",
    rule: "Quy tắc 8.1 — Soi tiêu đề Subject: & Từ khóa lặp cho câu Từ vựng cùng từ loại",
    theory:
      "🔑 Chốt nhanh: 4 đáp án CÙNG TỪ LOẠI → soi dòng Subject: / Re: đầu thư + bắt 2–3 từ khóa lặp để khoanh đúng trường nghĩa!\n" +
      "● Bước 1 — Soi dòng 'Subject' / 'Re': (tóm tắt chủ đề toàn bài trong 4–6 chữ) — VD: Subject: Overdue Invoice → ưu tiên từ thanh toán (remit / balance / payment).\n" +
      "● Bước 2 — Bắt từ khóa lặp theo 6 Chủ đề kinh điển ETS:\n" +
      "  1. Hóa đơn / Thanh toán (invoice, payment, balance, billing) → [ remit ], [ overdue ], [ receipt ], [ refund ], [ statement ] — VD: remit payment promptly.\n" +
      "  2. Giao hàng / Kho vận (shipment, warehouse, courier, parcel) → [ destination ], [ dispatch ], [ delay ], [ fragile ], [ transit ] — VD: damaged in transit.\n" +
      "  3. Nhân sự / Tuyển dụng (applicant, résumé, interview, HR) → [ credentials ], [ vacancies ], [ candidate ], [ qualified ] — VD: verify your credentials.\n" +
      "  4. Bảo trì / Cơ sở vật chất (renovation, flooring, lobby, crew) → [ disruption ], [ relocate ], [ access ], [ temporary ] — VD: minimize disruption.\n" +
      "  5. Sự kiện / Hội thảo (conference, attendees, keynote, registration) → [ complimentary ], [ itinerary ], [ refreshments ], [ RSVP ] — VD: complimentary refreshments.\n" +
      "  6. Chính sách / Bảo hành (warranty, receipt, replacement, return) → [ eligible ], [ exchange ], [ coverage ], [ defective ] — VD: replace a defective unit."
  }
};

if (typeof module !== 'undefined') module.exports = { groupTheoriesP6 };
if (typeof window !== 'undefined') {
  window.THEORIES_P6_SPECIAL = groupTheoriesP6;
  window.THEORIES_P6 = groupTheoriesP6;
}
