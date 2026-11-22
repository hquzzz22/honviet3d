import {
  BadgeItem,
  BaiChoiRound,
  QuizQuestion,
  SequenceChallenge,
  ViGiamRound,
} from "@/types/heritage";

export const BADGES: BadgeItem[] = [
  // ================= NHÓM 1: KHÁM PHÁ VÙNG ĐẤT DI SẢN (5 HUY HIỆU) =================
  {
    id: "badge-first-step",
    title: "Bước Chân Khởi Hành",
    icon: "🧭",
    provinceId: "quang-ngai",
    category: "explore",
    tier: "bronze",
    artKey: "first-step",
    targetCount: 1,
    actionMode: "explore",
    desc: "Đánh dấu cột mốc đầu tiên khi bạn bấm mở xem tư liệu một hiện vật bất kỳ trên hệ thống.",
    howToUnlock: "Mở xem chi tiết ít nhất 1 hiện vật tại Không gian 360° hoặc Bảo tàng.",
  },
  {
    id: "badge-xodang",
    title: "Người Bạn Buôn Làng Xơ Đăng",
    icon: "🌾",
    provinceId: "quang-ngai",
    category: "explore",
    tier: "bronze",
    artKey: "xodang-rice",
    targetCount: 3,
    actionMode: "explore",
    desc: "Tìm hiểu không gian mẫu Lễ mừng lúa mới, Nhà Rông và cồng chiêng của người Xơ Đăng tại Quảng Ngãi.",
    howToUnlock: "Khám phá 3 hiện vật tại Quảng Ngãi hoặc giải đúng câu trắc nghiệm Quảng Ngãi.",
  },
  {
    id: "badge-congchieng",
    title: "Hành Hương Lễ Hội & Đại Ngàn",
    icon: "🔔",
    provinceId: "gia-lai",
    category: "explore",
    tier: "crimson",
    artKey: "lotus-gong",
    targetCount: 4,
    actionMode: "explore",
    desc: "Khám phá Lễ hội Chùa Ông Núi (Gia Lai) cùng không gian văn hóa Ê Đê, K'Ho (Đắk Lắk, Lâm Đồng).",
    howToUnlock: "Khám phá 4 hiện vật thuộc Gia Lai, Đắk Lắk, Lâm Đồng hoặc giải câu hỏi Tây Nguyên.",
  },
  {
    id: "badge-bactrungbo",
    title: "Dấu Ấn Kinh Kỳ & Xứ Nghệ",
    icon: "🏯",
    provinceId: "thanh-hoa",
    category: "explore",
    tier: "crimson",
    artKey: "imperial-gate",
    targetCount: 4,
    actionMode: "explore",
    desc: "Theo dấu di tích Lam Kinh (Thanh Hóa), làng quê Ví Giặm (Nghệ An – Hà Tĩnh) và Cố đô Huế.",
    howToUnlock: "Khám phá từ 4 hiện vật trở lên thuộc Thanh Hóa, Nghệ An, Hà Tĩnh hoặc Huế.",
  },
  {
    id: "badge-duyenhai",
    title: "Người Giữ Lửa Biển & Tháp Cổ",
    icon: "🌊",
    provinceId: "khanh-hoa",
    category: "explore",
    tier: "crimson",
    artKey: "sea-tower",
    targetCount: 4,
    actionMode: "explore",
    desc: "Khám phá Lễ hội Cầu ngư Quảng Trị, sân hội Bài Chòi Đà Nẵng và Tháp Bà Ponagar Khánh Hòa.",
    howToUnlock: "Khám phá từ 4 hiện vật trở lên thuộc Quảng Trị, Đà Nẵng hoặc Khánh Hòa.",
  },

  // ================= NHÓM 2: THỬ THÁCH NGHỆ THUẬT & DIỄN XƯỚNG (5 HUY HIỆU) =================
  {
    id: "badge-baichoi",
    title: "Bạn Đồng Hành Cùng Bài Chòi",
    icon: "🎋",
    provinceId: "da-nang",
    category: "art",
    tier: "jade",
    artKey: "baichoi-card",
    targetCount: 1,
    actionMode: "baichoi",
    desc: "Lắng nghe Anh Hiệu hô câu thai và chọn trúng thẻ bài tre đầu tiên tại sân hội Bài Chòi.",
    howToUnlock: "Đoán trúng ít nhất 1 ván tại mục 2. Hội Bài Chòi Đà Nẵng.",
  },
  {
    id: "badge-baichoi-master",
    title: "Trạng Nguyên Hội Bài Chòi",
    icon: "🏆",
    provinceId: "da-nang",
    category: "art",
    tier: "crimson",
    artKey: "baichoi-crown",
    targetCount: 3,
    actionMode: "baichoi",
    desc: "Thông thuộc trọn bộ câu thai dân gian và chiến thắng tuyệt đối cả 3 ván Bài Chòi Trung Bộ.",
    howToUnlock: "Chiến thắng trọn vẹn cả 3/3 ván tại mục 2. Hội Bài Chòi Đà Nẵng.",
  },
  {
    id: "badge-vigiam",
    title: "Sứ Giả Ví – Giặm Xứ Nghệ",
    icon: "🎶",
    provinceId: "nghe-an",
    category: "art",
    tier: "jade",
    artKey: "vigiam-boat",
    targetCount: 2,
    actionMode: "vigiam",
    desc: "Đối đáp chuẩn xác vần lưng và ý nhị trong các canh hát Dân ca Ví, Giặm Nghệ Tĩnh.",
    howToUnlock: "Đối đáp đúng từ 2 canh hát Ví, Giặm trở lên tại mục 3.",
  },
  {
    id: "badge-sound-ear",
    title: "Đôi Tai Thẩm Âm Di Sản",
    icon: "🎧",
    provinceId: "all",
    category: "art",
    tier: "jade",
    artKey: "sound-wave",
    targetCount: 3,
    actionMode: "soundguess",
    desc: "Phân biệt tinh tường âm sắc cồng chiêng, đàn tranh cung đình, kèn Saranai và dân ca truyền thống.",
    howToUnlock: "Nghe và đoán đúng từ 3 mẫu âm thanh trở lên tại mục 5. Đoán Thanh Âm.",
  },
  {
    id: "badge-nhanhac",
    title: "Người Khám Phá Nhã Nhạc",
    icon: "🎵",
    provinceId: "thanh-pho-hue",
    category: "art",
    tier: "jade",
    artKey: "royal-music",
    targetCount: 3,
    actionMode: "quiz",
    desc: "Am hiểu hệ thống nhạc khí cung đình Huế và giá trị văn hiến lịch sử Lam Kinh.",
    howToUnlock: "Giải đúng câu hỏi Huế / Thanh Hóa ở mục 1 hoặc mở 3 hiện vật Huế – Thanh Hóa.",
  },

  // ================= NHÓM 3: CHINH PHỤC TRI THỨC & QUY TRÌNH (3 HUY HIỆU) =================
  {
    id: "badge-sequence",
    title: "Nghệ Nhân Nắm Giữ Quy Trình",
    icon: "📜",
    provinceId: "all",
    category: "knowledge",
    tier: "jade",
    artKey: "sequence-scroll",
    targetCount: 2,
    actionMode: "sequence",
    desc: "Sắp xếp chính xác trình tự chuẩn bị nghi lễ, dòng thời gian lịch sử và quy trình nghề cổ truyền.",
    howToUnlock: "Sắp xếp đúng thứ tự ít nhất 2 chủ đề tại mục 4. Quy trình & Lịch sử.",
  },
  {
    id: "badge-quiz-scholar",
    title: "Học Giả Trắc Nghiệm Di Sản",
    icon: "⭐",
    provinceId: "all",
    category: "knowledge",
    tier: "crimson",
    artKey: "scholar-star",
    targetCount: 6,
    actionMode: "quiz",
    desc: "Vượt qua thử thách kiến thức chuyên sâu trải rộng khắp các vùng văn hóa trên hệ thống.",
    howToUnlock: "Trả lời đúng từ 6 câu hỏi trở lên tại mục 1. Trắc nghiệm Nhận diện Di sản.",
  },
  {
    id: "badge-craft-keeper",
    title: "Người Trân Quý Nghề Xưa",
    icon: "🧵",
    provinceId: "lam-dong",
    category: "knowledge",
    tier: "bronze",
    artKey: "craft-loom",
    targetCount: 5,
    actionMode: "explore",
    desc: "Dành sự quan tâm đặc biệt tới nghề dệt thổ cẩm, đan lát, làm gốm, nón lá và trang phục truyền thống.",
    howToUnlock: "Mở khóa 5 hiện vật thuộc nhóm Nghề thủ công hoặc Trang phục truyền thống.",
  },

  // ================= NHÓM 4: DANH HIỆU TINH HOA – BẬC THẦY (3 HUY HIỆU) =================
  {
    id: "badge-traveler-11",
    title: "Lữ Khách 11 Miền Di Sản",
    icon: "🗺️",
    provinceId: "all",
    category: "mastery",
    tier: "royal",
    artKey: "compass-11",
    targetCount: 11,
    actionMode: "explore",
    desc: "Đặt chân ghé thăm trọn vẹn cả 11 không gian văn hóa từ dải Trường Sơn – Tây Nguyên đến Duyên hải miền Trung.",
    howToUnlock: "Chuyển qua tham quan đủ 11/11 địa phương trên Không gian 360° hoặc Bản đồ.",
  },
  {
    id: "badge-master",
    title: "Đại Sứ Hồn Việt 3D",
    icon: "👑",
    provinceId: "all",
    category: "mastery",
    tier: "royal",
    artKey: "ambassador-crown",
    targetCount: 15,
    actionMode: "explore",
    desc: "Mở khóa từ 15 hiện vật trở lên và tích cực tham gia các thử thách gìn giữ bản sắc văn hóa dân tộc.",
    howToUnlock: "Khám phá tối thiểu 15/71 hiện vật trên toàn hệ thống.",
  },
  {
    id: "badge-guardian-legend",
    title: "Tinh Hoa Người Giữ Hồn Việt",
    icon: "☀️",
    provinceId: "all",
    category: "mastery",
    tier: "royal",
    artKey: "dragon-seal",
    targetCount: 35,
    actionMode: "explore",
    desc: "Danh hiệu cao quý nhất vinh danh người học kiên trì khám phá sâu rộng kho tàng 71 hiện vật và thử thách di sản.",
    howToUnlock: "Khám phá từ 35/71 hiện vật trở lên và mở khóa tối thiểu 10 huy hiệu khác.",
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "q1",
    province: "Quảng Ngãi",
    badgeTarget: "badge-xodang",
    question:
      "Trong không gian Lễ mừng lúa mới của người Xơ Đăng (Quảng Ngãi), công trình kiến trúc nào đóng vai trò là 'trái tim' sinh hoạt chung của cả buôn làng?",
    options: [
      "Nhà Rông (nhà sinh hoạt cộng đồng)",
      "Nhà Dài mẫu hệ",
      "Đình làng ven biển",
      "Lầu Ngũ Phụng",
    ],
    correctIndex: 0,
    explanation:
      "Nhà Rông là trung tâm văn hóa, nơi hội họp, tiếp khách và diễn ra các hoạt động cộng đồng trong Lễ mừng lúa mới của người Xơ Đăng.",
  },
  {
    id: "q2",
    province: "Gia Lai",
    badgeTarget: "badge-congchieng",
    question:
      "Lễ hội Chùa Ông Núi (Chùa Linh Phong – Gia Lai) diễn ra vào thời gian nào hằng năm để người dân và du khách lễ Phật, tưởng niệm Thiền sư Lê Ban?",
    options: [
      "Ngày 10 tháng Ba âm lịch",
      "Ngày 24 – 25 tháng Giêng âm lịch",
      "Ngày Rằm tháng Tám âm lịch",
      "Ngày 23 tháng Chạp âm lịch",
    ],
    correctIndex: 1,
    explanation:
      "Vào ngày 24 – 25 tháng Giêng âm lịch hằng năm, người dân và du khách về Chùa Ông Núi (Chùa Linh Phong) lễ Phật, dâng hương tại chùa và Hang Tổ tưởng niệm Thiền sư Lê Ban.",
  },
  {
    id: "q3",
    province: "Đắk Lắk",
    badgeTarget: "badge-congchieng",
    question:
      "Trong gian khách (Gah) của ngôi Nhà dài Ê Đê tại Đắk Lắk, chiếc ghế gỗ dài nguyên khối dành cho dàn nghệ nhân đánh chiêng ngồi có tên gọi là gì?",
    options: [
      "Ghế Trường kỷ",
      "Sập gụ",
      "Ghế Kpan",
      "Bệ đá chân tảng",
    ],
    correctIndex: 2,
    explanation:
      "Ghế Kpan được đẽo từ một thân cây gỗ lớn nguyên khối dài 7–10m, hai đầu uốn cong như mũi thuyền, là nơi trang trọng dành cho đội chiêng Ê Đê.",
  },
  {
    id: "q8",
    province: "Lâm Đồng",
    badgeTarget: "badge-congchieng",
    question:
      "Dàn chiêng truyền thống đặc trưng của đồng bào K'Ho trên cao nguyên Lâm Đồng thường gồm mấy chiếc chiêng bằng (không núm) phối hợp nhịp nhàng?",
    options: [
      "Chỉ 1 chiếc chiêng đại duy nhất",
      "Bộ 6 chiếc chiêng (Chiêng 6 K'Ho)",
      "Bộ 24 quả chuông đồng treo giá gỗ",
      "Bộ 30 thẻ tre khắc chữ",
    ],
    correctIndex: 1,
    explanation:
      "Bộ chiêng 6 chiếc (Chiêng K'Ho) là biên chế tiêu biểu của cư dân Nam Tây Nguyên tại Lâm Đồng, tạo nên hòa âm đa thanh giàu sức sống núi rừng.",
  },
  {
    id: "q4",
    province: "Thanh Hóa",
    badgeTarget: "badge-nhanhac",
    question:
      "Bảo vật Quốc gia Bia Vĩnh Lăng tại Khu di tích Lam Kinh (Thanh Hóa) ghi lại thân thế, sự nghiệp của vua Lê Thái Tổ do danh nhân nào soạn thảo văn bia?",
    options: [
      "Lê Thánh Tông",
      "Lý Thường Kiệt",
      "Đào Duy Từ",
      "Nguyễn Trãi",
    ],
    correctIndex: 3,
    explanation:
      "Bia Vĩnh Lăng dựng năm Thuận Thiên thứ 6 (1433), bài văn bia do Nguyễn Trãi phụng soạn, là tư liệu lịch sử vô giá về cuộc Khởi nghĩa Lam Sơn.",
  },
  {
    id: "q9",
    province: "Nghệ An",
    badgeTarget: "badge-vigiam",
    question:
      "Không gian diễn xướng Dân ca Ví, Giặm tại Nghệ An gắn bó mật thiết với bối cảnh lao động đời thường nào sau đây?",
    options: [
      "Phường dệt vải, bến đò sông Lam và phường nón làng quê",
      "Thượng điện cung đình nguy nga dành riêng cho hoàng tộc",
      "Đấu trường đua voi giữa rừng khộp",
      "Lễ tế đàn Nam Giao ba năm một lần",
    ],
    correctIndex: 0,
    explanation:
      "Khác với nhạc cung đình, Dân ca Ví, Giặm nảy sinh trực tiếp từ nhịp chèo đò sông Lam, khung cửi phường vải (Nam Đàn) và đồng ruộng xứ Nghệ.",
  },
  {
    id: "q10",
    province: "Hà Tĩnh",
    badgeTarget: "badge-vigiam",
    question:
      "Thể hát 'Giặm' trong Dân ca Ví, Giặm Hà Tĩnh có đặc điểm cấu trúc câu chữ và nhịp điệu nổi bật như thế nào?",
    options: [
      "Không có lời ca, chỉ tấu sáo trúc độc tấu",
      "Thể thơ 5 chữ ngắt nhịp rõ ràng, giàu tính tự sự và khuyên răn đạo lý",
      "Chỉ hát bằng tiếng Phạn cổ trong tháp gạch",
      "Bắt buộc phải có 36 nhạc công cung đình đệm đàn",
    ],
    correctIndex: 1,
    explanation:
      "Hát Giặm thường dùng lối thơ 5 chữ vần lưng chắc khỏe, kết hợp tiếng phách tre gõ nhịp để kể chuyện làng quê, khuyên học và răn dạy điều hay lẽ phải.",
  },
  {
    id: "q5",
    province: "Thành phố Huế",
    badgeTarget: "badge-nhanhac",
    question:
      "Trong Nhã nhạc Cung đình Huế, cặp nhạc khí 'Biên chung' và 'Biên khánh' được chế tác từ hai chất liệu nào trong hệ thống Bát âm?",
    options: [
      "Ti (Tơ) và Trúc (Tre)",
      "Mộc (Gỗ) và Cách (Da)",
      "Kim (Chuông đồng) và Thạch (Khánh đá)",
      "Bào (Quả bầu) và Thổ (Đất nung)",
    ],
    correctIndex: 2,
    explanation:
      "Biên chung gồm 12 quả chuông đồng (nhóm Kim) và Biên khánh gồm 12 tấm khánh đá (nhóm Thạch), dùng trong dàn Nhã nhạc trang trọng nơi Đại Nội Huế.",
  },
  {
    id: "q11",
    province: "Quảng Trị",
    badgeTarget: "badge-duyenhai",
    question:
      "Trong Lễ hội Cầu ngư của cư dân làng biển Quảng Trị, hình tượng 'Nam Hải Đại Tướng Quân' gắn liền với tín ngưỡng tôn kính loài vật linh thiêng nào?",
    options: [
      "Chim Phượng Hoàng trên núi cao",
      "Cá Ông (cá voi) cứu giúp ngư dân vượt sóng dữ ngoài khơi",
      "Voi trắng kéo gỗ đại ngàn",
      "Hổ thần giữ rừng đầu nguồn",
    ],
    correctIndex: 1,
    explanation:
      "Ngư dân vùng biển miền Trung tôn kính gọi cá voi là Cá Ông (Nam Hải Đại Tướng Quân), lập Lăng Ông và tổ chức Lễ hội Cầu ngư cầu trời yên biển lặng.",
  },
  {
    id: "q12",
    province: "Thành phố Đà Nẵng",
    badgeTarget: "badge-baichoi",
    question:
      "Trong hội Bài Chòi dân gian Trung Bộ tại Đà Nẵng, người nghệ nhân vừa rút thẻ tre vừa ứng tác hô hát câu thai dí dỏm kết nối cả sân hội được gọi là ai?",
    options: [
      "Quan Tư lễ triều đình",
      "Già làng giữ kho thóc",
      "Anh Hiệu / Chị Hiệu",
      "Thợ cả lò gốm",
    ],
    correctIndex: 2,
    explanation:
      "Anh Hiệu, Chị Hiệu là linh hồn của hội Bài Chòi, thuộc nằm lòng hàng trăm câu thai truyền thống và ứng tác linh hoạt mang lại tiếng cười cho người chơi ở 9 chòi tre.",
  },
  {
    id: "q6",
    province: "Khánh Hòa",
    badgeTarget: "badge-duyenhai",
    question:
      "Điểm độc đáo nhất trong kỹ thuật tạo dáng của Nghệ thuật làm gốm Chăm truyền thống (UNESCO ghi danh năm 2022) là gì?",
    options: [
      "Không dùng bàn xoay, nghệ nhân đi giật lùi quanh bệ đất để nặn bằng tay",
      "Đổ khuôn thạch cao công nghiệp hàng loạt",
      "Tráng men sứ xanh lam ở nhiệt độ 1300 độ C",
      "Chỉ làm từ bột đá vôi trắng",
    ],
    correctIndex: 0,
    explanation:
      "Nghệ nhân gốm Chăm không dùng bàn xoay mà đặt đất trên bệ cố định, vừa đi giật lùi vòng quanh vừa vuốt nặn bằng tay rồi nung lộ thiên.",
  },
  {
    id: "q7",
    province: "Nguyên tắc Đạo đức Văn hóa",
    badgeTarget: "badge-master",
    question:
      "Theo nguyên tắc đạo đức văn hóa của dự án HỒN VIỆT 3D, khi đưa mô hình 3D minh họa lên website phục vụ học tập, cần thực hiện điều gì?",
    options: [
      "Tự nhận đó là cổ vật thật hàng nghìn năm tuổi để thu hút người xem",
      "Gộp phong tục của nhiều dân tộc khác nhau thành một nghi lễ chung tùy ý",
      "Mô phỏng tùy tiện các nghi thức mật truyền khi chưa tìm hiểu kỹ",
      "Ghi rõ là mô hình minh họa học tập, phân biệt với hiện vật gốc và dẫn nguồn tư liệu",
    ],
    correctIndex: 3,
    explanation:
      "Dự án luôn phân biệt rõ mô hình minh họa với tư liệu thực tế, không gộp phong tục tùy tiện và tôn trọng cộng đồng chủ thể thực hành di sản.",
  },
];

