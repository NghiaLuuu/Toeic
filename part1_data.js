// Dữ liệu Từ vựng & Luyện nghe TOEIC Part 1 (Chuẩn format băng thi ETS: A man/woman, The men/women, They're, There's, have been, being)
const PART1_RULES = [
  {
    badge: "🚫 BẪY #1",
    type: "trap",
    title: "CHỈ cấm 'being + V3' — KHÔNG bỏ hết '-ing' ở tranh không có người!",
    body: "Tranh không có người mà nghe is/are being + V3 (đuôi -ed / cột 3, VD: 'Boxes are being stacked') → LOẠI NGAY 100%! NHƯNG tuyệt đối KHÔNG gạch nhầm '-ing' tả đồ vật đứng yên (hanging = treo, leaning = dựa, sitting = đặt yên, standing = dựng đứng, facing = quay mặt) và tên đồ vật có sẵn đuôi '-ing' (building, ceiling, painting, clothing, lighting, seating)!"
  },
  {
    badge: "✅ TÍN HIỆU #2",
    type: "tip",
    title: "Trạng thái tĩnh 'is/are + V3' dễ đúng nhất & Cảnh giác bẫy 'have been'",
    body: "Tranh tả vật hợp lệ dùng 'is/are + V3' (KHÔNG có 'being' — tỉ lệ đúng cao nhất 50% ở ETS 2026!), 'has/have been + V3', hoặc 'There's / There are'. ⚠️ Cảnh giác: 'have been + V3' vẫn chọn được ở tranh không có người, nhưng đề rất hay gài bẫy tả sai vị trí đồ vật → phải nhìn tranh kiểm tra đúng đồ vật + vị trí!"
  },
  {
    badge: "📍 CHỐT HẠ #3",
    type: "info",
    title: "Bắt âm nhấn Giới từ & Hướng di chuyển (past, down, under...)",
    body: "Băng hay đọc đúng động từ nhưng tráo giới từ! Bắt âm nhấn: a-GAINST, a-LONG, a-CROSS, be-HIND, be-SIDE, be-TWEEN, a-BOVE, to-WARD. Đặc sản ETS 2026: 'past' (đi ngang qua), 'down / up' (đi xuống/lên), 'pushed/tucked under' (đẩy xuống gầm). 5 cặp bẫy: on (chạm) ≠ above/over (treo trên); against (dựa sát) ≠ next to/beside (bên cạnh); along (dọc) ≠ across (ngang); in front of (trước) ≠ behind (sau); by = near (gần)."
  },
  {
    badge: "⚡ LỤI 1 GIÂY #4",
    type: "tip",
    title: "Loại sai Chủ ngữ, 'One of the...' & Nối âm V3",
    body: "Tranh 1 nữ mà nghe 'A man / He's / They're' → gạch ngay! Nghe 'One of the men / women' → chỉ cần ĐÚNG 1 NGƯỜI trong nhóm làm hành động đó là CHỌN được (rất hay ra ETS 2026!). Dồn tai vào nối âm V3 + giới từ (stacked on → 'stắc-ton', lined up → 'lain-đắp')."
  }
];

const PART1_GROUPS = [
  { id: "p1_objects", name: "Nhóm 1: Tả vật & Trạng thái (V3 & V-ing tĩnh)", short: "1. Tả vật & Trạng thái" },
  { id: "p1_actions", name: "Nhóm 2: Người tác động lên đồ vật", short: "2. Tác động đồ vật" },
  { id: "p1_posture", name: "Nhóm 3: Tư thế, Di chuyển & Giao tiếp", short: "3. Tư thế & Giao tiếp" },
  { id: "p1_nouns",   name: "Nhóm 4: Danh từ đồ vật & Đuôi -ing hay bẫy", short: "4. Danh từ bối cảnh" },
  { id: "p1_preps",   name: "Nhóm 5: 22 Giới từ & Cụm vị trí chốt hạ", short: "5. Giới từ vị trí" }
];

// Mini-drill 28 câu luyện tai phân biệt Bẫy BEING (❌ 14 câu) vs Trạng thái TĨNH (✅ 14 câu, gồm cả V-ing tĩnh tả vật!)
const PART1_BEING_DRILL = [
  {
    id: "bd_1", isBeing: true,
    sentence: "Some boxes are being stacked on a shelf.",
    vi: "Một vài cái hộp đang được xếp chồng lên kệ.",
    highlight: "are being stacked",
    note: "Có 'being' → bắt buộc phải có NGƯỜI đang bê hộp xếp trong tranh. Tranh chỉ có đồ vật → LOẠI NGAY!"
  },
  {
    id: "bd_2", isBeing: false,
    sentence: "Some chairs have been arranged in rows.",
    vi: "Một số chiếc ghế đã được sắp xếp thành các hàng.",
    highlight: "have been arranged",
    note: "'have been + V3' tả trạng thái đã xếp xong và nằm yên → HỢP LỆ cho tranh không có người (chọn nếu nhìn tranh thấy khớp đồ vật + vị trí!)."
  },
  {
    id: "bd_3", isBeing: true,
    sentence: "Some merchandise is being displayed on a rack.",
    vi: "Một số hàng hóa đang được trưng bày lên giá.",
    highlight: "is being displayed",
    note: "Bẫy kinh điển! Nghe nhanh 'is being displayed' có chữ 'being' → loại ngay nếu tranh không có người bày hàng."
  },
  {
    id: "bd_4", isBeing: false,
    sentence: "A laptop is sitting on a desk.",
    vi: "Một chiếc laptop đang đặt nằm yên trên bàn làm việc.",
    highlight: "is sitting on",
    note: "⚠️ ĐỪNG GẠCH NHẦM '-ing'! Không có chữ 'being' — 'is sitting on' tả đồ vật đang ĐẶT NẰM YÊN trên bề mặt → CHỌN được cho tranh không có người!"
  },
  {
    id: "bd_5", isBeing: true,
    sentence: "The tables are being covered with tablecloths.",
    vi: "Những chiếc bàn đang được phủ khăn trải bàn.",
    highlight: "are being covered",
    note: "Nghe thấy 'being covered' = hành động đang phủ khăn ngay lúc chụp ảnh → tranh không có người LOẠI NGAY!"
  },
  {
    id: "bd_6", isBeing: false,
    sentence: "A lamp is hanging over a table.",
    vi: "Một chiếc đèn đang treo lơ lửng phía trên bàn.",
    highlight: "is hanging over",
    note: "⚠️ KHÔNG gạch '-ing' này! 'is hanging' tả trạng thái tĩnh đồ vật đang treo sẵn (không có 'being') → rất hay là đáp án ĐÚNG!"
  },
  {
    id: "bd_7", isBeing: true,
    sentence: "Some pictures are being hung on a wall.",
    vi: "Một vài bức tranh đang được treo lên tường.",
    highlight: "are being hung",
    note: "Có 'being hung' → phải thấy người đang giơ tay treo tranh. Nếu tranh đã treo yên trên tường → LOẠI!"
  },
  {
    id: "bd_8", isBeing: false,
    sentence: "Some dishes have been laid out on a table.",
    vi: "Một số bát đĩa đã được bày sẵn trên bàn.",
    highlight: "have been laid out",
    note: "'have been laid out' mô tả bàn ăn đã dọn sẵn tinh tươm (trạng thái tĩnh) → HỢP LỆ cho tranh không có người (chọn nếu khớp đồ vật + vị trí trên tranh!)."
  },
  {
    id: "bd_9", isBeing: true,
    sentence: "Some cars are being parked along the street.",
    vi: "Một vài chiếc ô tô đang được lái đỗ dọc theo con phố.",
    highlight: "are being parked",
    note: "Có 'being parked' = đang có tài xế đánh lái đỗ xe. Nếu xe đã tắt máy đậu yên → LOẠI NGAY!"
  },
  {
    id: "bd_10", isBeing: false,
    sentence: "A floor lamp is standing in the corner.",
    vi: "Một chiếc đèn cây đang dựng đứng ở góc phòng.",
    highlight: "is standing in",
    note: "⚠️ ĐỪNG GẠCH NHẦM! 'standing' dùng cho cả đèn cây, cây cối, tòa nhà ở trạng thái dựng đứng tĩnh (không có 'being') → CHỌN!"
  },
  {
    id: "bd_11", isBeing: true,
    sentence: "The floor is being mopped near the entrance.",
    vi: "Sàn nhà đang được lau gần lối vào.",
    highlight: "is being mopped",
    note: "Nghe thấy 'is being mopped' mà tranh sảnh trống trơn không có nhân viên vệ sinh → LOẠI NGAY!"
  },
  {
    id: "bd_12", isBeing: false,
    sentence: "Some notices have been posted on a board.",
    vi: "Một số thông báo đã được ghim lên bảng tin.",
    highlight: "have been posted",
    note: "'have been posted' tả tờ giấy đã ghim yên trên bảng tin → CHỌN nếu tranh có bảng tin dán giấy!"
  },
  {
    id: "bd_13", isBeing: true,
    sentence: "Some chairs are being folded against the wall.",
    vi: "Một số chiếc ghế đang được gấp gọn sát tường.",
    highlight: "are being folded",
    note: "Có 'being folded' → bắt buộc phải có người đang gấp ghế. Tranh phòng trống không có người → LOẠI NGAY!"
  },
  {
    id: "bd_14", isBeing: false,
    sentence: "Some boxes are blocking a doorway.",
    vi: "Một vài chiếc hộp đang chắn ngang lối ra vào.",
    highlight: "are blocking",
    note: "⚠️ KHÔNG gạch '-ing' này! 'blocking' tả trạng thái tĩnh đồ vật chắn lối (không có 'being') → CHỌN nếu thấy hộp chắn cửa!"
  },
  {
    id: "bd_15", isBeing: true,
    sentence: "A potted plant is being placed by the window.",
    vi: "Một chậu cây cảnh đang được đặt cạnh cửa sổ.",
    highlight: "is being placed",
    note: "Bẫy kinh điển! 'is being placed' (có being) khác hẳn 'has been placed' → tranh không có người bê cây thì LOẠI NGAY!"
  },
  {
    id: "bd_16", isBeing: false,
    sentence: "Some bicycles are lined up along a wall.",
    vi: "Một vài chiếc xe đạp được xếp thành hàng dọc theo bức tường.",
    highlight: "are lined up",
    note: "'are + V3' (không có being) mô tả trạng thái đồ vật đứng yên theo hàng → CHỌN nếu khớp tranh!"
  },
  {
    id: "bd_17", isBeing: true,
    sentence: "A drawer is being opened.",
    vi: "Một ngăn kéo đang được mở ra.",
    highlight: "is being opened",
    note: "Bẫy kinh điển! Có 'being opened' → phải thấy tay người đang kéo mở ngăn kéo. Bàn làm việc vắng người → LOẠI NGAY!"
  },
  {
    id: "bd_18", isBeing: true,
    sentence: "Shopping carts are being pushed through a store.",
    vi: "Những chiếc xe đẩy hàng đang được đẩy xuyên qua cửa hàng.",
    highlight: "are being pushed",
    note: "Nghe thấy 'are being pushed' = đang có người đẩy xe. Nếu xe đẩy xếp yên không người → LOẠI NGAY!"
  },
  {
    id: "bd_19", isBeing: true,
    sentence: "A curtain is being drawn across a window.",
    vi: "Một tấm rèm đang được kéo che ngang cửa sổ.",
    highlight: "is being drawn",
    note: "Bẫy kép! 'draw a curtain' = kéo rèm, cộng thêm 'being drawn' bắt buộc phải có người đang kéo rèm → tranh phòng trống LOẠI!"
  },
  {
    id: "bd_20", isBeing: true,
    sentence: "A rug is being rolled up.",
    vi: "Một tấm thảm đang được cuộn tròn lại.",
    highlight: "is being rolled up",
    note: "Có 'being rolled up' → phải thấy người đang cúi cuộn thảm. Nếu thảm trải yên hoặc cuộn sẵn không ai đụng → LOẠI!"
  },
  {
    id: "bd_21", isBeing: true,
    sentence: "A van is being loaded.",
    vi: "Một chiếc xe van đang được chất hàng lên.",
    highlight: "is being loaded",
    note: "So sánh với 'have been loaded': Có chữ 'being' → bắt buộc phải có người đang bê đồ chất lên xe. Không có người → LOẠI!"
  },
  {
    id: "bd_22", isBeing: false,
    sentence: "Some boxes have been loaded onto a cart.",
    vi: "Một số chiếc hộp đã được chất lên xe đẩy.",
    highlight: "have been loaded",
    note: "'have been loaded' (không có being) tả hộp ĐÃ chất sẵn nằm yên trên xe đẩy → CHỌN được cho tranh không có người!"
  },
  {
    id: "bd_23", isBeing: false,
    sentence: "Umbrellas have been opened over the tables.",
    vi: "Những chiếc ô đã được mở phía trên các chiếc bàn.",
    highlight: "have been opened",
    note: "Đối trọng với 'is being opened': 'have been opened' tả những chiếc ô ĐÃ bung mở sẵn nằm yên → HỢP LỆ cho tranh không có người (chọn nếu khớp vị trí trên tranh!)."
  },
  {
    id: "bd_24", isBeing: false,
    sentence: "Some binders have been left open.",
    vi: "Một số bìa hồ sơ đã được để mở sẵn.",
    highlight: "have been left open",
    note: "Cụm tủ ETS 'have been left open' tả đồ vật đang để mở yên trên bàn, không cần có người → hợp lệ cho tranh không có người!"
  },
  {
    id: "bd_25", isBeing: false,
    sentence: "Some armchairs are facing a window.",
    vi: "Một số ghế bành đang quay mặt hướng ra cửa sổ.",
    highlight: "are facing",
    note: "⚠️ ĐỪNG GẠCH NHẦM '-ing'! Không có 'being' — 'are facing' tả hướng quay tĩnh của ghế/tòa nhà → CHỌN được cho tranh vắng người!"
  },
  {
    id: "bd_26", isBeing: false,
    sentence: "A sign is leaning against a wall.",
    vi: "Một tấm biển báo đang dựa sát vào tường.",
    highlight: "is leaning against",
    note: "⚠️ KHÔNG gạch '-ing' này! 'is leaning against' tả vật đang dựng dựa yên vào tường (không có being) → hợp lệ 100% ở tranh không người!"
  },
  {
    id: "bd_27", isBeing: true,
    sentence: "Some bushes are being trimmed.",
    vi: "Một số bụi cây đang được cắt tỉa.",
    highlight: "are being trimmed",
    note: "Nghe 'being trimmed' = đang có thợ cầm kéo tỉa cây. Tranh công viên vắng bóng người → LOẠI NGAY!"
  },
  {
    id: "bd_28", isBeing: false,
    sentence: "Some trees are shading the benches.",
    vi: "Một số tán cây đang che bóng mát cho các băng ghế.",
    highlight: "are shading",
    note: "⚠️ ĐỪNG GẠCH NHẦM '-ing'! 'are shading' tả trạng thái tĩnh tán cây đổ bóng che ghế (không có being) → hoàn toàn hợp lệ ở tranh phong cảnh!"
  }
];

