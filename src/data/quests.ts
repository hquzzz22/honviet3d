import {
  BadgeItem,
  BaiChoiRound,
  QuizQuestion,
  SequenceChallenge,
  ViGiamRound,
} from "@/types/heritage";

export const BADGES: BadgeItem[] = [
  {
    id: "badge-xodang",
    title: "Người Bạn Buôn Làng Xơ Đăng",
    icon: "🌾",
    provinceId: "quang-ngai",
    desc: "Khám phá không gian mẫu Lễ mừng lúa mới của người Xơ Đăng tại Quảng Ngãi.",
  },
  {
    id: "badge-congchieng",
    title: "Hành Hương Lễ Hội & Đại Ngàn",
    icon: "🪷",
    provinceId: "gia-lai",
    desc: "Khám phá Lễ hội Chùa Ông Núi (Gia Lai) cùng không gian văn hóa cồng chiêng Tây Nguyên (Đắk Lắk, Lâm Đồng).",
  },
  {
    id: "badge-vigiam",
    title: "Sứ Giả Ví – Giặm",
    icon: "🎶",
    provinceId: "nghe-an",
    desc: "Hoàn thành thử thách đối đáp Dân ca Ví, Giặm Nghệ Tĩnh (Nghệ An – Hà Tĩnh).",
  },
  {
    id: "badge-nhanhac",
    title: "Người Khám Phá Nhã Nhạc",
    icon: "🏯",
    provinceId: "thanh-pho-hue",
    desc: "Khám phá không gian Nhã nhạc cung đình Huế và lịch sử Lam Kinh.",
  },
  {
    id: "badge-baichoi",
    title: "Bạn Đồng Hành Cùng Bài Chòi",
    icon: "🎴",
    provinceId: "da-nang",
    desc: "Chiến thắng ván Bài Chòi mô phỏng và khám phá di sản Duyên hải (Đà Nẵng, Quảng Trị, Khánh Hòa).",
  },
  {
    id: "badge-master",
    title: "Đại Sứ Hồn Việt 3D",
    icon: "👑",
    provinceId: "all",
    desc: "Mở khóa từ 15 hiện vật trở lên và hoàn thành các thử thách giữ hồn di sản.",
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
      "Lễ hội Chùa Ông Núi (Chùa Linh Phong – Gia Lai) diễn ra vào thời gian nào hằng năm để người dân và du khách lễ Phật, dâng hương tưởng niệm Thiền sư Lê Ban và cầu bình an đầu xuân?",
    options: [
      "Ngày 24 – 25 tháng Giêng âm lịch",
      "Ngày 10 tháng Ba âm lịch",
      "Ngày Rằm tháng Tám âm lịch",
      "Ngày 23 tháng Chạp âm lịch",
    ],
    correctIndex: 0,
    explanation:
      "Vào ngày 24 – 25 tháng Giêng âm lịch hằng năm, người dân và du khách về Chùa Ông Núi (Chùa Linh Phong) lễ Phật, dâng hương tại chùa và Hang Tổ tưởng niệm Thiền sư Lê Ban, cầu bình an đầu xuân.",
  },
  {
    id: "q3",
    province: "Đắk Lắk",
    badgeTarget: "badge-congchieng",
    question:
      "Trong gian khách (Gah) của ngôi Nhà dài Ê Đê tại Đắk Lắk, chiếc ghế gỗ dài nguyên khối dành cho dàn nghệ nhân đánh chiêng ngồi có tên gọi là gì?",
    options: [
      "Ghế Kpan",
      "Ghế Trường kỷ",
      "Sập gụ",
      "Bệ đá chân tảng",
    ],
    correctIndex: 0,
    explanation:
      "Ghế Kpan được đẽo từ một thân cây gỗ lớn nguyên khối dài 7–10m, hai đầu uốn cong như mũi thuyền, là nơi trang trọng dành cho đội chiêng Ê Đê.",
  },
  {
    id: "q4",
    province: "Thanh Hóa",
    badgeTarget: "badge-nhanhac",
    question:
      "Bảo vật Quốc gia Bia Vĩnh Lăng tại Khu di tích Lam Kinh (Thanh Hóa) ghi lại thân thế, sự nghiệp của vua Lê Thái Tổ do danh nhân nào soạn thảo văn bia?",
    options: [
      "Nguyễn Trãi",
      "Lê Thánh Tông",
      "Lý Thường Kiệt",
      "Đào Duy Từ",
    ],
    correctIndex: 0,
    explanation:
      "Bia Vĩnh Lăng dựng năm Thuận Thiên thứ 6 (1433), bài văn bia do Nguyễn Trãi phụng soạn, là tư liệu lịch sử vô giá về cuộc Khởi nghĩa Lam Sơn.",
  },
  {
    id: "q5",
    province: "Thành phố Huế",
    badgeTarget: "badge-nhanhac",
    question:
      "Trong Nhã nhạc Cung đình Huế, cặp nhạc khí 'Biên chung' và 'Biên khánh' được chế tác từ hai chất liệu nào trong hệ thống Bát âm?",
    options: [
      "Kim (Chuông đồng) và Thạch (Khánh đá)",
      "Ti (Tơ) và Trúc (Tre)",
      "Mộc (Gỗ) và Cách (Da)",
      "Bào (Quả bầu) và Thổ (Đất nung)",
    ],
    correctIndex: 0,
    explanation:
      "Biên chung gồm 12 quả chuông đồng (nhóm Kim) và Biên khánh gồm 12 tấm khánh đá (nhóm Thạch), dùng trong dàn Nhã nhạc cung đình Huế.",
  },
  {
    id: "q6",
    province: "Khánh Hòa",
    badgeTarget: "badge-baichoi",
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
    province: "Nguyên tắc Đạo đức Văn hóa (Mục X)",
    badgeTarget: "badge-master",
    question:
      "Theo nguyên tắc đạo đức văn hóa của dự án HỒN VIỆT 3D, khi đưa mô hình 3D do nhóm tự dựng lên website, cần thực hiện điều gì?",
    options: [
      "Ghi rõ đó là mô hình minh họa phục vụ học tập, không nhận là hiện vật gốc và dẫn nguồn tư liệu",
      "Tự nhận đó là cổ vật thật hàng nghìn năm tuổi để thu hút người xem",
      "Gộp phong tục của nhiều dân tộc khác nhau thành một nghi lễ chung tùy ý",
      "Mô phỏng tùy tiện các nghi thức mật truyền khi chưa có sự đồng ý của cộng đồng",
    ],
    correctIndex: 0,
    explanation:
      "Mục X của tài liệu quy định rõ: cần phân biệt mô hình minh họa với hiện vật gốc, không gộp phong tục tùy tiện và luôn tôn trọng quyền của cộng đồng thực hành di sản.",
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
      { name: "Bát Bồng", pho: "Pho Sách", icon: "🤱", desc: "Tình mẫu tử ẵm bồng" },
      { name: "Lục Chạng", pho: "Pho Vạn", icon: "🌿", desc: "Nhành cây chạng ba" },
      { name: "Thất Liễu", pho: "Pho Văn", icon: "🌳", desc: "Cành liễu rủ" },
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
      "“...răng là nhục là vinh,\nThuyền em lên thác xuống ghềnh,\nNước non là nghĩa, là tình ai ơi!”",
      "“...đi học cho chăm,\nMai sau khôn lớn về thăm quê nhà.”",
      "“...cồng chiêng ngân vang,\nMúa xoang nhịp bước rộn ràng đêm xuân.”",
    ],
    correctIndex: 0,
    explanation:
      "Đây là câu hát Ví đò đưa nổi tiếng nhất xứ Nghệ, sử dụng phương ngữ 'răng' và hình ảnh ẩn dụ dòng sông Lam để nói về đạo lý nhân sinh.",
  },
];