export const BAI_CHOI_ROUNDS: BaiChoiRound[] = [
  {
    id: "bc-1",
    chant:
      "“Đi đâu mang sách mang bầu / Lưng đeo ống quyển, miệng cầu văn chương / Học trò đèn sách vấn vương / Nghe câu thai xướng biết đường chọn ngay!”",
    hint: "Câu thai nhắc đến người học trò mang sách vở đi học ngày xưa.",
    correctCard: "Nhứt Trò",
    cards: [
      { name: "Nhứt Trò", pho: "Pho Văn", icon: "📚", desc: "Hình học trò mang bầu sách" },
      { name: "Tam Quăng", pho: "Pho Văn", icon: "🎣", desc: "Hình người quăng chài" },
      { name: "Tứ Tượng", pho: "Pho Vạn", icon: "🐘", desc: "Hình con voi lớn" },
      { name: "Bát Bồng", pho: "Pho Sách", icon: "👶", desc: "Hình mẹ bồng con" },
    ],
  },
  {
    id: "bc-2",
    chant:
      "“Chân đi lẫm chẫm bốn bề / Vòi dài ngà trắng vỗ về rừng xanh / Giúp dân kéo gỗ hiền lành / Chòi ai có thẻ mau giành lấy cờ!”",
    hint: "Loài vật to lớn có vòi dài, ngà trắng gắn bó với núi rừng.",
    correctCard: "Tứ Tượng",
    cards: [
      { name: "Nhì Nghèo", pho: "Pho Văn", icon: "🥣", desc: "Cảnh đời thanh bạch" },
      { name: "Tứ Tượng", pho: "Pho Vạn", icon: "🐘", desc: "Hình tượng voi hiền lành" },
      { name: "Cửu Điều", pho: "Pho Sách", icon: "🐦", desc: "Hình chim khách" },
      { name: "Ông Ầm", pho: "Pho Văn", icon: "🥁", desc: "Quân bài chữ đỏ" },
    ],
  },
  {
    id: "bc-3",
    chant:
      "“Công cha như núi ngất trời / Nghĩa mẹ như nước ở ngoài biển Đông / Nuôi con khôn lớn ẵm bồng / Nghe câu hiếu thảo động lòng người chơi!”",
    hint: "Hình ảnh người mẹ ẵm bồng nuôi nấng con thơ.",
    correctCard: "Bát Bồng",
    cards: [
      { name: "Lục Chạng", pho: "Pho Vạn", icon: "🌿", desc: "Nhành cây chạng ba" },
      { name: "Thất Liễu", pho: "Pho Văn", icon: "🌳", desc: "Cành liễu rủ" },
      { name: "Bát Bồng", pho: "Pho Sách", icon: "🤱", desc: "Tình mẫu tử ẵm bồng" },
      { name: "Ngũ Trợt", pho: "Pho Sách", icon: "🌧️", desc: "Đường trơn ngày mưa" },
    ],
  },
];