const PART1_VOCAB = [
  // ==================== NHÓM 1: TẢ VẬT & TRẠNG THÁI (Some... have been / There's / There are / The... are) ====================
  {
    id: "v1_1", group: "p1_objects", core: true,
    phrase: "stacked up / stacked on",
    speakWord: "stacked up, stacked on",
    audioPairs: [{"en":"stacked up","vi":"Xếp chồng cao lên nhau","ex":"Some chairs have been stacked up in the corner.","exVi":"Một số chiếc ghế đã được xếp chồng lên nhau ở góc phòng."},{"en":"stacked on","vi":"Xếp chồng lên trên","ex":"Some boxes have been stacked on a shelf.","exVi":"Một vài chiếc hộp đã được xếp chồng lên kệ."}],
    linking: "stắc-tắp / stắc-ton",
    meaning: "Xếp chồng lên nhau",
    trap: "Tranh không có người → loại 'are being stacked', chọn 'are stacked' hoặc 'have been stacked'.",
    example: "Some chairs have been stacked up in the corner.",
    exampleVi: "Một số chiếc ghế đã được xếp chồng lên nhau ở góc phòng."
  },
  {
    id: "v1_2", group: "p1_objects", core: true,
    phrase: "piled up / piled on",
    speakWord: "piled up, piled on",
    audioPairs: [{"en":"piled up","vi":"Chất thành đống","ex":"There are some papers piled up on a desk.","exVi":"Có một số giấy tờ đang chất đống trên bàn."},{"en":"piled on","vi":"Chất đống lên trên","ex":"Some luggage has been piled on a cart.","exVi":"Một ít hành lý đã được chất đống lên xe đẩy."}],
    linking: "pai-l-đắp / pai-l-đon",
    meaning: "Chất thành đống",
    trap: "Gần nghĩa 'stacked' nhưng 'piled' thường chất thành đống cao/lộn xộn hơn.",
    example: "There are some papers piled up on a desk.",
    exampleVi: "Có một số giấy tờ đang chất đống trên bàn."
  },
  {
    id: "v1_3", group: "p1_objects", core: true,
    phrase: "lined up",
    speakWord: "lined up",
    linking: "lain-đắp",
    meaning: "Xếp thành hàng ngay ngắn",
    trap: "Hay đi với 'along the wall / in a row'. Phân biệt với người 'standing in line' (xếp hàng chờ).",
    example: "There are bicycles lined up along a wall.",
    exampleVi: "Có những chiếc xe đạp được xếp thành hàng dọc theo bức tường."
  },
  {
    id: "v1_4", group: "p1_objects", core: true,
    phrase: "arranged in / arranged on",
    speakWord: "arranged in, arranged on",
    audioPairs: [{"en":"arranged in","vi":"Sắp xếp thành hàng, dãy","ex":"Some chairs have been arranged in rows.","exVi":"Một số chiếc ghế đã được sắp xếp thành các hàng."},{"en":"arranged on","vi":"Sắp xếp gọn gàng trên","ex":"Some flowers have been arranged on a table.","exVi":"Một ít hoa đã được sắp xếp gọn gàng trên bàn."}],
    linking: "ơ-rên-giđ-in / ơ-rên-giđ-on",
    meaning: "Sắp xếp gọn gàng",
    trap: "Rất hay ra mẫu 'have been arranged in rows / around a table'.",
    example: "Some chairs have been arranged in rows.",
    exampleVi: "Một số chiếc ghế đã được sắp xếp thành các hàng."
  },
  {
    id: "v1_5", group: "p1_objects", core: true,
    phrase: "displayed on / displayed in",
    speakWord: "displayed on, displayed in",
    audioPairs: [{"en":"displayed on","vi":"Được trưng bày trên kệ","ex":"Some items are displayed on a shelf.","exVi":"Một số mặt hàng được trưng bày trên kệ."},{"en":"displayed in","vi":"Được trưng bày trong tủ kính","ex":"Some goods are displayed in a glass case.","exVi":"Một số hàng hóa được trưng bày trong tủ kính."}],
    linking: "đít-splay-đon / đít-splay-đin",
    meaning: "Được trưng bày",
    trap: "Cả 'on display' và 'displayed on / in' đều tả hàng đang trưng bày.",
    example: "Some items are displayed on a shelf.",
    exampleVi: "Một số mặt hàng được trưng bày trên kệ."
  },
  {
    id: "v1_6", group: "p1_objects", core: true,
    phrase: "hung on / hanging from",
    speakWord: "hung on, hanging from",
    audioPairs: [{"en":"hung on","vi":"Được treo lên tường","ex":"Some pictures have been hung on a wall.","exVi":"Một vài bức tranh đã được treo lên tường."},{"en":"hanging from","vi":"Đang treo rủ từ trên xuống","ex":"Some lights are hanging from the ceiling.","exVi":"Một vài chiếc đèn đang treo rủ từ trần nhà."}],
    linking: "hăng-on / hăng-ing-from",
    meaning: "Được treo lên, treo rủ xuống",
    trap: "Tranh tả vật dùng 'hanging on' (trạng thái tĩnh) hoặc 'have been hung'. Khác 'hanging up' (người đang treo lên).",
    example: "Some pictures have been hung on a wall.",
    exampleVi: "Một vài bức tranh đã được treo lên tường."
  },
  {
    id: "v1_7", group: "p1_objects", core: false,
    phrase: "suspended from",
    speakWord: "suspended from",
    linking: "sơ-spen-địt-from",
    meaning: "Treo lơ lửng từ trần",
    trap: "Hay bẫy âm với 'supported by'. Thấy đèn/biển treo từ trần 'ceiling' → chốt 'suspended from'.",
    example: "Some lights are suspended from the ceiling.",
    exampleVi: "Một vài bóng đèn được treo lơ lửng từ trần nhà."
  },
  {
    id: "v1_8", group: "p1_objects", core: false,
    phrase: "mounted on",
    speakWord: "mounted on",
    linking: "maon-tịt-on",
    meaning: "Gắn cố định lên tường hoặc giá",
    trap: "Gắn chặt bằng ốc vít lên tường/cột, khác 'hanging' (treo móc).",
    example: "A screen has been mounted on the wall.",
    exampleVi: "Một màn hình đã được gắn cố định lên tường."
  },
  {
    id: "v1_9", group: "p1_objects", core: true,
    phrase: "attached to",
    speakWord: "attached to",
    linking: "ơ-tách-tu",
    meaning: "Được đính, gắn vào vật khác",
    trap: "Đuôi 'ch' nối sang 'to' nghe dính thành 'ơ-tách-tu'.",
    example: "There's a sign attached to a post.",
    exampleVi: "Có một tấm biển báo được gắn vào cột."
  },
  {
    id: "v1_10", group: "p1_objects", core: true,
    phrase: "leaning against",
    speakWord: "leaning against",
    linking: "li-ning ơ-genst",
    meaning: "Dựa nghiêng vào tường hoặc cột",
    trap: "Dùng được cho CẢ vật (There's a ladder leaning against a wall) và người!",
    example: "There's a ladder leaning against a wall.",
    exampleVi: "Có một chiếc thang đang dựa nghiêng vào tường."
  },
  {
    id: "v1_11", group: "p1_objects", core: false,
    phrase: "propped against",
    speakWord: "propped against",
    linking: "próp-tơ-genst",
    meaning: "Kê, chống dựa vào vật khác",
    trap: "Hay ra ở câu nâng cao 550+! Nghe 'próp-tơ-genst' là nghĩ ngay đồ vật dựng dựa tường.",
    example: "A sign has been propped against the door.",
    exampleVi: "Một tấm biển đã được dựng tựa vào cánh cửa."
  },
  {
    id: "v1_12", group: "p1_objects", core: true,
    phrase: "parked along / parked in",
    speakWord: "parked along, parked in",
    audioPairs: [{"en":"parked along","vi":"Đỗ xe dọc theo đường","ex":"Some cars are parked along the street.","exVi":"Một vài chiếc ô tô đang đỗ dọc theo con phố."},{"en":"parked in","vi":"Đỗ xe ở trong bãi","ex":"There are some vehicles parked in a lot.","exVi":"Có một vài chiếc xe đang đỗ trong bãi."}],
    linking: "pác-tơ-long / pác-tin",
    meaning: "Đỗ, đậu xe",
    trap: "Nối âm 'parked along' → 'pác-tơ-long'. Phân biệt 'parked' (đứng yên) vs 'driving' (đang chạy).",
    example: "Some cars are parked along the street.",
    exampleVi: "Một vài chiếc ô tô đang đỗ dọc theo con phố."
  },
  {
    id: "v1_13", group: "p1_objects", core: true,
    phrase: "folded up",
    speakWord: "folded up",
    linking: "fâu-địt-ắp",
    meaning: "Được gấp gọn lại",
    trap: "Đuôi '-ded' đọc rõ thành 2 âm tiết 'fâu-địt'.",
    example: "Some chairs have been folded up against a wall.",
    exampleVi: "Một số chiếc ghế đã được gấp gọn dựa vào tường."
  },
  {
    id: "v1_14", group: "p1_objects", core: true,
    phrase: "rolled up",
    speakWord: "rolled up",
    linking: "râu-l-đắp",
    meaning: "Được cuộn tròn lại",
    trap: "Chú ý âm 'r' đầu chữ 'rolled' để tránh nghe nhầm thành 'hold up'.",
    example: "A rug has been rolled up in the corner.",
    exampleVi: "Một tấm thảm đã được cuộn tròn ở góc phòng."
  },
  {
    id: "v1_15", group: "p1_objects", core: false,
    phrase: "scattered on / across",
    speakWord: "scattered on, scattered across",
    audioPairs: [{"en":"scattered on","vi":"Nằm rải rác trên bề mặt","ex":"Some papers are scattered on a desk.","exVi":"Một vài tờ giấy nằm rải rác trên bàn."},{"en":"scattered across","vi":"Nằm rải rác khắp lối","ex":"Some leaves are scattered across the path.","exVi":"Một ít lá rụng nằm rải rác trên lối đi."}],
    linking: "sca-tơ-đon / sca-tơ-đơ-crót",
    meaning: "Nằm rải rác lộn xộn",
    trap: "Ngược nghĩa với 'arranged / stacked neatly' (xếp gọn gàng).",
    example: "Some papers are scattered on a desk.",
    exampleVi: "Một vài tờ giấy nằm rải rác trên bàn."
  },
  {
    id: "v1_16", group: "p1_objects", core: true,
    phrase: "laid out / set out",
    speakWord: "laid out, set out",
    audioPairs: [{"en":"laid out","vi":"Được bày biện sẵn sàng","ex":"Some food has been laid out on a table.","exVi":"Một ít đồ ăn đã được bày biện sẵn trên bàn."},{"en":"set out","vi":"Được dọn bày sẵn ra","ex":"Some plates have been set out for a meal.","exVi":"Một số chiếc đĩa đã được dọn sẵn cho bữa ăn."}],
    linking: "lây-đao / sét-tao",
    meaning: "Được bày biện sẵn sàng",
    trap: "Cả 'laid out' và 'set out' đều rất hay xuất hiện trong tranh bàn ăn/buffet.",
    example: "Some food has been laid out on a table.",
    exampleVi: "Một ít đồ ăn đã được bày biện sẵn trên bàn."
  },
  {
    id: "v1_17", group: "p1_objects", core: true,
    phrase: "covered with / in",
    speakWord: "covered with, covered in",
    audioPairs: [{"en":"covered with","vi":"Được phủ bởi khăn, bạt","ex":"The tables are covered with white cloths.","exVi":"Những chiếc bàn được phủ bằng khăn trải màu trắng."},{"en":"covered in","vi":"Bị phủ kín bởi tuyết, lá","ex":"The ground is covered in fallen leaves.","exVi":"Mặt đất phủ kín lá rụng."}],
    linking: "ca-vơ-đờ-uýt / ca-vơ-đin",
    meaning: "Được phủ, che kín",
    trap: "Dùng cho khăn trải bàn, tuyết, bạt che (còn che nắng bằng ô/mái hiên dùng 'shaded by').",
    example: "The tables are covered with white cloths.",
    exampleVi: "Những chiếc bàn được phủ bằng khăn trải màu trắng."
  },
  {
    id: "v1_18", group: "p1_objects", core: true,
    phrase: "filled with",
    speakWord: "filled with",
    linking: "fiu-đờ-uýt",
    meaning: "Chứa đầy, đầy ắp",
    trap: "Tranh tả vật dùng 'is/are filled with' (đã đầy sẵn); tranh có người rót dùng 'is filling' (đang đổ đầy).",
    example: "The shelves are filled with books.",
    exampleVi: "Các kệ chứa đầy sách."
  },
  {
    id: "v1_19", group: "p1_objects", core: true,
    phrase: "occupied / unoccupied / empty",
    speakWord: "occupied, unoccupied, empty",
    audioPairs: [{"en":"occupied","vi":"Có người ngồi","ex":"All of the seats are occupied.","exVi":"Tất cả các chỗ ngồi đều đang có người ngồi."},{"en":"unoccupied","vi":"Trống, không có người ngồi","ex":"Most of the seats are unoccupied.","exVi":"Hầu hết các chỗ ngồi đều đang trống."},{"en":"empty","vi":"Trống rỗng, không có người","ex":"A dining area is empty.","exVi":"Một khu vực ăn uống đang trống rỗng."}],
    linking: "óc-kiu-pai / ăn-óc-kiu-pai / em-ti",
    meaning: "Có người ngồi, ngược lại là trống rỗng",
    trap: "Nghe kỹ chữ 'un-' ở đầu và từ 'empty'! 'All seats are occupied' (kín chỗ) ≠ 'A dining area is empty / unoccupied / vacant' (trống không).",
    example: "A dining area is empty.",
    exampleVi: "Một khu vực ăn uống đang trống rỗng."
  },
  {
    id: "v1_20", group: "p1_objects", core: true,
    phrase: "placed / positioned",
    speakWord: "placed, positioned",
    audioPairs: [{"en":"placed","vi":"Được đặt ở vị trí","ex":"A plant has been placed next to the door.","exVi":"Một chậu cây đã được đặt ngay cạnh cửa."},{"en":"positioned","vi":"Được bố trí, đặt ở vị trí","ex":"A lamp is positioned near the window.","exVi":"Một chiếc đèn được đặt gần cửa sổ."}],
    linking: "plây-st / pơ-zi-sừn-đờ",
    meaning: "Được đặt ở một vị trí",
    trap: "Từ cực đa năng — thường đi kèm giới từ chỉ vị trí (beside, next to, in front of, near).",
    example: "A plant has been placed next to the door.",
    exampleVi: "Một chậu cây đã được đặt ngay cạnh cửa."
  },
  {
    id: "v1_21", group: "p1_objects", core: true,
    phrase: "lying on / lying around",
    speakWord: "lying on, lying around",
    audioPairs: [{"en":"lying on","vi":"Đang nằm trên bề mặt","ex":"There are some books lying on a table.","exVi":"Có một vài cuốn sách đang nằm trên bàn."},{"en":"lying around","vi":"Nằm rải rác xung quanh","ex":"Some papers are lying around the desk.","exVi":"Một vài tờ giấy đang nằm rải rác quanh bàn."}],
    linking: "lai-ing-on / lai-ing ơ-rao",
    meaning: "Nằm ngang trên mặt, nằm vương vãi",
    trap: "Phân biệt 'lying' (đang nằm) ≠ 'lining' (xếp hàng dọc) — nghe kỹ âm 'n' ở giữa!",
    example: "There are some books lying on a table.",
    exampleVi: "Có một vài cuốn sách đang nằm trên bàn."
  },
  {
    id: "v1_22", group: "p1_objects", core: false,
    phrase: "casting a shadow",
    speakWord: "casting a shadow",
    linking: "cát-sting ơ sha-đâu",
    meaning: "Đổ bóng xuống mặt đất",
    trap: "Câu tả vật mức 550+ khi tranh ngoài trời có nắng chiếu tạo bóng đổ rất rõ.",
    example: "Some trees are casting shadows on the ground.",
    exampleVi: "Một vài cái cây đang đổ bóng xuống mặt đất."
  },
  {
    id: "v1_23", group: "p1_objects", core: false,
    phrase: "overlooking",
    speakWord: "overlooking",
    linking: "âu-vơ-lúc-king",
    meaning: "Nhìn ra hướng nào đó",
    trap: "KHÔNG có nghĩa là 'bỏ qua' trong Part 1 — luôn chỉ vị trí hướng tầm nhìn ra cảnh quan.",
    example: "There's a balcony overlooking the water.",
    exampleVi: "Có một ban công nhìn ra mặt nước."
  },
  {
    id: "v1_24", group: "p1_objects", core: false,
    phrase: "paved / unpaved",
    speakWord: "paved, unpaved",
    audioPairs: [{"en":"paved","vi":"Đã lát gạch, trải nhựa","ex":"There's a paved walkway through the park.","exVi":"Có một lối đi lát gạch xuyên qua công viên."},{"en":"unpaved","vi":"Đường đất chưa trải nhựa","ex":"A woman is walking along an unpaved path.","exVi":"Một người phụ nữ đang đi dọc con đường đất."}],
    linking: "pây-vđờ / ăn-pây-vđờ",
    meaning: "Đã lát gạch, ngược lại là đường đất",
    trap: "Hay đi với 'walkway / path / road / courtyard'.",
    example: "There's a paved walkway through the park.",
    exampleVi: "Có một lối đi lát gạch xuyên qua công viên."
  },
  {
    id: "v1_25", group: "p1_objects", core: true,
    phrase: "under construction",
    speakWord: "under construction",
    linking: "ăn-đơ cơn-strắc-sừn",
    meaning: "Đang thi công xây dựng",
    trap: "Tranh công trường KHÔNG có công nhân → chọn 'under construction', vẫn LOẠI 'is being built'!",
    example: "A building is under construction.",
    exampleVi: "Một tòa nhà đang trong quá trình thi công."
  },
  {
    id: "v1_26", group: "p1_objects", core: true,
    phrase: "sitting / resting (on)",
    speakWord: "sitting on, resting on",
    audioPairs: [{"en":"sitting on","vi":"Đồ vật đang đặt nằm yên trên","ex":"A laptop is sitting on a desk.","exVi":"Một chiếc laptop đang đặt nằm yên trên bàn làm việc."},{"en":"resting on","vi":"Đang tựa nằm yên trên","ex":"A mug is resting on a counter.","exVi":"Một chiếc cốc đang đặt nằm yên trên quầy."}],
    linking: "sít-ting-on / rét-sting-on",
    meaning: "Đồ vật đặt đứng yên, tựa yên trên mặt",
    trap: "BẪY '-ing' FULL VẬT! 'sitting' KHÔNG chỉ dùng cho người — đồ vật nằm yên trên bàn vẫn dùng 'is sitting on' (KHÔNG được gạch!).",
    example: "A laptop is sitting on a desk.",
    exampleVi: "Một chiếc laptop đang đặt nằm yên trên bàn làm việc."
  },
  {
    id: "v1_27", group: "p1_objects", core: true,
    phrase: "blocking",
    speakWord: "blocking",
    linking: "blóc-king",
    meaning: "Đang chắn ngang lối đi",
    trap: "V-ing trạng thái tĩnh hợp lệ ở tranh KHÔNG có người! Đừng thấy đuôi '-ing' mà loại nhầm (chỉ loại 'is being blocked').",
    example: "Some boxes are blocking a doorway.",
    exampleVi: "Một vài chiếc hộp đang chắn ngang lối ra vào."
  },
  {
    id: "v1_28", group: "p1_objects", core: true,
    phrase: "stretching / leading (to)",
    speakWord: "stretching across, leading to",
    audioPairs: [{"en":"stretching across","vi":"Kéo dài ngang qua","ex":"There's a bridge stretching across a river.","exVi":"Có một cây cầu bắc dài ngang qua con sông."},{"en":"leading to","vi":"Dẫn lối tới đâu đó","ex":"There's a staircase leading to the second floor.","exVi":"Có một cầu thang dẫn lên tầng hai."}],
    linking: "strét-ching ơ-crót / li-đing-tu",
    meaning: "Kéo dài ngang qua, dẫn lối tới",
    trap: "Tả cầu bắc qua sông, cầu thang/lối đi dẫn tới đâu → dùng được '-ing' dù tranh không có người (đừng gạch nhầm!).",
    example: "There's a bridge stretching across a river.",
    exampleVi: "Có một cây cầu bắc dài ngang qua con sông."
  },
  {
    id: "v1_29", group: "p1_objects", core: true,
    phrase: "spread out (on)",
    speakWord: "spread out on",
    linking: "spre-đao-ton",
    meaning: "Được bày trải rộng trên bề mặt",
    trap: "Bẫy trực tiếp với 'stacked' (xếp chồng cao) vs 'spread out' (trải phẳng rộng trên bàn/thảm). Nếu có người đang làm thì băng đọc 'spreading a blanket' (đang trải chăn).",
    example: "Some books are spread out on a table.",
    exampleVi: "Một số cuốn sách được bày trải ra trên bàn."
  },
  {
    id: "v1_30", group: "p1_objects", core: true,
    phrase: "left open / have been opened",
    speakWord: "left open, have been opened",
    audioPairs: [{"en":"left open","vi":"Được để mở sẵn","ex":"Some binders have been left open.","exVi":"Một số bìa hồ sơ đã được để mở sẵn."},{"en":"have been opened","vi":"Đã được bung mở sẵn","ex":"Umbrellas have been opened over the tables.","exVi":"Những chiếc ô đã được mở phía trên các chiếc bàn."}],
    linking: "lép-tâu-pừn / hép-bin âu-pừn-đờ",
    meaning: "Được để mở, hoặc đã bung mở sẵn",
    trap: "'left' ở đây nghĩa là 'để mở sẵn' (KHÔNG phải 'bên trái')! Rất hay gặp cụm 'has/have been left open' (cửa/tủ/bìa hồ sơ đang mở sẵn).",
    example: "Some binders have been left open.",
    exampleVi: "Một số bìa hồ sơ đã được để mở sẵn."
  },
  {
    id: "v1_31", group: "p1_objects", core: true,
    phrase: "crowded with",
    speakWord: "crowded with",
    linking: "crao-địt-uýt",
    meaning: "Đông nghịt người",
    trap: "Trạng thái đông đúc ở lối đi, quảng trường, bến tàu — đối lập trực tiếp với 'empty / unoccupied'.",
    example: "A walkway is crowded with people.",
    exampleVi: "Một lối đi bộ đang đông nghịt người."
  },
  {
    id: "v1_32", group: "p1_objects", core: false,
    phrase: "illuminated (by)",
    speakWord: "illuminated by",
    linking: "i-lu-mi-nây-tịt bai",
    meaning: "Được chiếu sáng bởi đèn",
    trap: "Từ tủ ETS đồng nghĩa 'lit by' tả phòng/khu vực có đèn sáng. Bắt âm nhấn 'i-LU-mi-nây-tịt'!",
    example: "A seating area is illuminated by lamps.",
    exampleVi: "Một khu vực chỗ ngồi được chiếu sáng bởi những chiếc đèn."
  },
  {
    id: "v1_33", group: "p1_objects", core: false,
    phrase: "shading",
    speakWord: "shading",
    linking: "sây-đing",
    meaning: "Đang che bóng mát",
    trap: "V-ing trạng thái tĩnh hợp lệ ở tranh KHÔNG có người (tán cây che bóng ghế) — đừng thấy đuôi '-ing' mà loại nhầm!",
    example: "Some trees are shading the benches.",
    exampleVi: "Một số cái cây đang che bóng mát cho các băng ghế."
  },
  {
    id: "v1_34", group: "p1_objects", core: false,
    phrase: "drawn (across)",
    speakWord: "drawn across",
    linking: "đro-nơ-crót",
    meaning: "Rèm được kéo che ngang cửa sổ",
    trap: "Bẫy đa nghĩa kinh điển: 'draw a curtain' = KÉO RÈM, không phải vẽ tranh! Tranh vắng người chỉ chọn 'has been drawn' (loại 'is being drawn').",
    example: "A curtain has been drawn across a window.",
    exampleVi: "Một tấm rèm đã được kéo che ngang cửa sổ."
  },

  // ==================== NHÓM 2: NGƯỜI TÁC ĐỘNG LÊN ĐỒ VẬT (A man / A woman / He's / She's / They're / One of the... / is being V3) ====================
  {
    id: "v2_1", group: "p1_actions", core: true,
    phrase: "holding / holding up",
    speakWord: "holding, holding up",
    audioPairs: [{"en":"holding","vi":"Đang cầm, nắm trong tay","ex":"The woman is holding a folder in her hand.","exVi":"Người phụ nữ đang cầm một tập hồ sơ trên tay."},{"en":"holding up","vi":"Đang giơ lên cao","ex":"A man is holding up his phone.","exVi":"Một người đàn ông đang giơ điện thoại lên cao."}],
    linking: "hâu-l-đing / hâu-l-đing-ắp",
    meaning: "Đang cầm trong tay, hoặc giơ lên cao",
    trap: "'holding up' (giơ điện thoại/sách/ô lên cao — 3/3 là đáp án đúng ETS 2026!). Khác 'reaching for' (mới vươn tay tới chưa cầm chắc).",
    example: "A man is holding up his phone.",
    exampleVi: "Một người đàn ông đang giơ điện thoại lên cao."
  },
  {
    id: "v2_2", group: "p1_actions", core: true,
    phrase: "reaching for",
    speakWord: "reaching for",
    linking: "ri-ching-fo",
    meaning: "Đang với tay tới",
    trap: "Bẫy kinh điển với 'holding'! Thấy cánh tay giơ lên kệ cao → chọn 'reaching for'.",
    example: "One of the women is reaching for a book on a shelf.",
    exampleVi: "Một trong những người phụ nữ đang với tay lấy cuốn sách trên kệ."
  },
  {
    id: "v2_3", group: "p1_actions", core: true,
    phrase: "picking up",
    speakWord: "picking up",
    linking: "píc-king-ắp",
    meaning: "Đang nhặt lên, cầm lên",
    trap: "Động tác nhấc từ dưới lên bằng tay — nhẹ hơn 'lifting' (nhấc vật nặng bằng 2 tay).",
    example: "He's picking up a bag from the floor.",
    exampleVi: "Anh ấy đang nhặt một chiếc túi từ dưới sàn lên."
  },
  {
    id: "v2_4", group: "p1_actions", core: true,
    phrase: "carrying",
    speakWord: "carrying",
    linking: "ke-ri-ing",
    meaning: "Đang mang, xách, bưng bê",
    trap: "Khác 'wearing' (đeo/mặc trên người) và 'pushing' (đẩy xe).",
    example: "A woman is carrying a tray of drinks.",
    exampleVi: "Một người phụ nữ đang bưng một khay đồ uống."
  },
  {
    id: "v2_5", group: "p1_actions", core: true,
    phrase: "lifting",
    speakWord: "lifting",
    linking: "líf-ting",
    meaning: "Đang nhấc bổng vật nặng",
    trap: "Nghe kỹ âm 'f' của 'lifting' tránh nhầm với 'leaving' (rời đi).",
    example: "The men are lifting a heavy box.",
    exampleVi: "Những người đàn ông đang nhấc một chiếc hộp nặng lên."
  },
  {
    id: "v2_6", group: "p1_actions", core: true,
    phrase: "pushing",
    speakWord: "pushing",
    linking: "pu-shing",
    meaning: "Đang đẩy",
    trap: "Phân biệt hướng tay với 'pulling' (kéo về phía mình).",
    example: "A man is pushing a cart down an aisle.",
    exampleVi: "Một người đàn ông đang đẩy chiếc xe đẩy dọc lối đi."
  },
  {
    id: "v2_7", group: "p1_actions", core: true,
    phrase: "pulling",
    speakWord: "pulling",
    linking: "pu-ling",
    meaning: "Đang kéo",
    trap: "Vali đi phía sau người → 'pulling a suitcase'; xe đẩy phía trước người → 'pushing a cart'.",
    example: "She's pulling a suitcase behind her.",
    exampleVi: "Cô ấy đang kéo một chiếc vali phía sau mình."
  },
  {
    id: "v2_8", group: "p1_actions", core: true,
    phrase: "handing (to/out) / distributing",
    speakWord: "handing to, handing out, distributing",
    audioPairs: [{"en":"handing to","vi":"Đang đưa tận tay cho ai","ex":"A woman is handing a paper to a man.","exVi":"Một người phụ nữ đang đưa tờ giấy tận tay cho người đàn ông."},{"en":"handing out","vi":"Đang phát giấy tờ, tài liệu","ex":"A woman is handing out some papers.","exVi":"Một người phụ nữ đang phát một số tờ giấy."},{"en":"distributing","vi":"Đang phân phát cho mọi người","ex":"She's distributing some envelopes.","exVi":"Cô ấy đang phân phát một số phong bì."}],
    linking: "hen-đing-tu / hen-đing-ao / đít-stri-biu-ting",
    meaning: "Đang đưa tận tay, hoặc phân phát",
    trap: "Phân biệt: 'handing to' (trao 1–1) và 'handing out / distributing' (phát phong bì, giấy tờ cho nhiều người).",
    example: "She's distributing some envelopes.",
    exampleVi: "Cô ấy đang phân phát một số phong bì."
  },
  {
    id: "v2_9", group: "p1_actions", core: true,
    phrase: "pouring (into)",
    speakWord: "pouring into",
    linking: "po-ring in-tu",
    meaning: "Đang rót, đổ chất lỏng",
    trap: "Hay nghe nhầm với 'pulling'. Chú ý trong tranh có ấm/chai đang nghiêng rót nước.",
    example: "She's pouring water into a glass.",
    exampleVi: "Cô ấy đang rót nước vào chiếc ly."
  },
  {
    id: "v2_10", group: "p1_actions", core: true,
    phrase: "wiping / cleaning",
    speakWord: "wiping, cleaning",
    audioPairs: [{"en":"wiping","vi":"Đang lau bằng khăn","ex":"A counter is being wiped down.","exVi":"Một chiếc quầy đang được lau sạch."},{"en":"cleaning","vi":"Đang lau chùi, dọn dẹp","ex":"A man is cleaning a glass window.","exVi":"Một người đàn ông đang lau cửa kính."}],
    linking: "oai-ping / cli-ning",
    meaning: "Đang lau chùi bề mặt",
    trap: "Phân biệt: 'wiping' (lau bằng khăn) ≠ 'sweeping' (quét chổi) ≠ 'mopping' (lau sàn bằng cây lau). Có người lau thì dùng được cả 'is being wiped'.",
    example: "A counter is being wiped down.",
    exampleVi: "Một chiếc quầy đang được lau sạch."
  },
  {
    id: "v2_11", group: "p1_actions", core: true,
    phrase: "sweeping",
    speakWord: "sweeping",
    linking: "xuy-ping",
    meaning: "Đang quét bằng chổi",
    trap: "Phải thấy cây chổi (broom) trong tay! Nếu là cây lau nhà ướt → chọn 'mopping'.",
    example: "A man is sweeping the sidewalk.",
    exampleVi: "Một người đàn ông đang quét vỉa hè."
  },
  {
    id: "v2_12", group: "p1_actions", core: true,
    phrase: "mopping",
    speakWord: "mopping",
    linking: "móp-ping",
    meaning: "Đang lau sàn bằng cây lau",
    trap: "Đừng nhầm với 'sweeping' (quét chổi) hay 'wiping' (lau bàn bằng khăn). Tranh có người cầm cây lau có thể đọc 'The floor is being mopped'.",
    example: "The floor is being mopped.",
    exampleVi: "Sàn nhà đang được lau bằng cây lau sàn."
  },
  {
    id: "v2_13", group: "p1_actions", core: false,
    phrase: "mowing (the lawn)",
    speakWord: "mowing the lawn",
    linking: "mâu-ing đơ lon",
    meaning: "Đang cắt cỏ",
    trap: "'mowing the lawn / grass' là CẮT CỎ bằng máy, KHÔNG phải tỉa cây! Cắt tỉa cây/cành là 'trimming / pruning'.",
    example: "A man is mowing the lawn.",
    exampleVi: "Một người đàn ông đang cắt cỏ."
  },
  {
    id: "v2_14", group: "p1_actions", core: false,
    phrase: "trimming / pruning",
    speakWord: "trimming, pruning",
    audioPairs: [{"en":"trimming","vi":"Đang cắt tỉa cành, cây","ex":"He's trimming some branches from a tree.","exVi":"Anh ấy đang cắt tỉa vài cành cây."},{"en":"pruning","vi":"Đang tỉa gọn bụi cây, hoa","ex":"A woman is pruning some bushes in a garden.","exVi":"Một người phụ nữ đang tỉa bụi cây trong vườn."}],
    linking: "trim-ming / pru-ning",
    meaning: "Đang cắt tỉa cây, bụi cây",
    trap: "Đối trọng trực tiếp với 'mowing' (cắt cỏ). Thấy người cầm kéo tỉa cành/bụi → chọn 'trimming'.",
    example: "He's trimming some branches from a tree.",
    exampleVi: "Anh ấy đang cắt tỉa vài cành cây."
  },
  {
    id: "v2_15", group: "p1_actions", core: true,
    phrase: "adjusting",
    speakWord: "adjusting",
    linking: "ơ-chắt-sting",
    meaning: "Đang điều chỉnh, căn chỉnh",
    trap: "Từ 'vua' của Part 1! Tay chạm vào kính/micro/nút vặn/đồ vật để căn chỉnh → rất hay đúng.",
    example: "The man is adjusting his glasses.",
    exampleVi: "Người đàn ông đang chỉnh lại cặp kính của mình."
  },
  {
    id: "v2_16", group: "p1_actions", core: true,
    phrase: "operating",
    speakWord: "operating",
    linking: "óp-pơ-rây-ting",
    meaning: "Đang vận hành máy móc",
    trap: "Cả máy văn phòng lớn lẫn máy công trường đều dùng 'operating machinery / equipment'.",
    example: "A man is operating a piece of machinery.",
    exampleVi: "Một người đàn ông đang vận hành một thiết bị máy móc."
  },
  {
    id: "v2_17", group: "p1_actions", core: true,
    phrase: "fixing / repairing",
    speakWord: "fixing, repairing",
    audioPairs: [{"en":"fixing","vi":"Đang sửa chữa đồ hỏng","ex":"A man is fixing a light on the ceiling.","exVi":"Một người đàn ông đang sửa chiếc đèn trên trần."},{"en":"repairing","vi":"Đang sửa chữa thiết bị, xe","ex":"A bicycle is being repaired.","exVi":"Một chiếc xe đạp đang được sửa chữa."}],
    linking: "fíc-sing / ri-pe-ring",
    meaning: "Đang sửa chữa",
    trap: "Nếu chỉ đang nhìn kiểm tra chưa dùng dụng cụ sửa → ưu tiên 'inspecting / examining'. Tranh có thợ đang sửa hay dùng 'is being repaired'.",
    example: "A man is fixing a light on the ceiling.",
    exampleVi: "Một người đàn ông đang sửa chiếc đèn trên trần."
  },
  {
    id: "v2_18", group: "p1_actions", core: true,
    phrase: "typing / writing",
    speakWord: "typing, writing",
    audioPairs: [{"en":"typing","vi":"Đang đánh máy","ex":"She's typing on a keyboard.","exVi":"Cô ấy đang gõ trên bàn phím."},{"en":"writing","vi":"Đang viết tay","ex":"A man is writing in a notebook.","exVi":"Một người đàn ông đang viết vào sổ tay."}],
    linking: "tai-ping / rai-ting",
    meaning: "Đang đánh máy, hoặc viết tay",
    trap: "ETS cực thích gài bẫy lẫn 2 từ này! Nhìn kỹ tay trên bàn phím (typing) hay cầm bút (writing).",
    example: "She's typing on a keyboard.",
    exampleVi: "Cô ấy đang gõ trên bàn phím."
  },
  {
    id: "v2_19", group: "p1_actions", core: true,
    phrase: "loading / unloading",
    speakWord: "loading, unloading",
    audioPairs: [{"en":"loading","vi":"Đang chất hàng lên","ex":"Some boxes are being loaded onto a truck.","exVi":"Một số thùng hàng đang được chất lên xe tải."},{"en":"unloading","vi":"Đang dỡ hàng xuống","ex":"The men are unloading boxes from a van.","exVi":"Những người đàn ông đang dỡ các thùng hàng xuống khỏi xe."}],
    linking: "lâu-đing / ăn-lâu-đing",
    meaning: "Đang chất hàng lên, hoặc dỡ hàng xuống",
    trap: "Nghe kỹ chữ 'un-' ở đầu (loading = chất lên ≠ unloading = dỡ xuống)! Nếu trong tranh CÓ người đang chất hàng, băng hay đọc 'Some boxes are being loaded' → vẫn chọn được.",
    example: "Some boxes are being loaded onto a truck.",
    exampleVi: "Một số thùng hàng đang được chất lên xe tải."
  },
  {
    id: "v2_20", group: "p1_actions", core: true,
    phrase: "hanging up",
    speakWord: "hanging up",
    linking: "hăng-ing-ắp",
    meaning: "Đang treo đồ lên",
    trap: "Phân biệt: 'hanging up a coat' (người đang treo lên) ≠ 'coats are hanging' (áo đang treo sẵn).",
    example: "A woman is hanging up a jacket on a rack.",
    exampleVi: "Một người phụ nữ đang treo áo khoác lên giá."
  },
  {
    id: "v2_21", group: "p1_actions", core: true,
    phrase: "filling (up / out / with)",
    speakWord: "filling up, filling out, filling with",
    audioPairs: [{"en":"filling up","vi":"Đang đổ đầy, rót đầy","ex":"A man is filling up a water bottle.","exVi":"Một người đàn ông đang rót đầy chai nước."},{"en":"filling out","vi":"Đang điền vào đơn","ex":"The woman is filling out a form.","exVi":"Người phụ nữ đang điền vào một mẫu đơn."},{"en":"filling with","vi":"Đang bỏ đầy đồ vào túi","ex":"A customer is filling a bag with groceries.","exVi":"Một khách hàng đang bỏ hàng tạp hóa vào túi."}],
    linking: "fiu-ling-ắp / fiu-ling-ao / fiu-ling-uýt",
    meaning: "Đang đổ đầy, bỏ đồ vào, hoặc điền đơn",
    trap: "Bẫy đồng âm với 'filing' (lưu hồ sơ)! 'filling a bag with groceries' = đang bỏ đồ vào túi; 'filled with' = vật đã đầy sẵn.",
    example: "A customer is filling a bag with groceries.",
    exampleVi: "Một khách hàng đang bỏ hàng tạp hóa vào túi."
  },
  {
    id: "v2_22", group: "p1_actions", core: false,
    phrase: "watering",
    speakWord: "watering",
    linking: "wo-tơ-ring",
    meaning: "Đang tưới cây",
    trap: "Rất hay xuất hiện trong tranh sân vườn, ban công hoặc cửa hàng hoa.",
    example: "She's watering some potted plants.",
    exampleVi: "Cô ấy đang tưới một vài chậu cây cảnh."
  },
  {
    id: "v2_23", group: "p1_actions", core: true,
    phrase: "sorting / organizing",
    speakWord: "sorting, organizing",
    audioPairs: [{"en":"sorting","vi":"Đang phân loại giấy tờ, đồ","ex":"They're sorting some documents on a table.","exVi":"Họ đang phân loại một số tài liệu trên bàn."},{"en":"organizing","vi":"Đang sắp xếp gọn gàng","ex":"She's organizing some folders on a shelf.","exVi":"Cô ấy đang sắp xếp lại các tập hồ sơ trên kệ."}],
    linking: "so-ting / o-gơ-nai-zing",
    meaning: "Đang phân loại, sắp xếp",
    trap: "Thường thấy người đứng cạnh nhiều giấy tờ/bưu kiện chia thành từng xấp.",
    example: "They're sorting some documents on a table.",
    exampleVi: "Họ đang phân loại một số tài liệu trên bàn."
  },
  {
    id: "v2_24", group: "p1_actions", core: false,
    phrase: "folding / unfolding",
    speakWord: "folding, unfolding",
    audioPairs: [{"en":"folding","vi":"Đang gấp gọn","ex":"A woman is folding some clothes.","exVi":"Một người phụ nữ đang gấp một ít quần áo."},{"en":"unfolding","vi":"Đang mở ra","ex":"He's unfolding a large map on a table.","exVi":"Anh ấy đang mở rộng một tấm bản đồ lớn trên bàn."}],
    linking: "fâu-l-đing / ăn-fâu-l-đing",
    meaning: "Đang gấp gọn, hoặc mở trải ra",
    trap: "Phân biệt 'folding' (người đang gấp) vs 'folded' (đồ đã gấp gọn nằm yên).",
    example: "A woman is folding some clothes.",
    exampleVi: "Một người phụ nữ đang gấp một ít quần áo."
  },
  {
    id: "v2_25", group: "p1_actions", core: true,
    phrase: "opening / closing",
    speakWord: "opening, closing",
    audioPairs: [{"en":"opening","vi":"Đang mở ra","ex":"He's opening the door of a car.","exVi":"Anh ấy đang mở cửa một chiếc ô tô."},{"en":"closing","vi":"Đang đóng lại","ex":"She's closing a drawer at her desk.","exVi":"Cô ấy đang đóng ngăn kéo tại bàn làm việc."}],
    linking: "âu-pơ-ning / clâu-zing",
    meaning: "Đang mở ra, hoặc đóng lại",
    trap: "Động từ 450+ cực hay ra! Nhìn kỹ tay đang chạm tay nắm cửa/ngăn kéo để mở hay đóng.",
    example: "He's opening the door of a car.",
    exampleVi: "Anh ấy đang mở cửa một chiếc ô tô."
  },
  {
    id: "v2_26", group: "p1_actions", core: true,
    phrase: "working on (a computer) / using",
    speakWord: "working on a computer, using",
    audioPairs: [{"en":"working on a computer","vi":"Đang làm việc trên máy tính","ex":"One of the men is working on a computer.","exVi":"Một trong những người đàn ông đang làm việc trên máy tính."},{"en":"using","vi":"Đang sử dụng thiết bị","ex":"A woman is using a copy machine.","exVi":"Một người phụ nữ đang sử dụng máy photocopy."}],
    linking: "wơ-king-on / diu-zing",
    meaning: "Đang làm việc trên máy tính, sử dụng thiết bị",
    trap: "Câu siêu dễ ăn điểm ở tranh văn phòng có 1 người ngồi trước màn hình máy tính!",
    example: "One of the men is working on a computer.",
    exampleVi: "Một trong những người đàn ông đang làm việc trên máy tính."
  },
  {
    id: "v2_27", group: "p1_actions", core: true,
    phrase: "serving / preparing (food)",
    speakWord: "serving food, preparing food",
    audioPairs: [{"en":"serving food","vi":"Đang phục vụ đồ ăn","ex":"A woman is serving food at a table.","exVi":"Một người phụ nữ đang phục vụ đồ ăn tại bàn."},{"en":"preparing food","vi":"Đang chuẩn bị đồ ăn","ex":"Some food is being prepared in a kitchen.","exVi":"Một ít thức ăn đang được chuẩn bị trong bếp."}],
    linking: "sơ-ving / pri-pe-ring",
    meaning: "Đang phục vụ, hoặc chuẩn bị đồ ăn",
    trap: "Đầu bếp trong bếp → 'preparing food' (hoặc 'Food is being prepared'); nhân viên bê ra bàn → 'serving food'.",
    example: "A woman is serving food at a table.",
    exampleVi: "Một người phụ nữ đang phục vụ đồ ăn tại bàn."
  },
  {
    id: "v2_28", group: "p1_actions", core: true,
    phrase: "washing",
    speakWord: "washing",
    linking: "wó-shing",
    meaning: "Đang rửa bát đĩa, cửa sổ",
    trap: "Cực dễ nghe nhầm với 'watching' (đang xem)! Thấy bồn rửa/nước/lau rửa kính → 'washing' (rất hay là đáp án đúng).",
    example: "She's washing some dishes.",
    exampleVi: "Cô ấy đang rửa một ít bát đĩa."
  },
  {
    id: "v2_29", group: "p1_actions", core: true,
    phrase: "cutting up / slicing",
    speakWord: "cutting up, slicing",
    audioPairs: [{"en":"cutting up","vi":"Đang cắt nhỏ rau củ","ex":"He's cutting up some vegetables.","exVi":"Anh ấy đang cắt một ít rau củ."},{"en":"slicing","vi":"Đang thái lát thực phẩm","ex":"He's slicing bread on a cutting board.","exVi":"Anh ấy đang cắt bánh mì trên thớt."}],
    linking: "cắt-ting-ắp / slai-sing",
    meaning: "Đang cắt, thái thực phẩm",
    trap: "Phải thấy dao và thớt ('cutting board') đang cắt đồ ăn; hay bị gài bẫy chung với 'wiping down a counter'.",
    example: "He's cutting up some vegetables.",
    exampleVi: "Anh ấy đang cắt một ít rau củ."
  },
  {
    id: "v2_30", group: "p1_actions", core: true,
    phrase: "vacuuming",
    speakWord: "vacuuming",
    linking: "vác-kiu-ming",
    meaning: "Đang hút bụi thảm",
    trap: "Mảnh ghép thứ 4 của bộ dọn dẹp: wiping (lau khăn) ≠ sweeping (quét chổi) ≠ mopping (lau sàn) ≠ vacuuming (máy hút bụi).",
    example: "He's vacuuming a carpet.",
    exampleVi: "Anh ấy đang hút bụi một tấm thảm."
  },
  {
    id: "v2_31", group: "p1_actions", core: true,
    phrase: "painting",
    speakWord: "painting",
    linking: "pên-ting",
    meaning: "Đang sơn tường, lan can",
    trap: "Phân biệt: động từ 'is/are painting' (phải thấy người cầm cọ/con lăn sơn tường hoặc lan can) ≠ danh từ 'a painting' (bức tranh treo tường).",
    example: "The men are painting a wall.",
    exampleVi: "Những người đàn ông đang sơn một bức tường."
  },
  {
    id: "v2_32", group: "p1_actions", core: true,
    phrase: "tying",
    speakWord: "tying",
    linking: "tai-ing",
    meaning: "Đang buộc dây",
    trap: "Dễ nghe nhầm 'typing' (đánh máy — có âm 'p') hoặc 'trying' (thử đồ — có âm 'r'). Hay gặp 'tying a shoe' hoặc 'tied up at a dock'.",
    example: "The woman is tying her shoe.",
    exampleVi: "Người phụ nữ đang buộc dây giày."
  },
  {
    id: "v2_33", group: "p1_actions", core: true,
    phrase: "turning on / turning off",
    speakWord: "turning on, turning off",
    audioPairs: [{"en":"turning on","vi":"Đang bật đèn, thiết bị","ex":"The woman is turning on a lamp.","exVi":"Người phụ nữ đang bật một chiếc đèn."},{"en":"turning off","vi":"Đang tắt thiết bị","ex":"He's turning off a computer monitor.","exVi":"Anh ấy đang tắt màn hình máy tính."}],
    linking: "tơ-ning-on / tơ-ning-of",
    meaning: "Đang bật, hoặc tắt thiết bị",
    trap: "Bẫy kinh điển tranh văn phòng: đèn đang sáng sẵn nhưng tay KHÔNG chạm công tắc → LOẠI 'turning on'!",
    example: "The woman is turning on a lamp.",
    exampleVi: "Người phụ nữ đang bật một chiếc đèn."
  },
  {
    id: "v2_34", group: "p1_actions", core: true,
    phrase: "playing (an instrument)",
    speakWord: "playing instruments",
    linking: "plây-ing in-strơ-mừnts",
    meaning: "Đang chơi nhạc cụ",
    trap: "Câu siêu dễ ăn điểm 450+ cho tranh ban nhạc! ETS thích dùng từ gọi chung 'musicians' + 'instruments' thay cho tên từng nhạc cụ.",
    example: "Some musicians are playing instruments.",
    exampleVi: "Một số nhạc công đang chơi nhạc cụ."
  },
  {
    id: "v2_35", group: "p1_actions", core: false,
    phrase: "scanning / counting",
    speakWord: "scanning, counting",
    audioPairs: [{"en":"scanning","vi":"Đang quét mã hàng","ex":"A cashier is scanning an item.","exVi":"Một thu ngân đang quét mã một món hàng."},{"en":"counting","vi":"Đang đếm tiền, đếm đồ","ex":"A cashier is counting some money.","exVi":"Một thu ngân đang đếm một ít tiền."}],
    linking: "ske-ning / caon-ting",
    meaning: "Đang quét mã, hoặc đếm tiền",
    trap: "Cặp bẫy bối cảnh quầy thu ngân ('cashier'): soi kỹ tay đang quét mã ('scanning') hay đếm tiền ('counting').",
    example: "A cashier is scanning an item.",
    exampleVi: "Một thu ngân đang quét mã một món hàng."
  },
  {
    id: "v2_36", group: "p1_actions", core: false,
    phrase: "filing",
    speakWord: "filing",
    linking: "fai-ling",
    meaning: "Đang sắp xếp, lưu tài liệu vào tủ",
    trap: "Bẫy đồng âm kinh điển với 'filling' ('fiu-ling')! 'filing documents' = cất/lưu tài liệu vào tủ hồ sơ; 'filling out' = cầm bút điền đơn.",
    example: "He's filing some documents.",
    exampleVi: "Anh ấy đang sắp xếp lưu một số tài liệu."
  },
  {
    id: "v2_37", group: "p1_actions", core: false,
    phrase: "installing",
    speakWord: "installing",
    linking: "in-sto-ling",
    meaning: "Đang lắp đặt mới",
    trap: "Lắp đặt mới cửa/mái hiên/thiết bị — khác 'fixing / repairing' (sửa đồ hỏng). Hay ra bẫy 'is being installed' ở tranh không có thợ.",
    example: "He's installing a door.",
    exampleVi: "Anh ấy đang lắp đặt một cánh cửa."
  },
  {
    id: "v2_38", group: "p1_actions", core: false,
    phrase: "lowering / raising",
    speakWord: "lowering, raising",
    audioPairs: [{"en":"lowering","vi":"Đang hạ xuống","ex":"Some blinds are being lowered.","exVi":"Một số tấm rèm sáo đang được hạ xuống."},{"en":"raising","vi":"Đang kéo lên, nâng lên","ex":"A man is raising a window shade.","exVi":"Một người đàn ông đang kéo tấm che cửa sổ lên."}],
    linking: "lâu-ơ-ring / rây-zing",
    meaning: "Đang hạ xuống, hoặc kéo lên",
    trap: "Khi có người cầm dây kéo rèm sáo hoặc màn chiếu, băng hay đọc 'are being lowered' (đang được hạ xuống).",
    example: "Some blinds are being lowered.",
    exampleVi: "Một số tấm rèm sáo đang được hạ xuống."
  },
  {
    id: "v2_39", group: "p1_actions", core: false,
    phrase: "wrapping",
    speakWord: "wrapping",
    linking: "ráp-ping",
    meaning: "Đang quấn, gói hàng",
    trap: "Chữ 'w' câm hoàn toàn ('ráp-ping'), dễ nghe nhầm thành 'dropping'! Hay gặp ở tranh kho hàng ('wrapping a pallet / box').",
    example: "A worker is wrapping a pallet.",
    exampleVi: "Một công nhân đang quấn màng bọc một tấm pallet."
  },
  {
    id: "v2_40", group: "p1_actions", core: false,
    phrase: "weighing",
    speakWord: "weighing",
    linking: "uây-ing",
    meaning: "Đang cân hàng hóa",
    trap: "Âm 'gh' câm hoàn toàn — đọc là 'uây-ing', cực dễ nhầm 'waiting' (chờ) hoặc 'waving' (vẫy tay)! Phải thấy cái cân mới chọn.",
    example: "Some produce is being weighed.",
    exampleVi: "Một số nông sản đang được cân."
  },
  {
    id: "v2_41", group: "p1_actions", core: false,
    phrase: "shelving",
    speakWord: "shelving",
    linking: "seo-ving",
    meaning: "Đang xếp đồ lên kệ",
    trap: "Danh từ 'shelf' chuyển thành động từ 'shelving' (xếp sách/hàng lên kệ) — rất dễ nghe nhầm âm với 'serving'!",
    example: "He's shelving a book on a rack.",
    exampleVi: "Anh ấy đang xếp một cuốn sách lên giá."
  },
  {
    id: "v2_42", group: "p1_actions", core: true,
    phrase: "setting up / set up",
    speakWord: "setting up, set up",
    audioPairs: [{"en":"setting up","vi":"Đang bày biện, lắp đặt","ex":"He's setting up a buffet.","exVi":"Anh ấy đang bày biện quầy tiệc buffet."},{"en":"set up","vi":"Đã được dựng sẵn, lắp sẵn","ex":"A tent is set up next to a lake.","exVi":"Một chiếc lều được dựng sẵn cạnh hồ."}],
    linking: "sét-ting-ắp / sét-tắp",
    meaning: "Đang bày biện, dựng lên, lắp đặt",
    trap: "Siêu hay ra ở ETS 2026 (dựng lều, bày tiệc, lắp bảng/kệ trưng bày) — dùng cả 2 kiểu: 'is setting up' (người đang bày/dựng) và 'is set up' (đồ đã dựng sẵn)!",
    example: "He's setting up a buffet.",
    exampleVi: "Anh ấy đang bày biện quầy tiệc buffet."
  },
  {
    id: "v2_43", group: "p1_actions", core: true,
    phrase: "drinking (from)",
    speakWord: "drinking from",
    linking: "đrin-king-from",
    meaning: "Đang uống từ cốc hoặc ly",
    trap: "Cụm siêu cơ bản 450+ hay đi kèm 'a mug / a coffee cup / a bottle' — nghe kỹ giới từ 'from'.",
    example: "He's drinking from a mug.",
    exampleVi: "Anh ấy đang uống từ một chiếc cốc."
  },

  // ==================== NHÓM 3: TƯ THẾ, DI CHUYỂN & GIAO TIẾP (They're / Some people / The men / The women / A man / A woman) ====================
  {
    id: "v3_1", group: "p1_posture", core: true,
    phrase: "seated / sitting (at)",
    speakWord: "seated, sitting at",
    audioPairs: [{"en":"seated","vi":"Đang ngồi","ex":"They're seated across from one another.","exVi":"Họ đang ngồi đối diện nhau."},{"en":"sitting at","vi":"Đang ngồi tại bàn","ex":"A man is sitting at a desk.","exVi":"Một người đàn ông đang ngồi tại bàn làm việc."}],
    linking: "si-tịt / sít-ting-át",
    meaning: "Đang ngồi",
    trap: "'is/are seated' = ĐANG NGỒI sẵn (giống 'sitting') — đừng tưởng 'bị đặt ngồi' mà loại! Bẫy ETS: 'sitting down' (động tác đang hạ người ngồi xuống) ≠ 'seated / sitting' (ngồi yên sẵn).",
    example: "They're seated across from one another.",
    exampleVi: "Họ đang ngồi đối diện nhau."
  },
  {
    id: "v3_2", group: "p1_posture", core: true,
    phrase: "standing",
    speakWord: "standing",
    linking: "sten-đing",
    meaning: "Đang đứng",
    trap: "Thường đi với 'next to / behind / in front of'. Đặc biệt: 'standing' CÒN dùng cho ĐỒ VẬT dựng đứng (VD: 'A floor lamp is standing in the corner') — đừng loại nhầm ở tranh không có người!",
    example: "A man is standing in front of a screen.",
    exampleVi: "Một người đàn ông đang đứng trước màn hình."
  },
  {
    id: "v3_3", group: "p1_posture", core: true,
    phrase: "standing / waiting in line",
    speakWord: "standing in line, waiting in line",
    audioPairs: [{"en":"standing in line","vi":"Đang đứng xếp thành hàng","ex":"Some customers are standing in line outside a shop.","exVi":"Một vài khách hàng đang đứng xếp hàng bên ngoài cửa hàng."},{"en":"waiting in line","vi":"Đang xếp hàng chờ đợi","ex":"Some people are waiting in line at a counter.","exVi":"Một số người đang đứng xếp hàng chờ tại quầy."}],
    linking: "sten-đing-in-lain / uây-ting-in-lain",
    meaning: "Đang đứng xếp hàng chờ",
    trap: "Đồng nghĩa 'queuing up'. Phân biệt với đồ vật 'lined up' (xếp thành hàng).",
    example: "Some customers are standing in line outside a shop.",
    exampleVi: "Một vài khách hàng đang đứng xếp hàng bên ngoài cửa hàng."
  },
  {
    id: "v3_4", group: "p1_posture", core: true,
    phrase: "leaning over",
    speakWord: "leaning over",
    linking: "li-ning âu-vơ",
    meaning: "Đang nghiêng, cúi người qua",
    trap: "Phân biệt: 'leaning against' (dựa lưng vào tường) ≠ 'leaning over' (chồm/cúi người qua bàn/lan can).",
    example: "The men are leaning over a table.",
    exampleVi: "Những người đàn ông đang cúi người qua chiếc bàn."
  },
  {
    id: "v3_5", group: "p1_posture", core: true,
    phrase: "bending over",
    speakWord: "bending over",
    linking: "ben-đing âu-vơ",
    meaning: "Đang gập lưng cúi xuống",
    trap: "Tư thế gập lưng hẳn xuống, khác 'kneeling' (quỳ gối chạm đất).",
    example: "A man is bending over to check a box.",
    exampleVi: "Một người đàn ông đang cúi gập người để kiểm tra một chiếc hộp."
  },
  {
    id: "v3_6", group: "p1_posture", core: false,
    phrase: "kneeling / crouching",
    speakWord: "kneeling, crouching",
    audioPairs: [{"en":"kneeling","vi":"Đang quỳ gối","ex":"He's kneeling on the floor.","exVi":"Anh ấy đang quỳ gối trên sàn nhà."},{"en":"crouching","vi":"Đang ngồi xổm","ex":"A woman is crouching next to a shelf.","exVi":"Một người phụ nữ đang ngồi xổm cạnh cái kệ."}],
    linking: "ni-ling / crao-ching",
    meaning: "Đang quỳ gối, hoặc ngồi xổm",
    trap: "Chữ 'k' trong 'kneeling' là âm câm — đọc là 'ni-ling'!",
    example: "He's kneeling on the floor.",
    exampleVi: "Anh ấy đang quỳ gối trên sàn nhà."
  },
  {
    id: "v3_7", group: "p1_posture", core: true,
    phrase: "walking along / strolling",
    speakWord: "walking along, strolling",
    audioPairs: [{"en":"walking along","vi":"Đang đi bộ dọc theo","ex":"Some people are walking along a path.","exVi":"Một vài người đang đi bộ dọc theo lối đi."},{"en":"strolling","vi":"Đang đi dạo thong thả","ex":"They're strolling down a quiet street.","exVi":"Họ đang đi dạo thong thả dọc con phố yên tĩnh."}],
    linking: "wo-king ơ-long / strâu-ling",
    meaning: "Đang đi bộ dọc theo, đi dạo",
    trap: "'strolling' = đi dạo nhẹ nhàng (rất hay gặp ở tranh công viên, phố đi bộ).",
    example: "Some people are walking along a path.",
    exampleVi: "Một vài người đang đi bộ dọc theo lối đi."
  },
  {
    id: "v3_8", group: "p1_posture", core: true,
    phrase: "crossing",
    speakWord: "crossing",
    linking: "crót-sing",
    meaning: "Đang băng qua đường hoặc cầu",
    trap: "Phải thấy người đang di chuyển sang phía bên kia (crossing the street / a bridge).",
    example: "They're crossing the street.",
    exampleVi: "Họ đang băng qua đường."
  },
  {
    id: "v3_9", group: "p1_posture", core: true,
    phrase: "boarding",
    speakWord: "boarding",
    linking: "bo-đing",
    meaning: "Đang bước lên xe, tàu, máy bay",
    trap: "Ngược nghĩa hoàn toàn với 'exiting / getting off' (bước xuống / đi ra).",
    example: "Some people are boarding a bus.",
    exampleVi: "Một vài người đang bước lên xe buýt."
  },
  {
    id: "v3_10", group: "p1_posture", core: true,
    phrase: "entering / exiting",
    speakWord: "entering, exiting",
    audioPairs: [{"en":"entering","vi":"Đang bước vào","ex":"A woman is entering a shop.","exVi":"Một người phụ nữ đang bước vào cửa hàng."},{"en":"exiting","vi":"Đang bước ra","ex":"A man is exiting a building through a door.","exVi":"Một người đàn ông đang bước ra khỏi tòa nhà qua cánh cửa."}],
    linking: "en-tơ-ring / éc-zi-ting",
    meaning: "Đang bước vào, hoặc bước ra",
    trap: "Soi kỹ hướng bước chân người trong tranh: hướng vào trong (entering) hay đi ra ngoài (exiting).",
    example: "A woman is entering a shop.",
    exampleVi: "Một người phụ nữ đang bước vào cửa hàng."
  },
  {
    id: "v3_11", group: "p1_posture", core: true,
    phrase: "facing",
    speakWord: "facing",
    linking: "fây-sing",
    meaning: "Đang đối diện, quay mặt về hướng",
    trap: "Hay đi với 'facing each other' (đối diện nhau) hoặc dùng cho đồ vật (VD: Chairs are facing the screen).",
    example: "The women are facing each other.",
    exampleVi: "Những người phụ nữ đang quay mặt đối diện nhau."
  },
  {
    id: "v3_12", group: "p1_posture", core: true,
    phrase: "examining / inspecting / checking",
    speakWord: "examining, inspecting, checking",
    audioPairs: [{"en":"examining","vi":"Đang xem xét kỹ lưỡng","ex":"The man is examining a piece of equipment.","exVi":"Người đàn ông đang kiểm tra kỹ một thiết bị."},{"en":"inspecting","vi":"Đang kiểm tra chi tiết","ex":"A woman is inspecting some merchandise on a shelf.","exVi":"Một người phụ nữ đang kiểm tra hàng hóa trên kệ."},{"en":"checking","vi":"Đang kiểm tra lại","ex":"He's checking a list on a clipboard.","exVi":"Anh ấy đang kiểm tra danh sách trên bảng kẹp giấy."}],
    linking: "ích-zam-mi-ning / in-spéc-ting / chéc-king",
    meaning: "Đang kiểm tra, xem xét kỹ",
    trap: "Bộ 3 đồng nghĩa siêu hay ra: checking = examining = inspecting (kèm 'reviewing' xem lại tài liệu).",
    example: "The man is examining a piece of equipment.",
    exampleVi: "Người đàn ông đang kiểm tra kỹ một thiết bị."
  },
  {
    id: "v3_13", group: "p1_posture", core: true,
    phrase: "reading / reviewing",
    speakWord: "reading, reviewing",
    audioPairs: [{"en":"reading","vi":"Đang đọc","ex":"She's reading a document at a desk.","exVi":"Cô ấy đang đọc một tài liệu tại bàn làm việc."},{"en":"reviewing","vi":"Đang xem lại tài liệu","ex":"The men are reviewing some papers together.","exVi":"Những người đàn ông đang cùng nhau xem lại giấy tờ."}],
    linking: "ri-đing / ri-viu-ing",
    meaning: "Đang đọc, xem lại tài liệu",
    trap: "Động từ 450+ cực dễ ăn điểm! Thấy người nhìn chăm chú vào tờ giấy, sách, thực đơn → chốt ngay.",
    example: "She's reading a document at a desk.",
    exampleVi: "Cô ấy đang đọc một tài liệu tại bàn làm việc."
  },
  {
    id: "v3_14", group: "p1_posture", core: true,
    phrase: "looking at / gazing at",
    speakWord: "looking at, gazing at",
    audioPairs: [{"en":"looking at","vi":"Đang nhìn vào","ex":"They're looking at a painting on the wall.","exVi":"Họ đang nhìn một bức tranh trên tường."},{"en":"gazing at","vi":"Đang nhìn chăm chú vào","ex":"A woman is gazing at a display in a window.","exVi":"Một người phụ nữ đang nhìn chăm chú vào tủ trưng bày."}],
    linking: "lúc-king-át / gây-zing-át",
    meaning: "Đang nhìn chăm chú vào",
    trap: "Chỉ cần hướng mắt người nhìn thẳng vào vật (đồng nghĩa hay gặp: 'viewing some paintings') — không cần chạm tay.",
    example: "They're looking at a painting on the wall.",
    exampleVi: "Họ đang nhìn một bức tranh trên tường."
  },
  {
    id: "v3_15", group: "p1_posture", core: false,
    phrase: "peering into",
    speakWord: "peering into",
    linking: "pia-ring in-tu",
    meaning: "Ghé sát mắt săm soi vào trong",
    trap: "Hay ra ở mức 550+: thấy người cúi sát mắt nhìn vào bên trong → chọn 'peering into'.",
    example: "A woman is peering into a display case.",
    exampleVi: "Một người phụ nữ đang ghé mắt nhìn vào bên trong tủ trưng bày."
  },
  {
    id: "v3_16", group: "p1_posture", core: true,
    phrase: "pointing at",
    speakWord: "pointing at",
    linking: "poin-ting-át",
    meaning: "Đang chỉ tay vào",
    trap: "Phải thấy ngón tay hoặc bút đang chỉ rõ vào mục tiêu.",
    example: "One of the men is pointing at a board.",
    exampleVi: "Một trong những người đàn ông đang chỉ tay vào tấm bảng."
  },
  {
    id: "v3_17", group: "p1_posture", core: true,
    phrase: "trying on",
    speakWord: "trying on",
    linking: "trai-ing-on",
    meaning: "Đang thử đồ",
    trap: "Phân biệt bộ 3: 'trying on' (thử đồ) ≠ 'putting on' (đang xỏ/đeo vào) ≠ 'wearing' (đang mặc sẵn)!",
    example: "A woman is trying on a pair of glasses.",
    exampleVi: "Một người phụ nữ đang thử một cặp kính."
  },
  {
    id: "v3_18", group: "p1_posture", core: true,
    phrase: "putting on / taking off / removing",
    speakWord: "putting on, taking off, removing",
    audioPairs: [{"en":"putting on","vi":"Đang mặc vào, đeo vào","ex":"He's putting on a pair of gloves.","exVi":"Anh ấy đang đeo một đôi găng tay vào."},{"en":"taking off","vi":"Đang cởi ra, tháo ra","ex":"She's taking off her jacket.","exVi":"Cô ấy đang cởi áo khoác ra."},{"en":"removing","vi":"Đang tháo ra, lấy ra khỏi","ex":"The woman is removing her hat.","exVi":"Người phụ nữ đang tháo mũ ra."}],
    linking: "pút-ting-on / tây-king-of / ri-mu-ving",
    meaning: "Đang mặc vào, cởi ra, hoặc tháo lấy ra",
    trap: "ETS 2026 dùng 'removing' cực nhiều để gài bẫy (tháo mũ/kính, lấy sách khỏi kệ, tháo lốp xe)! Đã mặc gọn sẵn → LOẠI cả 3, chọn 'wearing'.",
    example: "The woman is removing her hat.",
    exampleVi: "Người phụ nữ đang tháo mũ ra."
  },
  {
    id: "v3_19", group: "p1_posture", core: true,
    phrase: "wearing",
    speakWord: "wearing",
    linking: "we-ring",
    meaning: "Đang mặc, đeo sẵn trên người",
    trap: "Câu dễ ăn điểm nhất Part 1 nếu đúng món đồ họ đang mặc sẵn trên người!",
    example: "The men are wearing hard hats.",
    exampleVi: "Những người đàn ông đang đội mũ bảo hộ."
  },
  {
    id: "v3_20", group: "p1_posture", core: true,
    phrase: "talking / chatting / conversing",
    speakWord: "talking, chatting, conversing",
    audioPairs: [{"en":"talking","vi":"Đang nói chuyện","ex":"Two men are talking near a doorway.","exVi":"Hai người đàn ông đang nói chuyện gần cửa ra vào."},{"en":"chatting","vi":"Đang trò chuyện thân mật","ex":"They're chatting next to a table.","exVi":"Họ đang trò chuyện cạnh một chiếc bàn."},{"en":"conversing","vi":"Đang trao đổi, hội thoại","ex":"Some people are conversing in a lobby.","exVi":"Một vài người đang trao đổi với nhau ở sảnh."}],
    linking: "to-king / chát-ting / cơn-vơ-sing",
    meaning: "Đang trò chuyện với nhau",
    trap: "Nếu người trong tranh đang đứng một mình → loại ngay!",
    example: "Two men are talking near a doorway.",
    exampleVi: "Hai người đàn ông đang nói chuyện gần cửa ra vào."
  },
  {
    id: "v3_21", group: "p1_posture", core: true,
    phrase: "talking on / answering a phone",
    speakWord: "talking on the phone, answering a telephone",
    audioPairs: [{"en":"talking on the phone","vi":"Đang nói chuyện điện thoại","ex":"A woman is talking on the phone at a desk.","exVi":"Một người phụ nữ đang nói chuyện điện thoại tại bàn."},{"en":"answering a telephone","vi":"Đang nghe máy điện thoại","ex":"A woman is answering a telephone.","exVi":"Một người phụ nữ đang nhấc máy nghe điện thoại."}],
    linking: "to-king-on đơ fôn / an-sơ-ring ơ te-lơ-fôn",
    meaning: "Đang nói chuyện, hoặc nghe điện thoại",
    trap: "Hay bẫy với 'holding a phone' (chỉ cầm nhìn màn hình). 'answering a telephone' xuất hiện lặp lại rất nhiều ở tranh văn phòng/quầy lễ tân!",
    example: "A woman is talking on the phone at a desk.",
    exampleVi: "Một người phụ nữ đang nói chuyện điện thoại tại bàn."
  },
  {
    id: "v3_22", group: "p1_posture", core: true,
    phrase: "riding (a bicycle / motorcycle)",
    speakWord: "riding a bicycle, riding a motorcycle",
    audioPairs: [{"en":"riding a bicycle","vi":"Đang đạp xe đạp","ex":"A man is riding a bicycle along a road.","exVi":"Một người đàn ông đang đạp xe đạp dọc theo con đường."},{"en":"riding a motorcycle","vi":"Đang lái xe máy","ex":"He's riding a motorcycle down a street.","exVi":"Anh ấy đang chạy xe máy dọc con phố."}],
    linking: "rai-đing ơ bai-si-cồ / mâu-tơ-sai-cồ",
    meaning: "Đang đạp xe, lái xe máy",
    trap: "Chuẩn ETS là 'riding a bicycle / motorcycle' (KHÔNG thêm giới từ 'on').",
    example: "A man is riding a bicycle along a road.",
    exampleVi: "Một người đàn ông đang đạp xe đạp dọc theo con đường."
  },
  {
    id: "v3_23", group: "p1_posture", core: true,
    phrase: "climbing up / climbing down",
    speakWord: "climbing up, climbing down",
    audioPairs: [{"en":"climbing up","vi":"Đang leo lên thang","ex":"He's climbing up a ladder.","exVi":"Anh ấy đang leo lên một chiếc thang."},{"en":"climbing down","vi":"Đang trèo xuống thang","ex":"He's climbing down a ladder.","exVi":"Anh ấy đang trèo xuống một chiếc thang."}],
    linking: "clai-ming-ắp / clai-ming-đao",
    meaning: "Đang leo lên, hoặc trèo xuống thang",
    trap: "Chữ 'b' câm đọc là 'clai-ming'! Coi chừng băng tráo hướng 'up' (leo lên) ≠ 'down' (trèo xuống)!",
    example: "He's climbing down a ladder.",
    exampleVi: "Anh ấy đang trèo xuống một chiếc thang."
  },
  {
    id: "v3_24", group: "p1_posture", core: true,
    phrase: "taking an order",
    speakWord: "taking an order",
    linking: "tây-king ân o-đơ",
    meaning: "Ghi nhận đơn gọi món",
    trap: "Nhân viên ghi món là 'taking an order' — còn khách gọi món là 'ordering / placing an order'!",
    example: "A man is taking an order at a table.",
    exampleVi: "Một người đàn ông đang ghi lại đơn gọi món tại bàn."
  },
  {
    id: "v3_25", group: "p1_posture", core: true,
    phrase: "paying for",
    speakWord: "paying for",
    linking: "pây-ing-fo",
    meaning: "Đang thanh toán tiền",
    trap: "Khách cầm thẻ/tiền ở quầy thu ngân → 'paying for merchandise / groceries'.",
    example: "A woman is paying for some items at a counter.",
    exampleVi: "Một người phụ nữ đang thanh toán vài món đồ tại quầy."
  },
  {
    id: "v3_26", group: "p1_posture", core: true,
    phrase: "waving",
    speakWord: "waving",
    linking: "uây-ving",
    meaning: "Đang vẫy tay",
    trap: "Phải thấy bàn tay giơ lên vẫy, khác với 'pointing at' (chỉ ngón tay vào 1 điểm).",
    example: "She's waving to someone across the street.",
    exampleVi: "Cô ấy đang vẫy tay chào ai đó từ bên kia đường."
  },
  {
    id: "v3_27", group: "p1_posture", core: true,
    phrase: "shaking hands",
    speakWord: "shaking hands",
    linking: "sây-king hen-dz",
    meaning: "Đang bắt tay nhau",
    trap: "Bẫy kinh điển khi 2 người mặc vest đứng đối diện nói chuyện! Phải thấy rõ 2 bàn tay đang nắm bắt nhau (hay đi với 'across a counter').",
    example: "They're shaking hands across a counter.",
    exampleVi: "Họ đang bắt tay nhau qua một chiếc quầy."
  },
  {
    id: "v3_28", group: "p1_posture", core: true,
    phrase: "driving",
    speakWord: "driving",
    linking: "đrai-ving",
    meaning: "Đang lái ô tô, xe nâng",
    trap: "Phân biệt 3 trạng thái xe: 'driving' (lái ô tô/xe tải/xe nâng đang chạy) ≠ 'riding' (xe đạp/xe máy) ≠ 'parked' (xe đỗ yên).",
    example: "A worker is driving a forklift.",
    exampleVi: "Một công nhân đang lái xe nâng."
  },
  {
    id: "v3_29", group: "p1_posture", core: true,
    phrase: "passing",
    speakWord: "passing",
    linking: "pát-sing",
    meaning: "Đang đi ngang qua",
    trap: "Trong Part 1, 'passing + địa điểm' = đang bước lướt ngang qua gian hàng/tòa nhà (khác 'entering' = bước vào bên trong).",
    example: "Some shoppers are passing a stall.",
    exampleVi: "Một số người mua sắm đang đi ngang qua một quầy hàng."
  },
  {
    id: "v3_30", group: "p1_posture", core: true,
    phrase: "looking out / looking into",
    speakWord: "looking out, looking into",
    audioPairs: [{"en":"looking out","vi":"Đang nhìn ra bên ngoài","ex":"They're looking out a window.","exVi":"Họ đang nhìn ra ngoài cửa sổ."},{"en":"looking into","vi":"Đang nhìn vào bên trong","ex":"He's looking into a microscope.","exVi":"Anh ấy đang nhìn vào kính hiển vi."}],
    linking: "lúc-king-ao / lúc-king-in-tu",
    meaning: "Nhìn ra ngoài, hoặc nhìn vào trong",
    trap: "Chú ý giới từ đổi hướng mắt: 'looking out a window' (nhìn ra ngoài) ≠ 'looking into' (nhìn vào kính hiển vi/tủ kính, gần nghĩa 'peering into').",
    example: "They're looking out a window.",
    exampleVi: "Họ đang nhìn ra ngoài cửa sổ."
  },
  {
    id: "v3_31", group: "p1_posture", core: true,
    phrase: "following",
    speakWord: "following",
    linking: "fó-lâu-ing",
    meaning: "Đang đi theo sau ai",
    trap: "Tranh 2 người đi nối đuôi nhau dọc hành lang/con đường → hay dùng 'following a man / woman down a corridor'.",
    example: "A woman is following a man down a corridor.",
    exampleVi: "Một người phụ nữ đang đi theo sau người đàn ông dọc hành lang."
  },

  // ==================== NHÓM 4: DANH TỪ ĐỒ VẬT & BỐI CẢNH HAY BẪY ====================
  {
    id: "v4_1", group: "p1_nouns", core: true,
    phrase: "merchandise / goods",
    speakWord: "merchandise, goods",
    audioPairs: [{"en":"merchandise","vi":"Hàng hóa trưng bày bán","ex":"Some merchandise has been arranged on shelves.","exVi":"Một số hàng hóa đã được sắp xếp lên kệ."},{"en":"goods","vi":"Hàng hóa, sản phẩm","ex":"Some goods are displayed outside a store.","exVi":"Một số hàng hóa được bày bán bên ngoài cửa tiệm."}],
    linking: "mơ-chừn-đai-s / gút-dz",
    meaning: "Hàng hóa bày bán",
    trap: "ETS thích dùng từ gọi chung 'merchandise' thay cho tên cụ thể (quần áo, túi xách, đồ gia dụng) để đánh lạc hướng!",
    example: "Some goods are displayed outside a store.",
    exampleVi: "Một số hàng hóa được bày bán bên ngoài cửa tiệm."
  },
  {
    id: "v4_2", group: "p1_nouns", core: false,
    phrase: "awning / canopy / pavilion",
    speakWord: "awning, canopy, pavilion",
    audioPairs: [{"en":"awning","vi":"Mái hiên vải trước cửa tiệm","ex":"There's an awning over the storefront.","exVi":"Có một mái hiên che phía trên mặt tiền cửa hàng."},{"en":"canopy","vi":"Mái che, tán che nắng","ex":"Some tables are set up under a canopy.","exVi":"Một vài chiếc bàn được đặt dưới mái che."},{"en":"pavilion","vi":"Nhà chòi, khu mái che công viên","ex":"Some benches have been placed under a pavilion.","exVi":"Một số băng ghế đã được đặt dưới nhà chòi có mái che."}],
    linking: "o-ning / ca-nơ-pi / pơ-vi-li-ừn",
    meaning: "Mái hiên, mái che nắng, nhà chòi",
    trap: "Rất dễ nghe nhầm 'awning' thành 'morning'! Tranh công viên có chòi mái che rộng hay dùng 'under a pavilion'.",
    example: "Some benches have been placed under a pavilion.",
    exampleVi: "Một số băng ghế đã được đặt dưới nhà chòi có mái che."
  },
  {
    id: "v4_3", group: "p1_nouns", core: true,
    phrase: "railing / handrail",
    speakWord: "railing, handrail",
    audioPairs: [{"en":"railing","vi":"Lan can","ex":"A man is leaning against a railing.","exVi":"Một người đàn ông đang tựa vào lan can."},{"en":"handrail","vi":"Tay vịn cầu thang","ex":"A woman is holding the handrail on the stairs.","exVi":"Một người phụ nữ đang vịn tay vịn trên cầu thang."}],
    linking: "rây-ling / hen-rây-ồ",
    meaning: "Lan can, tay vịn cầu thang",
    trap: "Hay đi với 'leaning against the railing' hoặc 'holding the handrail'.",
    example: "A man is leaning against a railing.",
    exampleVi: "Một người đàn ông đang tựa vào lan can."
  },
  {
    id: "v4_4", group: "p1_nouns", core: true,
    phrase: "walkway / sidewalk / pavement",
    speakWord: "walkway, sidewalk, pavement",
    audioPairs: [{"en":"walkway","vi":"Lối đi bộ","ex":"Some benches have been placed along a walkway.","exVi":"Một vài băng ghế đã được đặt dọc theo lối đi bộ."},{"en":"sidewalk","vi":"Vỉa hè","ex":"A woman is walking along a sidewalk.","exVi":"Một người phụ nữ đang đi bộ dọc vỉa hè."},{"en":"pavement","vi":"Vỉa hè, mặt đường lát","ex":"Some chairs are placed on the pavement.","exVi":"Một vài chiếc ghế được đặt trên vỉa hè."}],
    linking: "woóc-uây / sai-đờ-woóc / pây-vờ-mừnt",
    meaning: "Lối đi bộ, vỉa hè",
    trap: "Giọng Anh (UK) hay dùng 'pavement' thay cho 'sidewalk' của giọng Mỹ (US)!",
    example: "Some benches have been placed along a walkway.",
    exampleVi: "Một vài băng ghế đã được đặt dọc theo lối đi bộ."
  },
  {
    id: "v4_5", group: "p1_nouns", core: true,
    phrase: "potted plant / planter",
    speakWord: "potted plant, planter",
    audioPairs: [{"en":"potted plant","vi":"Chậu cây cảnh trong nhà","ex":"There's a potted plant in the corner.","exVi":"Có một chậu cây cảnh ở góc phòng."},{"en":"planter","vi":"Bồn cây lớn dọc lối đi","ex":"Some planters have been lined along a curb.","exVi":"Một số bồn cây đã được xếp dọc theo lề đường."}],
    linking: "pót-tịt plen(t) / plen-tơ",
    meaning: "Chậu cây cảnh, bồn trồng cây",
    trap: "Xuất hiện cực dày! Chậu cây nhỏ trong nhà là 'potted plant'; bồn cây lớn ngoài vỉa hè/lề đường ETS hay gọi là 'planter'.",
    example: "There's a potted plant in the corner.",
    exampleVi: "Có một chậu cây cảnh ở góc phòng."
  },
  {
    id: "v4_6", group: "p1_nouns", core: true,
    phrase: "cart / trolley / wheelbarrow",
    speakWord: "cart, trolley, wheelbarrow",
    audioPairs: [{"en":"cart","vi":"Xe đẩy hàng","ex":"A man is pushing a cart filled with boxes.","exVi":"Một người đàn ông đang đẩy chiếc xe đẩy chất đầy hộp."},{"en":"trolley","vi":"Xe đẩy hành lý, xe đẩy hàng","ex":"She's loading some bags onto a trolley.","exVi":"Cô ấy đang chất vài chiếc túi lên xe đẩy."},{"en":"wheelbarrow","vi":"Xe cút kít","ex":"There's a wheelbarrow sitting near the garden.","exVi":"Có một chiếc xe cút kít đang đặt gần khu vườn."}],
    linking: "cát / tró-li / uyl-be-râu",
    meaning: "Xe đẩy hàng, xe cút kít",
    trap: "Giọng Mỹ dùng 'cart', giọng Anh thường đọc 'trolley'; xe đẩy 1 bánh công trường là 'wheelbarrow'.",
    example: "A man is pushing a cart filled with boxes.",
    exampleVi: "Một người đàn ông đang đẩy chiếc xe đẩy chất đầy hộp."
  },
  {
    id: "v4_7", group: "p1_nouns", core: true,
    phrase: "ladder / scaffolding",
    speakWord: "ladder, scaffolding",
    audioPairs: [{"en":"ladder","vi":"Cái thang","ex":"A ladder is leaning against a wall.","exVi":"Một chiếc thang đang dựa vào bức tường."},{"en":"scaffolding","vi":"Giàn giáo xây dựng","ex":"There's scaffolding in front of the building.","exVi":"Có giàn giáo dựng phía trước tòa nhà."}],
    linking: "le-đơ / sca-fâu-l-đing",
    meaning: "Cái thang, giàn giáo",
    trap: "Khung sắt lắp quanh mặt tiền tòa nhà → 'scaffolding'; thang 1 chiếc → 'ladder' (rất hay gặp ở ETS 2026!).",
    example: "A ladder is leaning against a wall.",
    exampleVi: "Một chiếc thang đang dựa vào bức tường."
  },
  {
    id: "v4_8", group: "p1_nouns", core: true,
    phrase: "counter",
    speakWord: "counter",
    linking: "cao-tơ",
    meaning: "Quầy lễ tân, quầy hàng, mặt bếp",
    trap: "Từ tủ cực hay là đáp án đúng (6 lần trong ETS 2026!): 'standing behind a counter', 'placed on a counter'. (Quầy bục hội thảo là 'podium / lectern'.)",
    example: "A woman is standing behind a counter.",
    exampleVi: "Một người phụ nữ đang đứng phía sau quầy."
  },
  {
    id: "v4_9", group: "p1_nouns", core: false,
    phrase: "lamppost / streetlight",
    speakWord: "lamppost, streetlight",
    audioPairs: [{"en":"lamppost","vi":"Cột đèn đường","ex":"Some banners have been hung from the lampposts.","exVi":"Một vài biểu ngữ đã được treo lên các cột đèn đường."},{"en":"streetlight","vi":"Đèn đường chiếu sáng","ex":"There's a streetlight standing next to the road.","exVi":"Có một cột đèn đường dựng ngay sát lề đường."}],
    linking: "lem-pâu-st / strít-lai(t)",
    meaning: "Cột đèn đường",
    trap: "Hay đi với 'lining the street / attached to a lamppost'.",
    example: "Some banners have been hung from the lampposts.",
    exampleVi: "Một vài biểu ngữ đã được treo lên các cột đèn đường."
  },
  {
    id: "v4_10", group: "p1_nouns", core: false,
    phrase: "dock / pier / harbor",
    speakWord: "dock, pier, harbor",
    audioPairs: [{"en":"dock","vi":"Bến tàu","ex":"There are some boats tied up at a dock.","exVi":"Có một vài chiếc thuyền đang neo buộc tại bến tàu."},{"en":"pier","vi":"Cầu tàu gỗ nhô ra nước","ex":"Some people are walking along a wooden pier.","exVi":"Một vài người đang đi dọc theo cầu tàu gỗ."},{"en":"harbor","vi":"Bến cảng","ex":"Some ships are docked in a harbor.","exVi":"Một vài con tàu đang neo đậu trong bến cảng."}],
    linking: "đóc / pia / ha-bơ",
    meaning: "Bến tàu, cầu tàu, bến cảng",
    trap: "Tranh sông nước có thuyền đậu → hay nghe 'boats are tied / moored at a dock'.",
    example: "There are some boats tied up at a dock.",
    exampleVi: "Có một vài chiếc thuyền đang neo buộc tại bến tàu."
  },
  {
    id: "v4_11", group: "p1_nouns", core: true,
    phrase: "curb / crosswalk / intersection",
    speakWord: "curb, crosswalk, intersection",
    audioPairs: [{"en":"curb","vi":"Lề đường","ex":"There's a truck parked next to the curb.","exVi":"Có một chiếc xe tải đang đỗ sát lề đường."},{"en":"crosswalk","vi":"Vạch sang đường","ex":"Some people are crossing at a crosswalk.","exVi":"Một vài người đang sang đường tại vạch kẻ."},{"en":"intersection","vi":"Ngã tư","ex":"Cars are stopped at an intersection.","exVi":"Những chiếc xe đang dừng lại ở ngã tư."}],
    linking: "cơb / crót-woóc / in-tơ-séc-sừn",
    meaning: "Lề đường, vạch sang đường, ngã tư",
    trap: "Xe đỗ sát lề đường → 'parked along / next to the curb'; người qua đường → 'at the crosswalk'.",
    example: "There's a truck parked next to the curb.",
    exampleVi: "Có một chiếc xe tải đang đỗ sát lề đường."
  },
  {
    id: "v4_12", group: "p1_nouns", core: true,
    phrase: "bulletin board / whiteboard",
    speakWord: "bulletin board, whiteboard",
    audioPairs: [{"en":"bulletin board","vi":"Bảng ghim thông báo","ex":"Some notices have been posted on a bulletin board.","exVi":"Một số thông báo đã được ghim lên bảng tin."},{"en":"whiteboard","vi":"Bảng trắng","ex":"A woman is writing on a whiteboard.","exVi":"Một người phụ nữ đang viết lên bảng trắng."}],
    linking: "bu-lơ-tin bo-đờ / oai-bo-đờ",
    meaning: "Bảng thông báo, bảng trắng",
    trap: "Giấy tờ ghim trên bảng → 'posted on a bulletin board'.",
    example: "Some notices have been posted on a bulletin board.",
    exampleVi: "Một số thông báo đã được ghim lên bảng tin."
  },
  {
    id: "v4_13", group: "p1_nouns", core: true,
    phrase: "briefcase / luggage / backpack",
    speakWord: "briefcase, luggage, backpack",
    audioPairs: [{"en":"briefcase","vi":"Cặp công sở","ex":"A man is carrying a briefcase.","exVi":"Một người đàn ông đang xách một chiếc cặp công sở."},{"en":"luggage","vi":"Hành lý","ex":"He's placing his luggage onto a cart.","exVi":"Anh ấy đang đặt hành lý của mình lên xe đẩy."},{"en":"backpack","vi":"Ba lô","ex":"She's wearing a backpack on her shoulders.","exVi":"Cô ấy đang đeo một chiếc ba lô trên vai."}],
    linking: "bríf-cây-s / lắc-gịch / bác-pác",
    meaning: "Cặp công sở, hành lý, ba lô",
    trap: "Tranh sân bay/ga tàu rất hay dùng từ gọi chung 'luggage / baggage' thay cho 'suitcase'.",
    example: "A man is carrying a briefcase.",
    exampleVi: "Một người đàn ông đang xách một chiếc cặp công sở."
  },
  {
    id: "v4_14", group: "p1_nouns", core: false,
    phrase: "utensils / tableware / glassware",
    speakWord: "utensils, tableware, glassware",
    audioPairs: [{"en":"utensils","vi":"Dao nĩa ăn uống","ex":"Some utensils have been set out on a table.","exVi":"Một bộ dao nĩa đã được bày sẵn trên bàn."},{"en":"tableware","vi":"Bát đĩa trên bàn","ex":"Some tableware is stacked on a shelf.","exVi":"Một ít bát đĩa đang được xếp chồng trên kệ."},{"en":"glassware","vi":"Đồ thủy tinh","ex":"Some glassware is displayed in a cabinet.","exVi":"Một số đồ thủy tinh được trưng bày trong tủ kính."}],
    linking: "diu-ten-sồz / tây-bồ-we / glát-swe",
    meaning: "Dao nĩa, bát đĩa, đồ thủy tinh",
    trap: "Từ gọi chung chuẩn ETS cho tranh nhà hàng/bàn ăn — thay vì đọc lẻ từng món 'fork, knife, spoon'.",
    example: "Some utensils have been set out on a table.",
    exampleVi: "Một bộ dao nĩa đã được bày sẵn trên bàn."
  },
  {
    id: "v4_15", group: "p1_nouns", core: true,
    phrase: "ceiling / flooring / lighting / seating / painting / clothing",
    speakWord: "ceiling, flooring, lighting, seating, painting, clothing",
    audioPairs: [{"en":"ceiling","vi":"Trần nhà","ex":"Some lights are suspended from the ceiling.","exVi":"Một vài chiếc đèn được treo từ trần nhà."},{"en":"flooring","vi":"Sàn nhà","ex":"There's wooden flooring in the hallway.","exVi":"Có sàn gỗ ở khu vực hành lang."},{"en":"lighting","vi":"Hệ thống đèn, ánh sáng","ex":"There's bright lighting in the hallway.","exVi":"Có hệ thống đèn sáng ở hành lang."},{"en":"seating","vi":"Khu chỗ ngồi","ex":"There's outdoor seating in front of the cafe.","exVi":"Có khu chỗ ngồi ngoài trời trước quán cà phê."},{"en":"painting","vi":"Bức tranh","ex":"A painting is hanging on a wall.","exVi":"Một bức tranh đang treo trên tường."},{"en":"clothing","vi":"Quần áo trưng bày","ex":"Some clothing is displayed on a rack.","exVi":"Một số quần áo đang được trưng bày trên giá."}],
    linking: "si-ling / flo-ring / lai-ting / si-ting / pên-ting / clâu-đing",
    meaning: "Trần, sàn, đèn, chỗ ngồi, tranh, quần áo",
    trap: "BẪY DANH TỪ ĐUÔI '-ing'! Đều là tên đồ vật có sẵn đuôi '-ing' — nghe ở tranh không có người ĐỪNG tưởng đang có hành động mà gạch nhầm (phân biệt 'a painting' = bức tranh ≠ 'are painting' = đang sơn; 'clothing' = quần áo).",
    example: "Some clothing is displayed on a rack.",
    exampleVi: "Một số quần áo đang được trưng bày trên giá."
  },
  {
    id: "v4_16", group: "p1_nouns", core: true,
    phrase: "folder / binder / brochure",
    speakWord: "folder, binder, brochure",
    audioPairs: [{"en":"folder","vi":"Bìa kẹp hồ sơ","ex":"Folders are stacked on a chair.","exVi":"Các bìa hồ sơ được xếp chồng trên một chiếc ghế."},{"en":"binder","vi":"Bìa còng đựng tài liệu","ex":"Some binders have been left open.","exVi":"Một số bìa còng hồ sơ đã được để mở."},{"en":"brochure","vi":"Tờ rơi, tập giới thiệu","ex":"They're reading some brochures.","exVi":"Họ đang đọc một số tờ rơi giới thiệu."}],
    linking: "fâu-l-đơ / bain-đơ / brâu-sua",
    meaning: "Bìa hồ sơ, bìa còng, tờ rơi",
    trap: "Bộ 3 giấy tờ văn phòng xuất hiện dày đặc nhất trong đề thi! Chú ý 'brochure' đọc là 'brâu-sua' (cùng nhóm với 'magazine' = tạp chí).",
    example: "They're reading some brochures.",
    exampleVi: "Họ đang đọc một số tờ rơi giới thiệu."
  },
  {
    id: "v4_17", group: "p1_nouns", core: true,
    phrase: "cabinet / drawer",
    speakWord: "cabinet, drawer",
    audioPairs: [{"en":"cabinet","vi":"Tủ có cánh cửa","ex":"A printer is positioned on a cabinet.","exVi":"Một chiếc máy in được đặt trên một chiếc tủ."},{"en":"drawer","vi":"Ngăn kéo trượt","ex":"He's opening a drawer.","exVi":"Anh ấy đang mở một ngăn kéo."}],
    linking: "ca-bi-nịt / đro",
    meaning: "Tủ có cánh, ngăn kéo",
    trap: "'drawer' đọc gọn 1 âm 'đro', cực dễ nghe nhầm 'door' (cửa) hoặc 'draw' (vẽ/kéo)! Cả hai cực hay đi với bẫy 'has been left open'.",
    example: "A printer is positioned on a cabinet.",
    exampleVi: "Một chiếc máy in được đặt trên một chiếc tủ."
  },
  {
    id: "v4_18", group: "p1_nouns", core: true,
    phrase: "rack / shelves / display case",
    speakWord: "rack, shelves, display case",
    audioPairs: [{"en":"rack","vi":"Giá để xe, giá treo đồ","ex":"Some bicycles are parked in a rack.","exVi":"Một số xe đạp đang được dựng trong giá để xe."},{"en":"shelves","vi":"Các kệ hàng, kệ sách","ex":"Some towels are stacked on shelves.","exVi":"Một số khăn tắm được xếp chồng trên các kệ."},{"en":"display case","vi":"Tủ kính trưng bày","ex":"Some pastries are being placed in a display case.","exVi":"Một số bánh ngọt đang được đặt vào tủ kính trưng bày."}],
    linking: "rác / seo-vz / đít-splay cây-s",
    meaning: "Giá để đồ, kệ, tủ kính trưng bày",
    trap: "'rack' dùng cho cả giá dựng xe đạp ngoài phố lẫn giá treo áo/sách trong tiệm; 'shelves' là số nhiều của 'shelf' (đọc có âm 'z' nhẹ ở cuối).",
    example: "Some bicycles are parked in a rack.",
    exampleVi: "Một số xe đạp đang được dựng trong giá để xe."
  },
  {
    id: "v4_19", group: "p1_nouns", core: true,
    phrase: "crate / basket",
    speakWord: "crate, basket",
    audioPairs: [{"en":"crate","vi":"Thùng nan gỗ hoặc nhựa","ex":"Some crates are stacked near a doorway.","exVi":"Một số thùng hàng được xếp chồng gần lối ra vào."},{"en":"basket","vi":"Cái giỏ đựng đồ","ex":"She is carrying a basket.","exVi":"Cô ấy đang xách một cái giỏ."}],
    linking: "crây(t) / bát-skịt",
    meaning: "Thùng nan, cái giỏ",
    trap: "'crate' là thùng nan hở đựng chai lọ/rau quả (khác 'box' hộp giấy kín) — rất dễ nghe nhầm âm với 'plate' (đĩa)!",
    example: "Some crates are stacked near a doorway.",
    exampleVi: "Một số thùng hàng được xếp chồng gần lối ra vào."
  },
  {
    id: "v4_20", group: "p1_nouns", core: true,
    phrase: "aisle",
    speakWord: "aisle",
    linking: "ai-ồ",
    meaning: "Lối đi giữa hai dãy kệ",
    trap: "BẪY ÂM CÂM KINH ĐIỂN! Chữ 's' câm hoàn toàn — đọc là 'ai-ồ' (giống 'I'll'), chỉ lối đi giữa 2 dãy kệ siêu thị/thư viện (hay gặp 'pushing a cart along an aisle').",
    example: "A woman is walking down an aisle.",
    exampleVi: "Một người phụ nữ đang đi bộ dọc theo lối đi giữa các kệ."
  },
  {
    id: "v4_21", group: "p1_nouns", core: true,
    phrase: "groceries / produce",
    speakWord: "groceries, produce",
    audioPairs: [{"en":"groceries","vi":"Hàng tạp hóa siêu thị","ex":"A customer is filling a bag with groceries.","exVi":"Một khách hàng đang bỏ hàng tạp hóa vào túi."},{"en":"produce","vi":"Nông sản tươi, rau củ quả","ex":"Some produce is being weighed.","exVi":"Một số nông sản tươi đang được cân."}],
    linking: "grâu-sơ-riz / PRÓ-điu-s",
    meaning: "Hàng tạp hóa, nông sản tươi",
    trap: "Bẫy trọng âm! Nghe nhấn âm 1 'PRÓ-điu-s' = RAU CỦ QUẢ TƯƠI (luôn đi với 'is': Some produce is...), khác 'pro-DUCE' (sản xuất).",
    example: "A customer is filling a bag with groceries.",
    exampleVi: "Một khách hàng đang bỏ hàng tạp hóa vào túi."
  },
  {
    id: "v4_22", group: "p1_nouns", core: true,
    phrase: "cashier / server / shopper",
    speakWord: "cashier, server, shopper",
    audioPairs: [{"en":"cashier","vi":"Nhân viên thu ngân","ex":"A cashier is scanning an item.","exVi":"Một nhân viên thu ngân đang quét mã một món hàng."},{"en":"server","vi":"Nhân viên phục vụ bàn","ex":"A server is leaning over a counter.","exVi":"Một nhân viên phục vụ đang cúi người qua quầy."},{"en":"shopper","vi":"Người đi mua sắm","ex":"Some shoppers are passing a stall.","exVi":"Một số người mua sắm đang đi qua một quầy hàng."}],
    linking: "ca-sia / sơ-vơ / sóp-pơ",
    meaning: "Thu ngân, nhân viên phục vụ, người mua sắm",
    trap: "ETS giọng Mỹ dùng 'server' = NHÂN VIÊN PHỤC VỤ bàn/quầy (đừng dịch là 'máy chủ'), và 'shopper' = khách đi mua sắm.",
    example: "A cashier is scanning an item.",
    exampleVi: "Một nhân viên thu ngân đang quét mã một món hàng."
  },
  {
    id: "v4_23", group: "p1_nouns", core: true,
    phrase: "stall / register",
    speakWord: "stall, register",
    audioPairs: [{"en":"stall","vi":"Quầy hàng chợ trời, gian hàng","ex":"Some people are passing a stall.","exVi":"Một số người đang đi ngang qua một quầy hàng."},{"en":"register","vi":"Máy tính tiền thu ngân","ex":"A woman is placing money in a register.","exVi":"Một người phụ nữ đang bỏ tiền vào máy tính tiền."}],
    linking: "sto-l / ré-gi-stơ",
    meaning: "Quầy hàng chợ trời, máy tính tiền",
    trap: "'stall' (gian hàng ngoài trời) cực dễ nghe nhầm 'store' (cửa hàng)! 'register' trong Part 1 = máy tính tiền, không phải 'đăng ký'.",
    example: "A woman is placing money in a register.",
    exampleVi: "Một người phụ nữ đang bỏ tiền vào máy tính tiền."
  },
  {
    id: "v4_24", group: "p1_nouns", core: true,
    phrase: "patio / square / driveway",
    speakWord: "patio, square, driveway",
    audioPairs: [{"en":"patio","vi":"Sân hiên lát gạch ngoài trời","ex":"He's sweeping a patio.","exVi":"Anh ấy đang quét một khoảng sân hiên."},{"en":"square","vi":"Quảng trường công cộng","ex":"They're crossing a square.","exVi":"Họ đang băng qua một quảng trường."},{"en":"driveway","vi":"Lối xe vào nhà","ex":"He's standing on a driveway.","exVi":"Anh ấy đang đứng trên lối xe vào nhà."}],
    linking: "pa-ti-âu / skwe / đrai-uây",
    meaning: "Sân hiên, quảng trường, lối xe vào nhà",
    trap: "'square' trong Part 1 = QUẢNG TRƯỜNG (không phải hình vuông)! 'driveway' (lối xe vào nhà) hay bị bẫy âm với 'highway' (đường cao tốc).",
    example: "They're crossing a square.",
    exampleVi: "Họ đang băng qua một quảng trường."
  },
  {
    id: "v4_25", group: "p1_nouns", core: true,
    phrase: "blinds / curtain",
    speakWord: "blinds, curtain",
    audioPairs: [{"en":"blinds","vi":"Rèm sáo cửa sổ","ex":"Some blinds are being lowered.","exVi":"Một số tấm rèm sáo đang được hạ xuống."},{"en":"curtain","vi":"Rèm vải cửa sổ","ex":"A curtain is being drawn across a window.","exVi":"Một tấm rèm vải đang được kéo che cửa sổ."}],
    linking: "blain-dz / cơ-từn",
    meaning: "Rèm sáo, rèm vải cửa sổ",
    trap: "Bẫy đa nghĩa! 'blinds' (luôn có -s) trong Part 1 KHÔNG phải 'mù' mà là RÈM SÁO CỬA SỔ (hay đi với lowered/raised/closed).",
    example: "Some blinds are being lowered.",
    exampleVi: "Một số tấm rèm sáo đang được hạ xuống."
  },
  {
    id: "v4_26", group: "p1_nouns", core: false,
    phrase: "trunk / garage",
    speakWord: "trunk, garage",
    audioPairs: [{"en":"trunk","vi":"Cốp sau ô tô","ex":"The woman is opening a trunk.","exVi":"Người phụ nữ đang mở cốp sau ô tô."},{"en":"garage","vi":"Nhà để xe, gara","ex":"A car is parked in a garage.","exVi":"Một chiếc ô tô đang đỗ trong gara."}],
    linking: "trăngk / gơ-ra-gi",
    meaning: "Cốp ô tô, nhà để xe",
    trap: "'trunk' trong Part 1 gần như luôn là CỐP SAU Ô TÔ; 'garage' hay dùng để bẫy tranh xe đỗ ngoài trời ('on a street' ≠ 'in a garage').",
    example: "The woman is opening a trunk.",
    exampleVi: "Người phụ nữ đang mở cốp sau ô tô."
  },
  {
    id: "v4_27", group: "p1_nouns", core: true,
    phrase: "pedestrian / cyclist",
    speakWord: "pedestrian, cyclist",
    audioPairs: [{"en":"pedestrian","vi":"Người đi bộ","ex":"A woman is walking past a pedestrian crosswalk.","exVi":"Một người phụ nữ đang đi ngang qua vạch sang đường cho người đi bộ."},{"en":"cyclist","vi":"Người đi xe đạp","ex":"A cyclist is riding past a pedestrian.","exVi":"Một người đi xe đạp đang chạy ngang qua người đi bộ."}],
    linking: "pơ-đét-stri-ừn / sai-clít(st)",
    meaning: "Người đi bộ, người đi xe đạp",
    trap: "Cặp đôi chuẩn ETS 2026 hay dùng thay cho 'person / people' ở tranh đường phố, vạch sang đường!",
    example: "A cyclist is riding past a pedestrian.",
    exampleVi: "Một người đi xe đạp đang chạy ngang qua người đi bộ."
  },
  {
    id: "v4_28", group: "p1_nouns", core: false,
    phrase: "apron / cutting board",
    speakWord: "apron, cutting board",
    audioPairs: [{"en":"apron","vi":"Chiếc tạp dề","ex":"He's putting on an apron.","exVi":"Anh ấy đang đeo một chiếc tạp dề."},{"en":"cutting board","vi":"Cái thớt nấu ăn","ex":"He's slicing bread on a cutting board.","exVi":"Anh ấy đang cắt bánh mì trên thớt."}],
    linking: "ây-prừn / cắt-ting bo-đờ",
    meaning: "Tạp dề, cái thớt",
    trap: "Rất hay ra ở tranh nhà bếp/quán cà phê — nhớ phân biệt 'wearing an apron' (đeo sẵn) ≠ 'putting on an apron' (đang mặc vào).",
    example: "He's putting on an apron.",
    exampleVi: "Anh ấy đang đeo một chiếc tạp dề."
  },
  {
    id: "v4_29", group: "p1_nouns", core: true,
    phrase: "hedge / bushes / fence",
    speakWord: "hedge, bushes, fence",
    audioPairs: [{"en":"hedge","vi":"Hàng rào cây tỉa gọn","ex":"A man is trimming a hedge beside a fence.","exVi":"Một người đàn ông đang cắt tỉa hàng rào cây cạnh hàng rào."},{"en":"bushes","vi":"Các bụi cây ngoài vườn","ex":"Some bushes are being trimmed.","exVi":"Một số bụi cây đang được cắt tỉa."},{"en":"fence","vi":"Hàng rào gỗ hoặc sắt","ex":"Some bicycles are parked along a fence.","exVi":"Một số xe đạp đang đỗ dọc theo hàng rào."}],
    linking: "hếch / bu-shịz / fen-s",
    meaning: "Hàng rào cây, bụi cây, hàng rào",
    trap: "Bộ 3 từ sân vườn hay đi kèm 'trimming': 'hedge' là hàng rào cây tỉa vuông, khác 'fence' (hàng rào gỗ/sắt).",
    example: "A man is trimming a hedge beside a fence.",
    exampleVi: "Một người đàn ông đang cắt tỉa hàng rào cây cạnh hàng rào."
  },
  {
    id: "v4_30", group: "p1_nouns", core: false,
    phrase: "pallet / forklift",
    speakWord: "pallet, forklift",
    audioPairs: [{"en":"pallet","vi":"Tấm kê hàng trong kho","ex":"A worker is wrapping a pallet.","exVi":"Một công nhân đang quấn màng bọc một tấm pallet."},{"en":"forklift","vi":"Xe nâng hàng","ex":"A worker is driving a forklift.","exVi":"Một công nhân đang lái xe nâng hàng."}],
    linking: "pa-lịt / fóc-líp(t)",
    meaning: "Tấm kê hàng, xe nâng kho",
    trap: "Cặp từ khóa nhận diện nhanh tranh nhà kho/bến bãi: 'pallet' là tấm gỗ/nhựa kê dưới đáy hàng, 'forklift' là xe nâng 2 càng phía trước.",
    example: "A worker is wrapping a pallet.",
    exampleVi: "Một công nhân đang quấn màng bọc một tấm pallet."
  },
  {
    id: "v4_31", group: "p1_nouns", core: true,
    phrase: "vehicle / tire",
    speakWord: "vehicle, tire",
    audioPairs: [{"en":"vehicle","vi":"Phương tiện xe cộ nói chung","ex":"Some vehicles are parked along a street.","exVi":"Một số phương tiện đang đỗ dọc theo con phố."},{"en":"tire","vi":"Lốp xe","ex":"Some tires are leaning against a building.","exVi":"Một số lốp xe đang dựa vào tòa nhà."}],
    linking: "vi-ơ-cồ / tai-ơ",
    meaning: "Xe cộ nói chung, lốp xe",
    trap: "ETS 2026 dùng 'vehicle' (5 lần) thay cho car/truck/van để nâng cấp câu tả đường phố, và 'tire' (4 lần) ở tranh xưởng/bến bãi!",
    example: "Some vehicles are parked along a street.",
    exampleVi: "Một số phương tiện đang đỗ dọc theo con phố."
  },
  {
    id: "v4_32", group: "p1_nouns", core: true,
    phrase: "corridor / hallway / doorway",
    speakWord: "corridor, hallway, doorway",
    audioPairs: [{"en":"corridor","vi":"Hành lang trong tòa nhà","ex":"A woman is following a man down a corridor.","exVi":"Một người phụ nữ đang đi theo người đàn ông dọc hành lang."},{"en":"hallway","vi":"Hành lang, lối đi","ex":"Some chairs are lined up along a hallway.","exVi":"Một vài chiếc ghế được xếp dọc theo hành lang."},{"en":"doorway","vi":"Lối cửa, khung cửa ra vào","ex":"He's pushing a cart toward a doorway.","exVi":"Anh ấy đang đẩy xe hàng về phía lối cửa ra vào."}],
    linking: "co-ri-đo / hô-uây / đo-uây",
    meaning: "Hành lang, lối cửa ra vào",
    trap: "Bộ 3 danh từ không gian trong nhà ra cực đều ở ETS 2026 (7 lần) — dễ bỏ sót nếu chỉ quen từ 'door / room'.",
    example: "He's pushing a cart toward a doorway.",
    exampleVi: "Anh ấy đang đẩy xe hàng về phía lối cửa ra vào."
  },
  {
    id: "v4_33", group: "p1_nouns", core: true,
    phrase: "dining area / light fixture",
    speakWord: "dining area, light fixture",
    audioPairs: [{"en":"dining area","vi":"Khu vực ăn uống","ex":"A dining area is empty.","exVi":"Một khu vực ăn uống đang trống rỗng."},{"en":"light fixture","vi":"Bộ đèn chiếu sáng gắn trần","ex":"Some light fixtures are hanging from the ceiling.","exVi":"Một vài bộ đèn chiếu sáng đang treo từ trần nhà."}],
    linking: "đai-ning e-ri-ơ / lai(t) phích-chơ",
    meaning: "Khu ăn uống, bộ đèn chiếu sáng",
    trap: "ETS 2026 hay dùng 'dining/seating/picnic area' (7 lần) và 'light fixture' thay cho 'lamp'!",
    example: "Some light fixtures are hanging from the ceiling.",
    exampleVi: "Một vài bộ đèn chiếu sáng đang treo từ trần nhà."
  },
  {
    id: "v4_34", group: "p1_nouns", core: true,
    phrase: "bin / tent / umbrella",
    speakWord: "bin, tent, umbrella",
    audioPairs: [{"en":"bin","vi":"Thùng chứa, thùng rác","ex":"Some items have been placed in a bin.","exVi":"Một số đồ vật đã được đặt trong thùng chứa."},{"en":"tent","vi":"Cái lều ngoài trời","ex":"A tent is set up next to a lake.","exVi":"Một chiếc lều được dựng cạnh hồ."},{"en":"umbrella","vi":"Cái ô, dù che nắng","ex":"He's holding up an umbrella.","exVi":"Anh ấy đang giơ một chiếc ô lên."}],
    linking: "bin / ten(t) / ăm-bre-lơ",
    meaning: "Thùng chứa, cái lều, cái ô",
    trap: "3 danh từ ngoài trời & cửa hàng siêu hay là đáp án đúng ở ETS 2026!",
    example: "He's holding up an umbrella.",
    exampleVi: "Anh ấy đang giơ một chiếc ô lên."
  },

  // ==================== NHÓM 5: 20 GIỚI TỪ & CỤM VỊ TRÍ CHỐT HẠ PART 1 ====================
  {
    id: "v5_1", group: "p1_preps", core: true,
    phrase: "on / on top of",
    speakWord: "on, on top of",
    audioPairs: [{"en":"on","vi":"Chạm trực tiếp trên mặt","ex":"Some folders are placed on the counter.","exVi":"Một vài tập hồ sơ được đặt trên quầy."},{"en":"on top of","vi":"Ở ngay trên đỉnh, trên bề mặt","ex":"A box is sitting on top of a cabinet.","exVi":"Một chiếc hộp đang đặt ngay trên nóc tủ."}],
    linking: "on / on TÓP-ợp",
    meaning: "Chạm trực tiếp lên bề mặt",
    trap: "Bẫy 'on' ≠ 'above / over': Sách chạm mặt bàn → 'on'; đèn treo lơ lửng không chạm → 'above / over'.",
    example: "Some folders are placed on the counter.",
    exampleVi: "Một vài tập hồ sơ được đặt trên quầy."
  },
  {
    id: "v5_2", group: "p1_preps", core: true,
    phrase: "above / over",
    speakWord: "above, over",
    audioPairs: [{"en":"above","vi":"Ở phía trên, không chạm","ex":"A picture is hanging above a sofa.","exVi":"Một bức tranh đang treo phía trên ghế sofa."},{"en":"over","vi":"Treo phía trên, bắc qua","ex":"A lamp is hanging over a table.","exVi":"Một chiếc đèn đang treo phía trên bàn."}],
    linking: "ơ-BỚV / ÂU-vơ",
    meaning: "Ở phía trên, không chạm bề mặt",
    trap: "Phân biệt với 'on': Đèn chùm, tranh treo cao hơn mặt bàn/ghế → bắt ngay âm nhấn 'ơ-BỚV' hoặc 'ÂU-vơ'!",
    example: "A picture is hanging above a sofa.",
    exampleVi: "Một bức tranh đang treo phía trên ghế sofa."
  },
  {
    id: "v5_3", group: "p1_preps", core: true,
    phrase: "under / beneath",
    speakWord: "under, beneath",
    audioPairs: [{"en":"under","vi":"Ngay bên dưới","ex":"An office chair has been pushed under a desk.","exVi":"Một chiếc ghế văn phòng đã được đẩy gọn dưới gầm bàn."},{"en":"beneath","vi":"Ở phía dưới","ex":"A bag has been placed beneath a bench.","exVi":"Một chiếc túi đã được đặt phía dưới băng ghế."}],
    linking: "ĂN-đơ / bi-NÍT",
    meaning: "Nằm ngay bên dưới",
    trap: "Cụm tủ ETS: 'pushed under / tucked under the desk' (ghế đẩy gọn vào gầm bàn). Đừng nhầm với 'above / on'!",
    example: "An office chair has been pushed under a desk.",
    exampleVi: "Một chiếc ghế văn phòng đã được đẩy gọn dưới gầm bàn."
  },
  {
    id: "v5_4", group: "p1_preps", core: true,
    phrase: "in / inside",
    speakWord: "in, inside",
    audioPairs: [{"en":"in","vi":"Ở trong","ex":"Some flowers have been placed in a vase.","exVi":"Một ít hoa đã được cắm trong bình."},{"en":"inside","vi":"Nằm gọn bên trong","ex":"Some supplies are stored inside a cabinet.","exVi":"Một số đồ dùng được cất bên trong tủ."}],
    linking: "in / in-SAI",
    meaning: "Nằm gọn bên trong hộp, tủ, phòng",
    trap: "Nghe nhanh 'in the' bị nối thành 'in-nờ', còn 'in-SAI' (inside) nhấn âm 2 rất rõ — kiểm tra vật có nằm TRONG hộp/tủ không.",
    example: "Some flowers have been placed in a vase.",
    exampleVi: "Một ít hoa đã được cắm trong bình."
  },
  {
    id: "v5_5", group: "p1_preps", core: true,
    phrase: "next to / beside / by / near",
    speakWord: "next to, beside, by, near",
    audioPairs: [{"en":"next to","vi":"Ngay sát bên cạnh","ex":"A plant has been placed next to a door.","exVi":"Một chậu cây đã được đặt ngay cạnh cửa."},{"en":"beside","vi":"Bên cạnh","ex":"A car is parked beside a building.","exVi":"Một chiếc ô tô đang đỗ bên cạnh tòa nhà."},{"en":"by","vi":"Ở kế bên","ex":"Some chairs are arranged by the window.","exVi":"Một vài chiếc ghế được xếp ngay cạnh cửa sổ."},{"en":"near","vi":"Ở gần","ex":"There's a bench near the entrance.","exVi":"Có một băng ghế ở gần lối vào."}],
    linking: "NÉC-tu / bi-SAI / bai / nia",
    meaning: "Ngay sát bên cạnh, ở gần",
    trap: "'by' ≈ 'near' trong Part 1 (by the window = near the window). Khác 'against' (phải dựa sát vào mặt đứng).",
    example: "A plant has been placed next to a door.",
    exampleVi: "Một chậu cây đã được đặt ngay cạnh cửa."
  },
  {
    id: "v5_6", group: "p1_preps", core: true,
    phrase: "against",
    speakWord: "against",
    linking: "ơ-GENST",
    meaning: "Áp sát, tựa lưng vào tường hoặc cột",
    trap: "Bẫy 'against' ≠ 'next to / beside': Thang/xe đạp phải TỰA HẲN vào tường/cột mới dùng 'against'!",
    example: "A ladder is leaning against a wall.",
    exampleVi: "Một chiếc thang đang dựa sát vào tường."
  },
  {
    id: "v5_7", group: "p1_preps", core: true,
    phrase: "along",
    speakWord: "along",
    linking: "ơ-LONG",
    meaning: "Chạy dọc theo một đường dài",
    trap: "Bẫy 'along' ≠ 'across': Hàng cây/xe đỗ SONG SONG lề đường là 'along'; cắt NGANG qua đường/sông là 'across'!",
    example: "Some cars are parked along a street.",
    exampleVi: "Một vài chiếc xe đang đỗ dọc theo con phố."
  },
  {
    id: "v5_8", group: "p1_preps", core: true,
    phrase: "across / across from",
    speakWord: "across, across from",
    audioPairs: [{"en":"across","vi":"Băng ngang qua","ex":"Some leaves are scattered across a path.","exVi":"Một ít lá rụng nằm rải rác ngang lối đi."},{"en":"across from","vi":"Đối diện ở phía bên kia","ex":"They're sitting across from each other.","exVi":"Họ đang ngồi đối diện nhau."}],
    linking: "ơ-CRÓT / ơ-CRÓT-frơm",
    meaning: "Băng ngang qua, đối diện bên kia",
    trap: "Nghe rõ âm nhấn 'ơ-CRÓT' để không nhầm với 'ơ-LONG' (along). Hai người ngồi đối diện nhau → 'across from each other'.",
    example: "Some leaves are scattered across a path.",
    exampleVi: "Một ít lá rụng nằm rải rác ngang lối đi."
  },
  {
    id: "v5_9", group: "p1_preps", core: true,
    phrase: "between / among",
    speakWord: "between, among",
    audioPairs: [{"en":"between","vi":"Kẹp giữa hai vật","ex":"A chair is placed between two lamps.","exVi":"Một chiếc ghế được đặt giữa hai chiếc đèn."},{"en":"among","vi":"Ở giữa nhiều vật","ex":"There's a bench set among some trees.","exVi":"Có một băng ghế đặt giữa những tán cây."}],
    linking: "bi-TUYN / ơ-MĂNG",
    meaning: "Kẹp giữa hai vật, hoặc giữa nhiều vật",
    trap: "Nghe 'bi-TUYN' → soi tranh xem có ĐÚNG 2 vật kẹp 2 bên không (VD: between two lamps / between two buildings).",
    example: "A chair is placed between two lamps.",
    exampleVi: "Một chiếc ghế được đặt giữa hai chiếc đèn."
  },
  {
    id: "v5_10", group: "p1_preps", core: true,
    phrase: "in front of",
    speakWord: "in front of",
    linking: "in FRĂN-tợp",
    meaning: "Ở phía trước vật khác",
    trap: "Bẫy đảo ngược góc máy với 'behind': Vật nằm GẦN mắt mình hơn là 'in front of', vật bị che khuất phía sau là 'behind'!",
    example: "There's a truck parked in front of a shop.",
    exampleVi: "Có một chiếc xe tải đỗ ngay phía trước cửa hàng."
  },
  {
    id: "v5_11", group: "p1_preps", core: true,
    phrase: "behind",
    speakWord: "behind",
    linking: "bi-HAI",
    meaning: "Ở phía sau, khuất sau vật khác",
    trap: "Bắt âm nhấn 'bi-HAI'! Rất hay bị băng tráo với 'in front of' — người đứng sau quầy thu ngân → 'standing behind a counter'.",
    example: "A woman is standing behind a counter.",
    exampleVi: "Một người phụ nữ đang đứng phía sau quầy."
  },
  {
    id: "v5_12", group: "p1_preps", core: true,
    phrase: "around / surrounding",
    speakWord: "around, surrounding",
    audioPairs: [{"en":"around","vi":"Quây tròn xung quanh","ex":"Some chairs are arranged around a table.","exVi":"Một số chiếc ghế được xếp quây quanh bàn."},{"en":"surrounding","vi":"Bao quanh","ex":"Trees are surrounding a small building.","exVi":"Cây cối đang bao quanh một tòa nhà nhỏ."}],
    linking: "ơ-RAO / sơ-RAO-đing",
    meaning: "Bao quanh, xếp quây tròn",
    trap: "'surrounding' là V-ing trạng thái tĩnh (cây bao quanh tòa nhà) — hợp lệ ở tranh không có người!",
    example: "Some chairs are arranged around a table.",
    exampleVi: "Một số chiếc ghế được xếp quây quanh bàn."
  },
  {
    id: "v5_13", group: "p1_preps", core: true,
    phrase: "in the corner",
    speakWord: "in the corner",
    linking: "in-đơ CO-nơ",
    meaning: "Ở góc phòng",
    trap: "Cụm vị trí cố định siêu hay ra ở tranh nội thất (đèn cây, chậu cây, ghế đặt ở góc phòng).",
    example: "A floor lamp is standing in the corner.",
    exampleVi: "Một chiếc đèn cây đang dựng ở góc phòng."
  },
  {
    id: "v5_14", group: "p1_preps", core: true,
    phrase: "in the middle / center",
    speakWord: "in the middle, in the center",
    audioPairs: [{"en":"in the middle","vi":"Ở chính giữa","ex":"There's a round table in the middle of the room.","exVi":"Có một chiếc bàn tròn ở chính giữa căn phòng."},{"en":"in the center","vi":"Ở trung tâm, giữa phòng","ex":"A fountain stands in the center of a square.","exVi":"Một đài phun nước đứng ở trung tâm quảng trường."}],
    linking: "in-đơ MÍ-đồ / in-đơ SEN-tơ",
    meaning: "Ở chính giữa không gian",
    trap: "Dùng để đối chiếu nhanh với 'in the corner' (ở góc) hoặc 'against the wall' (sát tường).",
    example: "There's a round table in the middle of the room.",
    exampleVi: "Có một chiếc bàn tròn ở chính giữa căn phòng."
  },
  {
    id: "v5_15", group: "p1_preps", core: true,
    phrase: "at the edge of",
    speakWord: "at the edge of",
    linking: "át-đì ÉCH-ợp",
    meaning: "Ở sát mép bàn hoặc mép nước",
    trap: "Tranh ngoài trời có hồ/sông (at the edge of the water) hoặc đồ vật đặt sát mép bàn (at the edge of the desk).",
    example: "There are some trees at the edge of the water.",
    exampleVi: "Có một vài cái cây ở sát mép nước."
  },
  {
    id: "v5_16", group: "p1_preps", core: true,
    phrase: "onto / into",
    speakWord: "onto, into",
    audioPairs: [{"en":"onto","vi":"Chất lên trên bề mặt","ex":"Some boxes have been loaded onto a cart.","exVi":"Một số hộp đã được chất lên xe đẩy."},{"en":"into","vi":"Đi vào hoặc nhìn vào bên trong","ex":"They're going into a building.","exVi":"Họ đang đi vào bên trong một tòa nhà."}],
    linking: "ON-tu / IN-tu",
    meaning: "Lên trên bề mặt, đi vào bên trong",
    trap: "'on / in' tả vị trí đứng yên; còn 'onto' (chất lên xe/kệ — rất hay đi với 'loaded onto') và 'into' (bước vào/nhìn vào trong) chỉ hướng chuyển động!",
    example: "Some boxes have been loaded onto a cart.",
    exampleVi: "Một số hộp đã được chất lên xe đẩy."
  },
  {
    id: "v5_17", group: "p1_preps", core: true,
    phrase: "outside / outdoors",
    speakWord: "outside, outdoors",
    audioPairs: [{"en":"outside","vi":"Ở bên ngoài tòa nhà","ex":"Some people are standing outside.","exVi":"Một số người đang đứng bên ngoài."},{"en":"outdoors","vi":"Ở ngoài trời","ex":"Some crates are being stacked outdoors.","exVi":"Một số thùng hàng đang được xếp chồng ngoài trời."}],
    linking: "ao-SAI / ao-ĐO-z",
    meaning: "Ở bên ngoài, ngoài trời",
    trap: "Phản xạ loại 1 giây! Thấy tranh chụp TRONG NHÀ/NHÀ KHO mà nghe 'outside / outdoors' → gạch thẳng tay!",
    example: "Some people are standing outside.",
    exampleVi: "Một số người đang đứng bên ngoài."
  },
  {
    id: "v5_18", group: "p1_preps", core: true,
    phrase: "through",
    speakWord: "through",
    linking: "thru",
    meaning: "Xuyên qua một không gian",
    trap: "Chỉ hướng di chuyển XUYÊN QUA cửa hàng/cửa ra vào/công viên ('through a store / doorway'), khác với đứng yên trong phòng ('in').",
    example: "Shopping carts are being pushed through a store.",
    exampleVi: "Những chiếc xe đẩy đang được đẩy xuyên qua cửa hàng."
  },
  {
    id: "v5_19", group: "p1_preps", core: false,
    phrase: "downstairs / upstairs",
    speakWord: "downstairs, upstairs",
    audioPairs: [{"en":"downstairs","vi":"Đi xuống cầu thang","ex":"They're carrying a box downstairs.","exVi":"Họ đang khiêng một chiếc hộp xuống cầu thang."},{"en":"upstairs","vi":"Đi lên cầu thang","ex":"A man is walking upstairs.","exVi":"Một người đàn ông đang đi bộ lên cầu thang."}],
    linking: "đao-STEZ / ắp-STEZ",
    meaning: "Xuống cầu thang, lên cầu thang",
    trap: "Bẫy đảo ngược chiều cầu thang! Nhìn kỹ hướng bước chân & mặt người đang đi xuống ('downstairs') hay đi lên ('upstairs').",
    example: "They're carrying a box downstairs.",
    exampleVi: "Họ đang khiêng một chiếc hộp xuống cầu thang."
  },
  {
    id: "v5_20", group: "p1_preps", core: false,
    phrase: "to one side",
    speakWord: "to one side",
    linking: "tu WĂN sai",
    meaning: "Dồn gọn sang một bên",
    trap: "Hay đi với 'stacked / pushed / moved to one side' (dồn ghế/hộp sang 1 bên phòng) — đối chiếu nhanh với 'in the middle / in rows'.",
    example: "The chairs have been stacked to one side.",
    exampleVi: "Những chiếc ghế đã được xếp chồng gọn sang một bên."
  },
  {
    id: "v5_21", group: "p1_preps", core: true,
    phrase: "past",
    speakWord: "past",
    linking: "PÁST",
    meaning: "Đi hoặc chạy ngang qua",
    trap: "ĐẶC SẢN ETS 2026 (3/3 lần xuất hiện đều là ĐÁP ÁN ĐÚNG!): 'walking past a bench / crosswalk', 'riding past a pedestrian'.",
    example: "They're walking past a bench.",
    exampleVi: "Họ đang đi ngang qua một chiếc băng ghế."
  },
  {
    id: "v5_22", group: "p1_preps", core: true,
    phrase: "down / toward",
    speakWord: "down, toward",
    audioPairs: [{"en":"down","vi":"Đi dọc theo, đi xuống","ex":"A man is walking down a stone path.","exVi":"Một người đàn ông đang đi dọc theo lối đi lát đá."},{"en":"toward","vi":"Hướng về phía","ex":"He's pushing a cart toward a doorway.","exVi":"Anh ấy đang đẩy xe hàng hướng về phía lối cửa."}],
    linking: "ĐAO / tơ-UÓT",
    meaning: "Dọc theo / xuống, hoặc hướng về phía",
    trap: "'walking / riding / following down' (đi dọc theo lối đi/hành lang/đường — 4 lần là đáp án đúng ETS 2026!) và 'toward' (hướng về phía).",
    example: "A man is walking down a stone path.",
    exampleVi: "Một người đàn ông đang đi dọc theo lối đi lát đá."
  }
];

if (typeof module !== 'undefined') module.exports = { PART1_RULES, PART1_GROUPS, PART1_BEING_DRILL, PART1_VOCAB };
if (typeof window !== 'undefined') {
  window.PART1_RULES = PART1_RULES;
  window.PART1_GROUPS = PART1_GROUPS;
  window.PART1_BEING_DRILL = PART1_BEING_DRILL;
  window.PART1_VOCAB = PART1_VOCAB;
}