export const SEQUENCE_CHALLENGES: SequenceChallenge[] = [
  {
    id: "seq-xodang",
    title: "Trình tự Chuẩn bị Lễ Mừng Lúa Mới của người Xơ Đăng (Quảng Ngãi)",
    steps: [
      "1. Thu hoạch những bông lúa chín đầu mùa đẹp nhất trên rẫy và đan gùi tre vận chuyển về buôn.",
      "2. Cất lúa vào kho thóc (lẫm lúa), giã gạo mới và ủ ché rượu cần truyền thống.",
      "3. Dựng cây nêu trang trí hoa văn tại sân Nhà Rông và chỉnh âm bộ cồng chiêng.",
      "4. Cả buôn làng quây quần bên Nhà Rông, đánh chiêng, múa xoang và thưởng thức cơm lúa mới.",
    ],
  },
  {
    id: "seq-lamson",
    title: "Dòng thời gian Khởi nghĩa Lam Sơn (Không gian Lễ hội Lam Kinh – Thanh Hóa)",
    steps: [
      "1. Năm 1416 – 1418: Hội thề Lũng Nhai và Lê Lợi dựng cờ khởi nghĩa tại núi rừng Lam Sơn (Thanh Hóa).",
      "2. Năm 1424 – 1425: Nghĩa quân tiến vào Nghệ An, giải phóng vùng đất rộng lớn từ Thanh Hóa đến Thuận Hóa.",
      "3. Năm 1426 – 1427: Chiến thắng Tốt Động – Chúc Động và đại thắng Chi Lăng – Xương Giang.",
      "4. Năm 1428 – 1433: Lê Thái Tổ lên ngôi mở đầu triều Hậu Lê, xây dựng kinh điện Lam Kinh và dựng Bia Vĩnh Lăng.",
    ],
  },
  {
    id: "seq-thocam",
    title: "Quy trình Dệt Thổ Cẩm Truyền thống Tây Nguyên (Đắk Lắk – Lâm Đồng)",
    steps: [
      "1. Trồng bông trên nương rẫy, thu hoạch quả bông chín trắng và bật bông, kéo thành sợi mảnh.",
      "2. Nhuộm sợi bằng nguyên liệu rừng tự nhiên: màu đen từ lá chàm, màu đỏ từ vỏ cây, màu vàng từ nghệ rừng.",
      "3. Mắc sợi dọc lên khung dệt truyền thống và dùng que tre cài từng đường hoa văn hình học đối xứng.",
      "4. Hoàn thiện tấm vải thổ cẩm và khâu ghép thành trang phục lễ hội của cộng đồng.",
    ],
  },
];