export const VI_GIAM_ROUNDS: ViGiamRound[] = [
  {
    id: "vg-1",
    context:
      "Canh hát Ví Phường Vải (Nam Đàn, Nghệ An) – Khi khách đến thăm phường dệt vải dưới trăng:",
    artistCall:
      "Nghệ nhân hát mở lời:\n“Đêm trăng thanh anh mới hỏi nàng,\nTre non đủ lá đan sàng nên chăng?”",
    options: [
      "“Đan sàng thiếp cũng xin vâng, / Tre vừa đủ lá, non chăng hỡi chàng!” (Đúng vần lưng 'vâng – chăng' & ý nhị)",
      "“Hôm nay trời nắng chang chang, / Ra đồng gặt lúa cả làng cùng vui.”",
      "“Sông Hàn nước chảy trong xanh, / Chòi tre chín cái đợi anh rút bài.”",
    ],
    correctIndex: 0,
    explanation:
      "Câu đối đáp kinh điển trong Ví Phường Vải xứ Nghệ, gieo vần lưng khéo léo ('vâng' – 'chăng') và thể hiện sự thông minh, duyên dáng.",
  },
  {
    id: "vg-2",
    context: "Hát Ví Đò Đưa trên sông Lam (Nghệ An – Hà Tĩnh):",
    artistCall:
      "Nghệ nhân cất câu Ví:\n“Ai biết nước sông Lam răng là trong là đục,\nThì biết sống cuộc đời...”",
    options: [
      "“...đi học cho chăm,\nMai sau khôn lớn về thăm quê nhà.”",
      "“...răng là nhục là vinh,\nThuyền em lên thác xuống ghềnh,\nNước non là nghĩa, là tình ai ơi!”",
      "“...cồng chiêng ngân vang,\nMúa xoang nhịp bước rộn ràng đêm xuân.”",
    ],
    correctIndex: 1,
    explanation:
      "Đây là câu hát Ví đò đưa nổi tiếng nhất xứ Nghệ, sử dụng phương ngữ 'răng' và hình ảnh ẩn dụ dòng sông Lam để nói về đạo lý nhân sinh.",
  },
  {
    id: "vg-3",
    context: "Hát Giặm Khuyên Học làng quê Hồng La (Hà Tĩnh) – Nhịp phách tre 5 chữ:",
    artistCall:
      "Tiếng phách tre gõ nhịp mở đầu:\n“Làm người trọng chữ hiếu trung,\nĐèn khuya gắng sức, sách cùng làm thân...”",
    options: [
      "“...Ra khơi kéo lưới đầy khoang,\nCá tôm tươi tốt cả làng mừng vui.”",
      "“...Đánh chiêng mở hội đầu xuân,\nRượu cần vít cong quây quần bên nhau.”",
      "“...Mai sau thành đạt nên nhân,\nGiúp quê giúp nước mới phần thảo ngay!” (Gieo vần lưng 'thân – nhân' đúng lối Giặm 5 chữ)",
    ],
    correctIndex: 2,
    explanation:
      "Thể Hát Giặm 5 chữ nối vần lưng chữ cuối câu trước ('thân') với chữ thứ ba hoặc cuối câu sau ('nhân'), truyền tải truyền thống hiếu học xứ Nghệ Tĩnh.",
  },
];

export const SEQUENCE_CHALLENGES: SequenceChallenge[] = [
  {
    id: "seq-xodang",
    title: "Trình tự Lễ Mừng Lúa Mới của người Xơ Đăng (Quảng Ngãi)",
    steps: [
      "Thu hoạch những bông lúa chín đầu mùa đẹp nhất trên rẫy và đan gùi tre đưa về buôn.",
      "Cất lúa vào kho thóc (lẫm lúa), giã gạo mới và ủ ché rượu cần truyền thống.",
      "Dựng cây nêu trang trí hoa văn tại sân Nhà Rông và chỉnh âm bộ cồng chiêng.",
      "Cả buôn làng quây quần bên Nhà Rông, đánh chiêng, múa xoang và thưởng thức cơm lúa mới.",
    ],
  },
  {
    id: "seq-lamson",
    title: "Dòng thời gian Khởi nghĩa Lam Sơn & Di tích Lam Kinh (Thanh Hóa)",
    steps: [
      "Năm 1416 – 1418: Hội thề Lũng Nhai và Lê Lợi dựng cờ khởi nghĩa tại núi rừng Lam Sơn.",
      "Năm 1424 – 1425: Nghĩa quân tiến vào Nghệ An, mở rộng vùng giải phóng tới Thuận Hóa.",
      "Năm 1426 – 1427: Chiến thắng Tốt Động – Chúc Động và đại thắng Chi Lăng – Xương Giang.",
      "Năm 1428 – 1433: Lê Thái Tổ lên ngôi, dựng kinh điện Lam Kinh và khắc Bia Vĩnh Lăng.",
    ],
  },
  {
    id: "seq-thocam",
    title: "Quy trình Dệt Thổ Cẩm Truyền thống Tây Nguyên (Đắk Lắk – Lâm Đồng)",
    steps: [
      "Trồng bông trên nương rẫy, thu hoạch quả bông chín trắng, bật bông và kéo sợi mảnh.",
      "Nhuộm sợi bằng nguyên liệu rừng tự nhiên: đen từ lá chàm, đỏ từ vỏ cây, vàng từ nghệ rừng.",
      "Mắc sợi dọc lên khung dệt truyền thống và luồn que tre cài từng đường hoa văn hình học.",
      "Hoàn thiện tấm vải thổ cẩm và khâu ghép thành trang phục lễ hội của cộng đồng.",
    ],
  },
  {
    id: "seq-caungu",
    title: "Trình tự Lễ hội Cầu Ngư & Ra khơi đầu năm làng biển Quảng Trị",
    steps: [
      "Các vị bô lão và ngư dân trang hoàng Đình làng biển, Lăng Ông và chuẩn bị lễ phẩm đầu xuân.",
      "Cử hành lễ nghinh Thần Nam Hải trang nghiêm với cờ ngũ sắc, kiệu rước và tiếng trống hội.",
      "Biểu diễn diễn xướng Hò chèo cạn trên sân lăng để cầu mưa thuận gió hòa, tôm cá đầy khoang.",
      "Đoàn thuyền gỗ truyền thống mở lễ xuất bến vươn khơi chuyến biển đầu tiên trong năm mới.",
    ],
  },
];
