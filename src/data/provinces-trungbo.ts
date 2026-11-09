import { ProvinceSpace } from "@/types/heritage";

export const TRUNG_BO_PROVINCES: ProvinceSpace[] = [
  // 5. THANH HÓA – KHÔNG GIAN LỄ HỘI LAM KINH
  {
    id: "thanh-hoa",
    order: 5,
    name: "Thanh Hóa",
    subRegion: "Bắc Trung Bộ (Di tích Quốc gia Đặc biệt Lam Kinh)",
    filterGroup: "bac-trung-bo",
    spaceTitle: "Không gian Lễ hội Lam Kinh & Khởi nghĩa Lam Sơn",
    communityNote:
      "Tập trung vào lịch sử Khởi nghĩa Lam Sơn, vua Lê Thái Tổ và triều Hậu Lê",
    mapCoords: { x: 162, y: 142 },
    themeColors: {
      skyTop: "#1f120e",
      skyBottom: "#3d2214",
      ground: "#2b211a",
      accent: "#e0b252",
    },
    architectureType: "dien-lam-kinh",
    coreValues: [
      "Lịch sử Khởi nghĩa Lam Sơn",
      "Tín ngưỡng tưởng niệm tiền nhân",
      "Nghi lễ truyền thống",
      "Kiến trúc di tích Hậu Lê",
      "Truyền thống yêu nước",
    ],
    summary:
      "Trở về vùng đất địa linh Lam Kinh, dạo bước trên sân Rồng, tìm hiểu văn bia Vĩnh Lăng và lắng nghe tiếng trống hội hào hùng tái hiện hào khí Lam Sơn.",
    questHint:
      "Lần theo dấu tích lịch sử, tìm hiểu các hiện vật và sắp xếp đúng các mốc sự kiện Khởi nghĩa Lam Sơn.",
    objects: [
      {
        id: "th-trong-hoi",
        name: "Trống hội Lam Kinh",
        category: "music",
        icon: "🥁",
        pos: { x: 0.34, y: 0.62 },
        visualType: "drum-ceremonial",
        origin: "Không gian sân hội Di tích lịch sử Lam Kinh (Thọ Xuân, Thanh Hóa)",
        historyAndUse:
          "Trống đại cỡ lớn sơn son thếp vàng, được đánh theo các hồi trống trận và trống tế lễ truyền thống.",
        culturalMeaning:
          "Gợi nhắc hào khí nghĩa quân Lam Sơn tụ nghĩa dưới cờ Bình Định Vương Lê Lợi.",
        festivalRole: "Khai hội Lam Kinh vào dịp 22 tháng 8 âm lịch hằng năm.",
        soundPreset: "drum-festival",
        soundSubtitle:
          "[Âm thanh lễ hội]: Hồi trống hội Lam Kinh dồn dập, hào hùng vang vọng khắp sơn lăng.",
        sourceNote: "Tư liệu Ban Quản lý Di tích lịch sử Lam Kinh.",
      },
      {
        id: "th-bia-da",
        name: "Bia Vĩnh Lăng (Bảo vật Quốc gia)",
        category: "knowledge",
        icon: "🪨",
        pos: { x: 0.74, y: 0.54 },
        visualType: "stone-stele",
        origin: "Khu di tích Lam Kinh (Dựng năm Thuận Thiên thứ 6 – 1433)",
        historyAndUse:
          "Bia đá nguyên khối đặt trên lưng rùa đá lớn, khắc bài văn bia do danh nhân Nguyễn Trãi soạn thảo ghi lại thân thế và sự nghiệp cứu nước của vua Lê Thái Tổ.",
        culturalMeaning:
          "Kiệt tác điêu khắc đá thời Lê Sơ và là tư liệu lịch sử vô giá về cuộc Khởi nghĩa Lam Sơn.",
        festivalRole:
          "Điểm tham quan, học tập lịch sử trọng tâm của thế hệ trẻ khi về thăm Lam Kinh.",
        soundPreset: "imperial-bell",
        soundSubtitle:
          "[Âm thanh thuyết minh]: Ngân vang lời văn bia Vĩnh Lăng do Nguyễn Trãi phụng soạn năm 1433.",
        sourceNote:
          "Hồ sơ Bảo vật Quốc gia Bia Vĩnh Lăng – Cục Di sản Văn hóa.",
      },
      {
        id: "th-kieu-ruoc",
        name: "Kiệu rước Lễ hội Lam Kinh",
        category: "festival",
        icon: "🏮",
        pos: { x: 0.25, y: 0.72 },
        visualType: "palanquin",
        origin: "Nghi thức rước kiệu truyền thống tại Lễ hội Lam Kinh",
        historyAndUse:
          "Kiệu chạm trổ tứ linh sơn son thếp vàng do đội trai tráng tuyển chọn thực hiện nghi thức rước về sân Chính điện.",
        culturalMeaning:
          "Thể hiện lòng thành kính, đạo lý 'Uống nước nhớ nguồn' của nhân dân đối với các bậc tiền nhân mở nước.",
        festivalRole: "Nghi thức trung tâm trong phần lễ tại sân điện Lam Kinh.",
        soundPreset: "drum-festival",
        soundSubtitle:
          "[Âm thanh nghi lễ]: Tiếng nhạc bát âm và nhịp bước chân đoàn rước kiệu trang nghiêm.",
        sourceNote:
          "Hồ sơ Di sản văn hóa phi vật thể Quốc gia Lễ hội Lam Kinh.",
      },
      {
        id: "th-trang-phuc-nghi-le",
        name: "Trang phục Nghi lễ truyền thống",
        category: "costume",
        icon: "👘",
        pos: { x: 0.64, y: 0.72 },
        visualType: "imperial-robe",
        origin: "Trang phục đội tế lễ và diễn xướng tại Lễ hội Lam Kinh",
        historyAndUse:
          "Áo thụng lam, mũ cánh chuồn, hia vải và trang phục nghĩa quân Lam Sơn trong phần hội tái hiện lịch sử.",
        culturalMeaning:
          "Giữ gìn nét trang nghiêm của cổ lễ truyền thống vùng đất Lam Sơn.",
        festivalRole:
          "Sử dụng trong các nghi thức tế lễ và hoạt cảnh lịch sử.",
        soundPreset: "imperial-bell",
        soundSubtitle:
          "[Âm thanh không gian]: Tiếng khánh đồng và chuông ngân trang trọng nơi sân điện.",
        sourceNote: "Tư liệu Lễ hội Lam Kinh.",
      },
      {
        id: "th-hien-vat-lam-son",
        name: "Mô hình Hiện vật Khởi nghĩa Lam Sơn",
        category: "craft",
        icon: "⚔️",
        pos: { x: 0.48, y: 0.68 },
        visualType: "historical-relic",
        origin: "Mô hình minh họa phục vụ giáo dục lịch sử (1418 – 1427)",
        historyAndUse:
          "Mô phỏng ấn tín, gươm báu Thuận Thiên trong truyền thuyết hồ Lục Thủy và các di vật gốm sứ thời Lê Sơ tìm thấy tại Lam Kinh.",
        culturalMeaning:
          "Khơi dậy niềm tự hào về ý chí kiên cường mười năm nằm gai nếm mật của nghĩa quân Lam Sơn.",
        festivalRole: "Trưng bày giáo dục trực quan về lịch sử dân tộc.",
        soundPreset: "drum-festival",
        soundSubtitle:
          "[Âm thanh lịch sử]: Hào khí Hội thề Lũng Nhai và chiến thắng Chi Lăng – Xương Giang.",
        sourceNote:
          "Lưu ý đạo đức văn hóa: Đây là mô hình minh họa giáo dục, không gán ghép thành cổ vật gốc.",
      },
      {
        id: "th-chinh-dien",
        name: "Chính điện Lam Kinh",
        category: "architecture",
        icon: "🏯",
        pos: { x: 0.5, y: 0.35 },
        visualType: "imperial-palace",
        origin: "Trung tâm kiến trúc Khu di tích Quốc gia Đặc biệt Lam Kinh",
        historyAndUse:
          "Công trình kiến trúc gỗ lim bề thế gồm 3 tòa: Quang Đức, Sùng Hiếu, Diên Khánh dựng theo bố cục chữ Công truyền thống.",
        culturalMeaning:
          "Biểu trưng cho nghệ thuật kiến trúc cung điện và điêu khắc gỗ tinh xảo thời Hậu Lê.",
        festivalRole: "Không gian trang nghiêm nhất của toàn bộ khu di tích.",
        soundPreset: "imperial-bell",
        soundSubtitle:
          "[Âm thanh không gian]: Tiếng chuông ngân thanh tịnh giữa rừng lim cổ thụ Lam Kinh.",
        sourceNote: "Tư liệu Ban Quản lý Di tích Lam Kinh.",
      },
    ],
  },

  // 6. NGHỆ AN – KHÔNG GIAN DÂN CA VÍ, GIẶM NGHỆ TĨNH
  {
    id: "nghe-an",
    order: 6,
    name: "Nghệ An",
    subRegion: "Bắc Trung Bộ (Không gian Văn hóa Xứ Nghệ)",
    filterGroup: "bac-trung-bo",
    spaceTitle: "Không gian Dân ca Ví, Giặm Nghệ Tĩnh",
    communityNote: "Di sản văn hóa phi vật thể đại diện của nhân loại (UNESCO 2014)",
    mapCoords: { x: 155, y: 175 },
    themeColors: {
      skyTop: "#131e24",
      skyBottom: "#2b3828",
      ground: "#252f20",
      accent: "#e0b252",
    },
    architectureType: "lang-que-xunghe",
    coreValues: [
      "Dân ca Ví, Giặm",
      "Văn hóa lao động",
      "Nghệ thuật ngôn từ phương ngữ",
      "Truyền thống truyền khẩu",
      "Tình cảm gia đình & quê hương",
    ],
    summary:
      "Về thăm làng quê xứ Nghệ bên dòng sông Lam xanh biếc, ghé bến đò, phường vải và sân đình để lắng nghe những câu hát Ví, Giặm mộc mạc mà sâu nặng nghĩa tình.",
    questHint:
      "Nghe trích đoạn dân ca Ví, Giặm, chọn câu đối đáp đúng vần điệu và ghép câu hát với hoàn cảnh lao động.",
    objects: [
      {
        id: "na-non-la",
        name: "Nón lá & Hình ảnh lao động xứ Nghệ",
        category: "costume",
        icon: "👒",
        pos: { x: 0.28, y: 0.65 },
        visualType: "conical-hat",
        origin: "Đời sống lao động nông nghiệp vùng Nghệ Tĩnh",
        historyAndUse:
          "Chiếc nón lá che nắng mưa trên đồng ruộng, đồng thời là đạo cụ duyên dáng của các liền chị trong những canh hát Ví phường nón, Ví đồng ruộng.",
        culturalMeaning:
          "Biểu tượng của sự tần tảo, chịu thương chịu khó và nét duyên đằm thắm của người dân xứ Nghệ.",
        festivalRole:
          "Hiện diện trong hầu hết các hoạt cảnh diễn xướng dân ca Ví, Giặm.",
        soundPreset: "vigiam-song",
        soundSubtitle:
          "[Âm thanh dân ca]: Giai điệu Ví đồng ruộng ngân nga sâu lắng giữa cánh đồng lúa.",
        sourceNote: "Hồ sơ Dân ca Ví, Giặm Nghệ Tĩnh – UNESCO.",
      },
      {
        id: "na-khung-cui",
        name: "Khung cửi Phường Vải",
        category: "craft",
        icon: "🧵",
        pos: { x: 0.68, y: 0.58 },
        visualType: "loom-frame",
        origin: "Không gian Hát Ví Phường Vải truyền thống (Kim Liên, Nam Đàn)",
        historyAndUse:
          "Nơi các cô gái vừa quay tơ, kéo sợi, dệt vải dưới ánh trăng vừa hát đối đáp cùng các chàng trai tài hoa và văn nhân.",
        culturalMeaning:
          "Cái nôi sản sinh ra những câu hát Ví phường vải giàu chất văn chương, triết lý và nhân văn.",
        festivalRole: "Không gian diễn xướng tiêu biểu nhất của nghệ thuật hát Ví.",
        soundPreset: "loom-weave",
        soundSubtitle:
          "[Âm thanh không gian]: Tiếng quay tơ kẽo kẹt hòa cùng câu hát Ví phường vải đêm trăng.",
        sourceNote:
          "Tư liệu Bảo tàng Xô Viết Nghệ Tĩnh & Trung tâm Bảo tồn Dân ca.",
      },
      {
        id: "na-ben-song",
        name: "Mái chèo & Bến đò Sông Lam",
        category: "knowledge",
        icon: "🛶",
        pos: { x: 0.22, y: 0.76 },
        visualType: "dugout-canoe",
        origin: "Không gian sông nước dòng Lam (Ví đò đưa)",
        historyAndUse:
          "Gắn với nghề chèo đò dọc trên sông Lam; nhịp chèo khoan nhặt tạo nên điệu Ví đò đưa mênh mang, sâu lắng.",
        culturalMeaning:
          "Gửi gắm nỗi niềm thương nhớ quê hương, nghĩa tình sâu nặng như nước dòng Lam.",
        festivalRole: "Bối cảnh diễn xướng Ví đò đưa nổi tiếng.",
        soundPreset: "water-stream",
        soundSubtitle:
          "[Âm thanh sông nước]: Tiếng mái chèo khua nước dòng Lam và câu Ví đò đưa ngân dài.",
        sourceNote: "Tư liệu Dân ca Ví, Giặm Nghệ Tĩnh.",
      },
      {
        id: "na-san-dinh",
        name: "Sân đình làng xứ Nghệ",
        category: "architecture",
        icon: "🏛️",
        pos: { x: 0.5, y: 0.38 },
        visualType: "village-communal-house",
        origin: "Kiến trúc đình làng truyền thống Nghệ An",
        historyAndUse:
          "Không gian kiến trúc gỗ chạm khắc tinh xảo với sân gạch rộng, nơi dân làng tụ họp sau mùa gặt.",
        culturalMeaning:
          "Điểm tựa tinh thần cộng đồng và là sân khấu lớn của các cuộc hát hội làng.",
        festivalRole:
          "Nơi trình diễn các tiết mục Ví, Giặm giao duyên và Giặm kể chuyện.",
        soundPreset: "vigiam-song",
        soundSubtitle:
          "[Âm thanh diễn xướng]: Tiếng đàn nhị và câu hát Giặm vang lên ấm áp nơi sân đình.",
        sourceNote: "Tư liệu di tích kiến trúc nghệ thuật Nghệ An.",
      },
      {
        id: "na-trang-phuc",
        name: "Trang phục Dân gian Ví, Giặm",
        category: "costume",
        icon: "👘",
        pos: { x: 0.54, y: 0.68 },
        visualType: "imperial-robe",
        origin: "Trang phục lao động và trình diễn dân gian Nghệ Tĩnh",
        historyAndUse:
          "Áo bà ba nâu, áo tứ thân/ngũ thân mộc mạc, khăn mỏ quạ hoặc khăn đóng giản dị, chân chất.",
        culturalMeaning:
          "Tôn vinh vẻ đẹp giản dị, gắn liền với thực tế lao động không cầu kỳ sân khấu hóa.",
        festivalRole:
          "Giúp người xem cảm nhận trọn vẹn hơi thở đời sống làng quê.",
        soundPreset: "vigiam-song",
        soundSubtitle:
          "[Âm thanh thuyết minh]: Nét mộc mạc của trang phục diễn xướng dân ca Ví, Giặm.",
        sourceNote: "Hồ sơ Dân ca Ví, Giặm Nghệ Tĩnh.",
      },
      {
        id: "na-so-loi-ca",
        name: "Sổ lời ca & Từ điển Phương ngữ Xứ Nghệ",
        category: "music",
        icon: "📜",
        pos: { x: 0.76, y: 0.72 },
        visualType: "scroll-book",
        origin: "Kho tàng văn học truyền khẩu Nghệ Tĩnh",
        historyAndUse:
          "Lưu giữ các làn điệu Ví và Giặm cùng hệ thống từ ngữ địa phương (mô, tê, răng, rứa, thương, nhớ...).",
        culturalMeaning:
          "Làm giàu bản sắc tiếng Việt qua lối gieo vần lưng, thể thơ lục bát và ngũ ngôn biến thể.",
        festivalRole:
          "Tư liệu học tập để người trẻ hiểu và hát đúng tinh thần Ví, Giặm.",
        soundPreset: "vigiam-song",
        soundSubtitle:
          "[Âm thanh lời ca]: 'Ai biết nước sông Lam răng là trong là đục, thì biết sống cuộc đời răng là nhục là vinh...'",
        sourceNote:
          "Nguồn: Tuyển tập Dân ca Ví, Giặm Nghệ Tĩnh (được phép trích dẫn phục vụ giáo dục).",
      },
    ],
  },

  // 7. HÀ TĨNH – KHÔNG GIAN DÂN CA VÀ DIỄN XƯỚNG DÂN GIAN
  {
    id: "ha-tinh",
    order: 7,
    name: "Hà Tĩnh",
    subRegion: "Bắc Trung Bộ (Không gian Văn hóa Hồng La)",
    filterGroup: "bac-trung-bo",
    spaceTitle: "Không gian Dân ca và Diễn xướng Dân gian Hà Tĩnh",
    communityNote:
      "Không gian văn hóa núi Hồng – sông La với hát Giặm, hát Sắc bùa và trò Kiều",
    mapCoords: { x: 168, y: 205 },
    themeColors: {
      skyTop: "#161a24",
      skyBottom: "#2d2a20",
      ground: "#24281e",
      accent: "#f6d586",
    },
    architectureType: "lang-que-hatinh",
    coreValues: [
      "Dân ca Ví, Giặm",
      "Nghệ thuật diễn xướng dân gian",
      "Văn hóa làng quê Hồng – La",
      "Truyền thống truyền khẩu & hiếu học",
    ],
    summary:
      "Dạo bước giữa làng quê Hà Tĩnh yên bình bên bến nước, sân đình, tìm hiểu nhạc cụ dân tộc và tham gia đối đáp câu hát cùng các nghệ nhân dân gian.",
    questHint:
      "Lựa chọn câu hát phù hợp để đối đáp trọn vẹn với nhân vật nghệ nhân tại sân diễn xướng.",
    objects: [
      {
        id: "ht-nhac-cu",
        name: "Đàn Nhị, Sáo trúc & Phách tre",
        category: "music",
        icon: "🎻",
        pos: { x: 0.34, y: 0.62 },
        visualType: "flute-bamboo",
        origin: "Nhạc cụ đệm truyền thống trong diễn xướng dân gian Hà Tĩnh",
        historyAndUse:
          "Tiếng đàn nhị da diết kết hợp cùng sáo trúc và nhịp phách tre giữ nhịp 2/4 đặc trưng cho thể hát Giặm.",
        culturalMeaning:
          "Nâng đỡ giọng hát mộc mạc của nghệ nhân, tạo chiều sâu cảm xúc cho câu ca.",
        festivalRole:
          "Hòa tấu trong các canh hát hội làng và câu lạc bộ dân ca.",
        soundPreset: "vigiam-song",
        soundSubtitle:
          "[Âm thanh nhạc cụ]: Tiếng đàn nhị và sáo trúc ngân nga giai điệu quê hương núi Hồng sông La.",
        sourceNote: "Tư liệu Trung tâm Văn hóa – Điện ảnh tỉnh Hà Tĩnh.",
      },
      {
        id: "ht-quat-giay",
        name: "Quạt giấy & Đạo cụ diễn xướng",
        category: "festival",
        icon: "🪭",
        pos: { x: 0.64, y: 0.6 },
        visualType: "scroll-book",
        origin: "Đạo cụ biểu diễn trong diễn xướng dân gian & Trò Kiều",
        historyAndUse:
          "Chiếc quạt giấy tre làm điểm tựa cho động tác tay uyển chuyển khi nghệ nhân vào vai nhân vật kể chuyện bằng thơ ca.",
        culturalMeaning:
          "Thể hiện sự tinh tế, ý nhị trong nghệ thuật biểu diễn truyền thống vùng văn hóa Tiên Điền – Nghi Xuân.",
        festivalRole:
          "Sử dụng trong các tiết mục hát Giặm kể chuyện và diễn xướng dân gian.",
        soundPreset: "craft-bamboo",
        soundSubtitle:
          "[Âm thanh diễn xướng]: Nhịp phách và tiếng mở quạt duyên dáng trên chiếu hát.",
        sourceNote: "Tư liệu văn hóa dân gian Hà Tĩnh.",
      },
      {
        id: "ht-ben-nuoc",
        name: "Bến nước làng quê sông La",
        category: "knowledge",
        icon: "💧",
        pos: { x: 0.22, y: 0.75 },
        visualType: "water-wharf",
        origin: "Không gian sinh hoạt cộng đồng ven sông La, sông Ngàn Phố",
        historyAndUse:
          "Nơi người dân gặp gỡ, trò chuyện sau giờ làm đồng và cất lên những câu hát đối đáp ứng tác tại chỗ.",
        culturalMeaning:
          "Gắn kết tình làng nghĩa xóm và nuôi dưỡng mạch nguồn dân ca trong đời sống thường nhật.",
        festivalRole: "Bối cảnh tự nhiên của hình thức hát Ví giao duyên.",
        soundPreset: "water-stream",
        soundSubtitle:
          "[Âm thanh thiên nhiên]: Tiếng sóng nước sông La vỗ nhẹ vào bậc đá bến làng.",
        sourceNote: "Tư liệu địa chí văn hóa Hà Tĩnh.",
      },
      {
        id: "ht-san-dien-xuong",
        name: "Sân diễn xướng cộng đồng",
        category: "architecture",
        icon: "🏛️",
        pos: { x: 0.5, y: 0.38 },
        visualType: "village-communal-house",
        origin: "Sân đình và nhà văn hóa truyền thống làng quê Hà Tĩnh",
        historyAndUse:
          "Trải chiếu cói dưới bóng đa cổ thụ để các thế hệ nghệ nhân cao tuổi truyền dạy từng làn điệu cho học sinh.",
        culturalMeaning:
          "Không gian trao truyền di sản sống động giữa các thế hệ.",
        festivalRole: "Tổ chức hội thi, giao lưu dân ca Ví, Giặm.",
        soundPreset: "vigiam-song",
        soundSubtitle:
          "[Âm thanh cộng đồng]: Tiếng hát đối đáp giữa nghệ nhân và các em học sinh.",
        sourceNote: "Mô hình CLB Dân ca Ví, Giặm trường học tại Hà Tĩnh.",
      },
      {
        id: "ht-ban-loi-ca",
        name: "Bản lời ca Hát Giặm khuyên học",
        category: "music",
        icon: "📜",
        pos: { x: 0.52, y: 0.7 },
        visualType: "scroll-book",
        origin: "Thể loại Giặm khuyên, Giặm vè truyền thống Hà Tĩnh",
        historyAndUse:
          "Cấu trúc khổ thơ 5 chữ ngắt nhịp rõ ràng, dùng để khuyên răn con cháu hiếu thảo, chăm chỉ học hành và giữ gìn đạo lý.",
        culturalMeaning:
          "Giá trị giáo dục đạo đức sâu sắc thông qua âm nhạc dân gian.",
        festivalRole:
          "Trình diễn mở màn trong các buổi sinh hoạt văn hóa học đường.",
        soundPreset: "vigiam-song",
        soundSubtitle:
          "[Âm thanh lời ca]: Nhịp Giặm 5 chữ mộc mạc khuyên răn đạo làm người và truyền thống hiếu học.",
        sourceNote: "Tư liệu giáo dục địa phương tỉnh Hà Tĩnh.",
      },
      {
        id: "ht-nong-cu",
        name: "Đôi quang gánh & Nông cụ đồng chiêm",
        category: "craft",
        icon: "🌾",
        pos: { x: 0.78, y: 0.72 },
        visualType: "rice-sheaf",
        origin: "Lao động nông nghiệp truyền thống cư dân Hà Tĩnh",
        historyAndUse:
          "Gắn liền với nhịp bước chân gánh lúa, cấy cày trên đồng ruộng, nơi nhịp lao động hóa thành nhịp điệu câu ca.",
        culturalMeaning:
          "Minh chứng cho nguồn gốc lao động của nghệ thuật dân ca.",
        festivalRole:
          "Đạo cụ chân thực trong các hoạt cảnh tái hiện không gian diễn xướng xưa.",
        soundPreset: "nature-harvest",
        soundSubtitle:
          "[Âm thanh lao động]: Tiếng kẽo kẹt đôi quang gánh trên đường làng mùa gặt.",
        sourceNote: "Bảo tàng tỉnh Hà Tĩnh.",
      },
    ],
  },

  // 8. THÀNH PHỐ HUẾ – KHÔNG GIAN NHÃ NHẠC CUNG ĐÌNH
  {
    id: "thanh-pho-hue",
    order: 8,
    name: "Thành phố Huế",
    subRegion: "Bắc Trung Bộ (Quần thể Di tích Cố đô Huế)",
    filterGroup: "bac-trung-bo",
    spaceTitle: "Không gian Nhã nhạc và Lễ hội Cung đình Huế",
    communityNote:
      "Phân biệt rõ tư liệu lịch sử triều Nguyễn với hoạt động trình diễn bảo tồn hiện nay",
    mapCoords: { x: 196, y: 256 },
    themeColors: {
      skyTop: "#1a111e",
      skyBottom: "#381c22",
      ground: "#291c18",
      accent: "#f6d586",
    },
    architectureType: "ngo-mon-hue",
    coreValues: [
      "Nhã nhạc Cung đình Huế",
      "Múa cung đình",
      "Kiến trúc Đại Nội – Ngọ Môn",
      "Nghi lễ triều Nguyễn",
      "Nghệ thuật trang trí pháp lam & thủ công",
    ],
    summary:
      "Bước qua Cổng Ngọ Môn uy nghiêm vào sân Điện Thái Hòa và Duyệt Thị Đường, chiêm ngưỡng bộ Biên chung – Biên khánh và thưởng thức kiệt tác Nhã nhạc Cung đình Huế.",
    questHint:
      "Nhận diện các nhạc cụ cung đình, phân loại theo nhóm Bát âm và lắng nghe trích đoạn Nhã nhạc.",
    objects: [
      {
        id: "hue-dan-tranh",
        name: "Đàn Tranh cung đình",
        category: "music",
        icon: "🎼",
        pos: { x: 0.3, y: 0.6 },
        visualType: "zither-instrument",
        origin: "Dàn Nhã nhạc Cung đình Huế (UNESCO công nhận năm 2003)",
        historyAndUse:
          "Đàn thập lục (16 dây) thân gỗ ngô đồng cẩn ốc xà cừ tinh xảo, cho âm thanh trong trẻo, thanh thoát.",
        culturalMeaning:
          "Giữ vai trò dẫn dắt giai điệu mềm mại, sang trọng trong các bản Tứ đại cảnh, Lưu thủy – Kim tiền.",
        festivalRole:
          "Trình tấu trong các buổi hòa nhạc thính phòng cung đình tại Duyệt Thị Đường.",
        soundPreset: "dan-tranh-hue",
        soundSubtitle:
          "[Âm thanh tư liệu]: Tiếng đàn tranh cung đình Huế ngân vang khúc Lưu Thủy – Kim Tiền.",
        sourceNote:
          "Nguồn: Hồ sơ Nhã nhạc, âm nhạc cung đình Việt Nam – UNESCO.",
      },
      {
        id: "hue-dan-ty-ba",
        name: "Đàn Tỳ Bà cung đình",
        category: "music",
        icon: "🪕",
        pos: { x: 0.42, y: 0.66 },
        visualType: "zither-instrument",
        origin: "Nhạc cụ dây gảy chủ đạo trong dàn Tiểu nhạc cung đình Huế",
        historyAndUse:
          "Thùng đàn hình quả lê bổ đôi, 4 dây tơ, cần đàn gắn các phím tre cao, tạo âm sắc ấm áp, trang nhã.",
        culturalMeaning:
          "Biểu trưng cho vẻ đẹp bác học, chuẩn mực của âm nhạc cung đình triều Nguyễn.",
        festivalRole:
          "Hòa tấu cùng đàn nguyệt, đàn nhị, đàn tam và sáo trong dàn nhạc cung đình.",
        soundPreset: "dan-tranh-hue",
        soundSubtitle:
          "[Âm thanh nhạc cụ]: Tiếng đàn tỳ bà hòa quyện cùng dàn tiểu nhạc cung đình.",
        sourceNote: "Trung tâm Bảo tồn Di tích Cố đô Huế.",
      },
      {
        id: "hue-trong-cung-dinh",
        name: "Trống Cung đình (Kiến cổ / Bồng cổ)",
        category: "music",
        icon: "🥁",
        pos: { x: 0.22, y: 0.7 },
        visualType: "drum-ceremonial",
        origin: "Dàn Đại nhạc Cung đình Huế",
        historyAndUse:
          "Trống lớn đặt trên giá gỗ chạm rồng sơn son thếp vàng, điều khiển tiết tấu uy nghiêm của cả dàn Đại nhạc.",
        culturalMeaning:
          "Thể hiện sự tôn nghiêm của các đại lễ triều đình xưa như lễ Đại triều, lễ Vạn thọ.",
        festivalRole:
          "Mở đầu các nghi thức trình diễn tái hiện lễ nhạc cung đình.",
        soundPreset: "drum-festival",
        soundSubtitle:
          "[Âm thanh lễ nhạc]: Tiếng trống Đại nhạc uy nghiêm vang lên trước sân Điện Thái Hòa.",
        sourceNote: "Bảo tàng Cổ vật Cung đình Huế.",
      },
      {
        id: "hue-chuong-khanh",
        name: "Biên Chung & Biên Khánh",
        category: "music",
        icon: "🔔",
        pos: { x: 0.68, y: 0.58 },
        visualType: "gong-set",
        origin: "Nhạc khí đặc trưng nhóm Kim (đồng) và Thạch (đá) trong Nhã nhạc",
        historyAndUse:
          "Gồm dàn 12 quả chuông đồng (Biên chung) và 12 tấm khánh đá (Biên khánh) treo trên giá gỗ sơn thếp, mỗi chiếc ứng với một luật âm chính xác.",
        culturalMeaning:
          "Đỉnh cao của kỹ thuật đúc đồng và chế tác đá âm nhạc thời Nguyễn.",
        festivalRole:
          "Sử dụng trong dàn Nhã nhạc tế Giao, tế Miếu trang trọng.",
        soundPreset: "imperial-bell",
        soundSubtitle:
          "[Âm thanh nhạc khí]: Tiếng chuông đồng Biên chung hòa cùng tiếng đá ngân Biên khánh trong vắt.",
        sourceNote: "Trung tâm Bảo tồn Di tích Cố đô Huế.",
      },
      {
        id: "hue-ao-mao",
        name: "Áo Mão Nhạc công & Vũ công Cung đình",
        category: "costume",
        icon: "👘",
        pos: { x: 0.78, y: 0.68 },
        visualType: "imperial-robe",
        origin: "Trang phục trình diễn nghệ thuật cung đình Huế",
        historyAndUse:
          "Áo giao lĩnh, áo thụng thêu hoa văn mây, sóng nước, bát bửu kết hợp mão trang sức theo đúng quy định từng đội nhạc, đội múa.",
        culturalMeaning:
          "Phản ánh mỹ thuật cung đình tinh tế và tính quy phạm của nghệ thuật cổ điển.",
        festivalRole:
          "Được phục dựng công phu phục vụ trình diễn bảo tồn tại Nhà hát Duyệt Thị Đường.",
        soundPreset: "dan-tranh-hue",
        soundSubtitle:
          "[Âm thanh thuyết minh]: Trang phục trình diễn Nhã nhạc được phục dựng theo tư liệu lịch sử.",
        sourceNote:
          "Phân biệt rõ trang phục phục dựng biểu diễn với cổ vật gốc trong bảo tàng.",
      },
      {
        id: "hue-ngo-mon",
        name: "Cổng Ngọ Môn – Đại Nội Huế",
        category: "architecture",
        icon: "🏯",
        pos: { x: 0.5, y: 0.34 },
        visualType: "imperial-palace",
        origin: "Quần thể Di tích Cố đô Huế (Di sản Văn hóa Thế giới UNESCO 1993)",
        historyAndUse:
          "Xây dựng năm Minh Mạng thứ 14 (1833), gồm phần đài cổng bằng đá thanh, gạch vồ và lầu Ngũ Phụng bằng gỗ lim 2 tầng mái lợp ngói lưu ly vàng – xanh.",
        culturalMeaning:
          "Biểu tượng kiến trúc tiêu biểu nhất của Kinh thành Huế và lịch sử triều Nguyễn.",
        festivalRole:
          "Không gian biểu tượng của các kỳ Festival Huế và trình diễn lễ nhạc.",
        soundPreset: "imperial-bell",
        soundSubtitle:
          "[Âm thanh không gian]: Tiếng chuông lầu Ngũ Phụng ngân vang trên bầu trời Cố đô.",
        sourceNote: "Hồ sơ Quần thể Di tích Cố đô Huế – UNESCO.",
      },
      {
        id: "hue-mua-cung-dinh",
        name: "Điệu múa Lục Cúng Hoa Đăng",
        category: "festival",
        icon: "🏮",
        pos: { x: 0.54, y: 0.72 },
        visualType: "dance-circle",
        origin: "Nghệ thuật Múa cung đình Huế",
        historyAndUse:
          "Các vũ công tay nâng hai đài sen lung linh ánh nến, di chuyển tạo đội hình uyển chuyển theo nhịp nhạc cung đình.",
        culturalMeaning:
          "Cầu chúc quốc thái dân an, mưa thuận gió hòa và tôn vinh vẻ đẹp thanh tao.",
        festivalRole:
          "Tiết mục múa cổ điển tiêu biểu tại Duyệt Thị Đường và Festival Huế.",
        soundPreset: "dan-tranh-hue",
        soundSubtitle:
          "[Âm thanh diễn xướng]: Nhạc khúc Lục Cúng Hoa Đăng nhịp nhàng theo từng bước múa đèn hoa sen.",
        sourceNote: "Nhà hát Nghệ thuật Truyền thống Cung đình Huế.",
      },
    ],
  },

  // 9. QUẢNG TRỊ – KHÔNG GIAN VĂN HÓA LÀNG BIỂN & LỄ HỘI CẦU NGƯ
  {
    id: "quang-tri",
    order: 9,
    name: "Quảng Trị",
    subRegion: "Bắc Trung Bộ (Văn hóa Làng biển Cửa Việt – Cửa Tùng)",
    filterGroup: "bac-trung-bo",
    spaceTitle: "Không gian Văn hóa Làng biển và Lễ hội Cầu ngư",
    communityNote:
      "Tín ngưỡng cư dân ven biển Quảng Trị và tri thức đi biển truyền thống",
    mapCoords: { x: 184, y: 235 },
    themeColors: {
      skyTop: "#0e1d29",
      skyBottom: "#1b3a4b",
      ground: "#2b302c",
      accent: "#4cb59c",
    },
    architectureType: "lang-bien-quangtri",
    coreValues: [
      "Tín ngưỡng dân gian miền biển",
      "Nghề cá truyền thống",
      "Tri thức đi biển",
      "Nghệ thuật diễn xướng chèo cạn",
      "Tinh thần tương trợ trên biển",
    ],
    summary:
      "Đặt chân đến làng chài ven biển Quảng Trị trong ngày hội Cầu ngư đầu xuân, tìm hiểu nghề đan lưới, tri thức xem sao vượt sóng và ý thức bảo vệ môi trường biển.",
    questHint:
      "Tìm hiểu vật dụng của ngư dân, nhận diện hoạt động nghề cá và hoàn thành thử thách bảo vệ đại dương.",
    objects: [
      {
        id: "qt-thuyen-danh-ca",
        name: "Thuyền gỗ đánh cá truyền thống",
        category: "craft",
        icon: "⛵",
        pos: { x: 0.26, y: 0.66 },
        visualType: "dugout-canoe",
        origin: "Làng nghề đóng thuyền ven biển Quảng Trị",
        historyAndUse:
          "Thuyền gỗ ghép ván kín kẽ bằng dầu rái và xơ tre, phần mũi thuyền vẽ đôi mắt thuyền hướng ra khơi xa.",
        culturalMeaning:
          "Người bạn đồng hành tin cậy của ngư dân giữa trùng khơi và biểu tượng vươn khơi bám biển.",
        festivalRole:
          "Được trang hoàng cờ hoa rực rỡ trong nghi thức mở biển đầu năm.",
        soundPreset: "water-stream",
        soundSubtitle:
          "[Âm thanh biển cả]: Tiếng sóng biển vỗ mạn thuyền rì rầm nơi bến cá.",
        sourceNote: "Tư liệu văn hóa biển đảo Quảng Trị.",
      },
      {
        id: "qt-luoi-ca",
        name: "Lưới cá & Nghề đan lưới",
        category: "craft",
        icon: "🕸️",
        pos: { x: 0.68, y: 0.66 },
        visualType: "bamboo-basket",
        origin: "Làng chài Cửa Tùng, Cửa Việt, Vĩnh Thái (Quảng Trị)",
        historyAndUse:
          "Đan bằng ghim tre và sợi gai/sợi cước bền chắc với kích thước mắt lưới phù hợp từng mùa cá, tránh tận diệt cá nhỏ.",
        culturalMeaning:
          "Phản ánh sự cần cù và tri thức khai thác biển có trách nhiệm của ngư dân.",
        festivalRole:
          "Ngư cụ được kiểm tra, sửa sang chu đáo trước ngày lễ ra khơi.",
        soundPreset: "craft-bamboo",
        soundSubtitle:
          "[Âm thanh lao động]: Tiếng thoi đan lưới thoăn thoắt dưới bóng dừa ven biển.",
        sourceNote: "Tư liệu nghề cá truyền thống Quảng Trị.",
      },
      {
        id: "qt-ca-ong",
        name: "Tín ngưỡng thờ Cá Ông (Nam Hải Đại Tướng Quân)",
        category: "knowledge",
        icon: "🐋",
        pos: { x: 0.5, y: 0.56 },
        visualType: "historical-relic",
        origin: "Tín ngưỡng dân gian của các làng chài ven biển miền Trung",
        historyAndUse:
          "Cá voi (Cá Ông) được ngư dân tôn kính như vị thần hộ mệnh luôn cứu giúp thuyền bè gặp giông bão ngoài khơi.",
        culturalMeaning:
          "Nuôi dưỡng lòng nhân ái, sự biết ơn biển cả và ý thức bảo vệ các loài sinh vật biển quý hiếm.",
        festivalRole:
          "Trung tâm của Lễ hội Cầu ngư cầu mong sóng yên biển lặng, tôm cá đầy khoang.",
        soundPreset: "drum-festival",
        soundSubtitle:
          "[Âm thanh thuyết minh]: Tín ngưỡng thờ Cá Ông – nét đẹp nhân văn của cư dân vạn chài.",
        sourceNote:
          "Trình bày tôn trọng tín ngưỡng cộng đồng làng biển địa phương.",
      },
      {
        id: "qt-trong-le-hoi",
        name: "Trống hội Cầu ngư & Hò chèo cạn",
        category: "music",
        icon: "🥁",
        pos: { x: 0.38, y: 0.72 },
        visualType: "drum-ceremonial",
        origin: "Phần hội trong Lễ hội Cầu ngư truyền thống",
        historyAndUse:
          "Tiếng trống giữ nhịp cho đội hình hát Bả trạo / Hò chèo cạn mô phỏng động tác chèo thuyền vượt sóng.",
        culturalMeaning:
          "Khích lệ tinh thần đoàn kết, đồng tâm hiệp lực của các bạn thuyền trước mỗi chuyến biển.",
        festivalRole:
          "Khuấy động không khí phần hội rộn ràng trên sân đình làng biển.",
        soundPreset: "drum-festival",
        soundSubtitle:
          "[Âm thanh diễn xướng]: Nhịp trống Cầu ngư hòa cùng câu hò khoan khỏe khoắn của ngư dân.",
        sourceNote: "Tư liệu Lễ hội Cầu ngư Quảng Trị.",
      },
      {
        id: "qt-dinh-lang-bien",
        name: "Đình làng biển & Lăng Ông",
        category: "architecture",
        icon: "🏛️",
        pos: { x: 0.5, y: 0.36 },
        visualType: "village-communal-house",
        origin: "Kiến trúc tín ngưỡng ven biển Quảng Trị",
        historyAndUse:
          "Xây dựng vững chãi hướng mặt ra biển Đông, mái trang trí hình lưỡng long chầu nguyệt và sóng nước.",
        culturalMeaning:
          "Điểm tựa tinh thần của cộng đồng ngư dân qua bao thế hệ.",
        festivalRole: "Không gian tổ chức Lễ hội Cầu ngư truyền thống.",
        soundPreset: "imperial-bell",
        soundSubtitle:
          "[Âm thanh không gian]: Tiếng chuông đình làng hòa cùng tiếng gió biển lồng lộng.",
        sourceNote: "Sở Văn hóa, Thể thao và Du lịch Quảng Trị.",
      },
      {
        id: "qt-ban-do-bien",
        name: "Bản đồ & Tri thức Đi biển dân gian",
        category: "knowledge",
        icon: "🧭",
        pos: { x: 0.78, y: 0.54 },
        visualType: "scroll-book",
        origin: "Kinh nghiệm hàng hải truyền thống của ngư dân miền Trung",
        historyAndUse:
          "Định hướng bằng sao Bắc Đẩu, sao Mai, quan sát màu nước, hướng gió, mây trời và các luồng cá di cư qua câu ca dao tục ngữ.",
        culturalMeaning:
          "Kho tàng tri thức bản địa quý báu về thiên nhiên và chủ quyền vùng biển quê hương.",
        festivalRole: "Được các lão ngư truyền dạy cho lớp thanh niên trẻ.",
        soundPreset: "water-stream",
        soundSubtitle:
          "[Âm thanh thuyết minh]: 'Tôm đi chạng vạng, cá đi rạng đông' – Tri thức biển ngàn đời.",
        sourceNote: "Tư liệu Văn hóa biển Việt Nam.",
      },
    ],
  },

  // 10. THÀNH PHỐ ĐÀ NẴNG – KHÔNG GIAN NGHỆ THUẬT BÀI CHÒI
  {
    id: "da-nang",
    order: 10,
    name: "Thành phố Đà Nẵng",
    subRegion: "Duyên hải Nam Trung Bộ (Không gian Nghệ thuật Bài Chòi)",
    filterGroup: "nam-trung-bo",
    spaceTitle: "Không gian Nghệ thuật Bài Chòi Trung Bộ",
    communityNote: "Di sản văn hóa phi vật thể đại diện của nhân loại (UNESCO 2017)",
    mapCoords: { x: 218, y: 278 },
    themeColors: {
      skyTop: "#1f1410",
      skyBottom: "#422518",
      ground: "#302218",
      accent: "#e0b252",
    },
    architectureType: "hoi-bai-choi",
    coreValues: [
      "Âm nhạc dân gian Bài Chòi",
      "Thơ ca & Câu thai ứng tác",
      "Nghệ thuật diễn xuất của Anh/Chị Hiệu",
      "Trò chơi cộng đồng ngày xuân",
      "Giao lưu giữa các thế hệ",
    ],
    summary:
      "Hòa mình vào sân hội Bài Chòi rực rỡ ánh đèn lồng với 9 chòi tre, lắng nghe Anh Hiệu, Chị Hiệu hô hát câu thai hóm hỉnh và thử tài chọn đúng quân bài!",
    questHint:
      "Tham gia một ván Bài Chòi mô phỏng: lắng nghe câu thai của nghệ nhân và chọn đúng thẻ bài tương ứng.",
    objects: [
      {
        id: "dn-the-bai",
        name: "Bộ Thẻ bài Bài Chòi (30 quân bài)",
        category: "craft",
        icon: "🎴",
        pos: { x: 0.38, y: 0.62 },
        visualType: "baichoi-cards",
        origin: "Nghệ thuật Bài Chòi Trung Bộ tại Đà Nẵng – Quảng Nam",
        historyAndUse:
          "Bộ bài gồm 30 thẻ bài tre chia làm 3 pho: pho Văn, pho Vạn, pho Sách (như Nhứt Trò, Nhì Nghèo, Tam Quăng, Tứ Tượng, Bát Bồng, Cửu Điều, Ông Ầm...).",
        culturalMeaning:
          "Mỗi quân bài là một bức tranh khắc gỗ dân gian gắn với những câu thơ lục bát phản ánh đời sống bình dị, hài hước.",
        festivalRole:
          "Phát cho người chơi ngồi trên các chòi tre để dò theo tiếng hô của Hiệu.",
        soundPreset: "baichoi-chant",
        soundSubtitle:
          "[Âm thanh Bài Chòi]: Tiếng phách song loan lách cách và câu hô thai ngân vang tên quân bài.",
        sourceNote: "Nguồn: Hồ sơ Nghệ thuật Bài Chòi Trung Bộ – UNESCO.",
      },
      {
        id: "dn-choi-tre",
        name: "Hệ thống Chòi tre sân hội",
        category: "architecture",
        icon: "🎋",
        pos: { x: 0.22, y: 0.56 },
        visualType: "nha-rong",
        origin: "Không gian tổ chức hội Bài Chòi cổ truyền",
        historyAndUse:
          "Gồm 9 hoặc 11 chòi dựng bằng tre, lợp tranh chia làm hai dãy đối diện nhau cùng một chòi Trung ương ở giữa.",
        culturalMeaning:
          "Bắt nguồn từ những chòi canh nương rẫy của người dân miền Trung xưa, nay trở thành không gian văn hóa cộng đồng ấm áp.",
        festivalRole:
          "Nơi người chơi ngồi nghe hát, gõ mõ tre khi trúng bài và nhận cờ thưởng.",
        soundPreset: "craft-bamboo",
        soundSubtitle:
          "[Âm thanh sân hội]: Tiếng mõ tre gõ vang từ chòi người chơi báo hiệu đã ăn bài!",
        sourceNote: "Tư liệu Bảo tàng Đà Nẵng.",
      },
      {
        id: "dn-ong-the",
        name: "Ống thẻ tre trung tâm",
        category: "festival",
        icon: "🎍",
        pos: { x: 0.5, y: 0.66 },
        visualType: "bamboo-basket",
        origin: "Đạo cụ trung tâm của Anh Hiệu / Chị Hiệu",
        historyAndUse:
          "Ống tre lớn cắm các thẻ bài con được đặt giữa sân hội; Anh Hiệu vừa múa vừa rút ngẫu nhiên một thẻ rồi ứng tác câu hát đố.",
        culturalMeaning:
          "Tạo nên sự hồi hộp, bất ngờ và cuốn hút cho suốt cuộc chơi.",
        festivalRole: "Nút mở cho mỗi lượt hô hát Bài Chòi.",
        soundPreset: "baichoi-chant",
        soundSubtitle:
          "[Âm thanh trò chơi]: Tiếng xóc ống thẻ tre rộn rã trước khi Anh Hiệu cất tiếng hô.",
        sourceNote: "Hồ sơ Nghệ thuật Bài Chòi Trung Bộ.",
      },
      {
        id: "dn-trong-phach",
        name: "Trống chiến, Đàn nhị & Song loan",
        category: "music",
        icon: "🥁",
        pos: { x: 0.68, y: 0.62 },
        visualType: "drum-ceremonial",
        origin: "Dàn nhạc đệm Bài Chòi truyền thống",
        historyAndUse:
          "Kết hợp bốn làn điệu chính: Xuân nữ, Xàng xê, Cổ bản và Hò Quảng cùng tiếng trống chầu, kèn bầu và phách song loan.",
        culturalMeaning:
          "Tạo nên âm hưởng vừa rộn ràng ngày xuân vừa sâu lắng tình người.",
        festivalRole: "Đệm nhạc xuyên suốt cho nghệ nhân Hiệu biểu diễn.",
        soundPreset: "baichoi-chant",
        soundSubtitle:
          "[Âm thanh nhạc cụ]: Làn điệu Xuân Nữ và Xàng Xê rộn ràng trên sân hội Bài Chòi.",
        sourceNote: "Sở Văn hóa và Thể thao TP. Đà Nẵng.",
      },
      {
        id: "dn-san-khau",
        name: "Sân khấu Hô Bài Chòi",
        category: "festival",
        icon: "🏮",
        pos: { x: 0.5, y: 0.38 },
        visualType: "village-communal-house",
        origin: "Không gian trình diễn Bài Chòi bên bờ sông Hàn – Đà Nẵng",
        historyAndUse:
          "Không gian mở kết nối nghệ nhân với hàng trăm khán giả và người chơi ở các chòi xung quanh.",
        culturalMeaning:
          "Điểm hẹn văn hóa đặc sắc thu hút giới trẻ và du khách tìm hiểu di sản.",
        festivalRole: "Tâm điểm diễn xướng của cả hội Bài Chòi.",
        soundPreset: "baichoi-chant",
        soundSubtitle:
          "[Âm thanh diễn xướng]: 'Lẳng lặng mà nghe, tôi hô con bài gì đây...'",
        sourceNote: "Tư liệu CLB Bài Chòi Sông Hàn – Đà Nẵng.",
      },
      {
        id: "dn-trang-phuc-hieu",
        name: "Trang phục Nghệ nhân Hiệu",
        category: "costume",
        icon: "👘",
        pos: { x: 0.78, y: 0.7 },
        visualType: "imperial-robe",
        origin: "Trang phục truyền thống của Anh Hiệu và Chị Hiệu",
        historyAndUse:
          "Áo dài ngũ thân hoặc áo bà ba lụa màu sắc tươi sáng, thắt lưng lụa xanh đỏ, đầu đội khăn đóng truyền thống.",
        culturalMeaning:
          "Tôn lên vẻ duyên dáng, hoạt bát và gần gũi của người nghệ nhân dân gian.",
        festivalRole: "Giúp nhân vật Hiệu nổi bật giữa sân hội xuân.",
        soundPreset: "baichoi-chant",
        soundSubtitle:
          "[Âm thanh thuyết minh]: Nét duyên dáng trong trang phục và điệu bộ của Anh Hiệu, Chị Hiệu.",
        sourceNote: "Hồ sơ Nghệ thuật Bài Chòi Trung Bộ.",
      },
    ],
  },

  // 11. KHÁNH HÒA – KHÔNG GIAN LỄ HỘI THÁP BÀ PONAGAR
  {
    id: "khanh-hoa",
    order: 11,
    name: "Khánh Hòa",
    subRegion: "Duyên hải Nam Trung Bộ (Di tích Quốc gia Đặc biệt Tháp Bà Ponagar)",
    filterGroup: "nam-trung-bo",
    spaceTitle: "Không gian Lễ hội Tháp Bà Ponagar",
    communityNote:
      "Tôn trọng tín ngưỡng và phân biệt rõ thực hành của cộng đồng Chăm với tín ngưỡng cư dân địa phương",
    mapCoords: { x: 262, y: 392 },
    themeColors: {
      skyTop: "#21110e",
      skyBottom: "#4a2416",
      ground: "#332018",
      accent: "#e65c4c",
    },
    architectureType: "thap-cham-ponagar",
    coreValues: [
      "Kiến trúc Tháp Chăm cổ",
      "Tín ngưỡng thờ Thiên Y A Na",
      "Nghệ thuật múa Chăm",
      "Âm nhạc trống Ghi-năng & kèn Saranai",
      "Nghề gốm Chăm thủ công",
    ],
    summary:
      "Chiêm ngưỡng quần thể kiến trúc Tháp Bà Ponagar bằng gạch nung đỏ rực trên đồi Cù Lao, lắng nghe tiếng trống Ghi-năng, kèn Saranai và tìm hiểu nghề gốm Chăm cổ truyền.",
    questHint:
      "Nhận diện chi tiết kiến trúc Tháp Chăm, nhạc cụ truyền thống và các giá trị giao thoa văn hóa Việt – Chăm.",
    objects: [
      {
        id: "kh-thap-cham",
        name: "Kiến trúc Tháp Chăm Ponagar",
        category: "architecture",
        icon: "🛕",
        pos: { x: 0.5, y: 0.34 },
        visualType: "cham-tower",
        origin:
          "Đồi Cù Lao bên bờ sông Cái (Nha Trang, Khánh Hòa – Thế kỷ VIII đến XIII)",
        historyAndUse:
          "Quần thể tháp gạch nung đỏ xây dựng bằng kỹ thuật mài khít mạch kết dính bằng nhựa thực vật dầu rái mà không lộ mạch vữa, đỉnh cao là Tháp Chính cao gần 23m.",
        culturalMeaning:
          "Kiệt tác kiến trúc và điêu khắc gạch đá Chămpa được bảo tồn nguyên vẹn bậc nhất tại Việt Nam.",
        festivalRole:
          "Không gian trung tâm của Lễ hội Tháp Bà Ponagar (20–23 tháng 3 âm lịch).",
        soundPreset: "cham-music",
        soundSubtitle:
          "[Âm thanh không gian]: Giai điệu âm nhạc Chăm ngân vang dưới chân quần thể Tháp Bà Ponagar.",
        sourceNote:
          "Hồ sơ Di tích Quốc gia Đặc biệt Tháp Bà Ponagar – Cục Di sản Văn hóa.",
      },
      {
        id: "kh-tin-nguong-ponagar",
        name: "Tín ngưỡng thờ Mẹ Xứ Sở (Po Inư Nagar / Thiên Y A Na)",
        category: "knowledge",
        icon: "🪷",
        pos: { x: 0.5, y: 0.56 },
        visualType: "stone-stele",
        origin: "Sự giao thoa văn hóa tốt đẹp giữa đồng bào Chăm và người Việt",
        historyAndUse:
          "Tôn vinh Mẹ Xứ Sở – vị nữ thần dạy dân trồng lúa, dệt vải, giữ gìn cuộc sống bình an no ấm.",
        culturalMeaning:
          "Biểu tượng của lòng biết ơn người mẹ, sự dung hợp văn hóa và đoàn kết giữa các cộng đồng dân tộc.",
        festivalRole:
          "Tâm điểm tinh thần của Lễ hội Tháp Bà Ponagar (Di sản văn hóa phi vật thể Quốc gia).",
        soundPreset: "imperial-bell",
        soundSubtitle:
          "[Âm thanh thuyết minh]: Tôn vinh công đức Mẹ Xứ Sở dạy dân cấy cày, dệt vải.",
        sourceNote:
          "Lưu ý đạo đức văn hóa: Giới thiệu theo tư liệu chính thống, không mô phỏng tùy tiện vật phẩm thiêng.",
      },
      {
        id: "kh-trong-ghinang",
        name: "Trống đôi Ghi-năng",
        category: "music",
        icon: "🥁",
        pos: { x: 0.3, y: 0.64 },
        visualType: "drum-ceremonial",
        origin: "Nhạc cụ gõ truyền thống của đồng bào Chăm",
        historyAndUse:
          "Gồm một cặp trống hình ống hơi phình ở giữa, đặt chéo nhau; hai nghệ nhân dùng tay và dùi gỗ đánh đối đáp tạo âm thanh giòn giã.",
        culturalMeaning:
          "Biểu trưng cho sự hài hòa âm – dương trong âm nhạc truyền thống Chăm.",
        festivalRole:
          "Hòa tấu cùng trống Paranưng và kèn Saranai dưới sân tháp.",
        soundPreset: "cham-music",
        soundSubtitle:
          "[Âm thanh nhạc cụ]: Tiếng trống đôi Ghi-năng rộn rã đối đáp cùng nhịp trống Paranưng.",
        sourceNote: "Tư liệu Trung tâm Bảo tồn Di tích tỉnh Khánh Hòa.",
      },
      {
        id: "kh-ken-saranai",
        name: "Kèn Saranai",
        category: "music",
        icon: "🎺",
        pos: { x: 0.4, y: 0.72 },
        visualType: "flute-bamboo",
        origin: "Nhạc cụ hơi chủ đạo trong dàn nhạc lễ hội Chăm",
        historyAndUse:
          "Thân kèn làm bằng gỗ quý, loa kèn bằng đồng hoặc sừng, dăm kèn bằng lá thốt nốt, thổi bằng kỹ thuật lấy hơi truyền liên tục không ngắt quãng.",
        culturalMeaning:
          "Tiếng kèn réo rắt, cao vút dẫn dắt giai điệu cho toàn bộ dàn nhạc và các điệu múa.",
        festivalRole:
          "Linh hồn âm nhạc của các tiết mục trình diễn tại lễ hội Tháp Bà.",
        soundPreset: "cham-music",
        soundSubtitle:
          "[Âm thanh tư liệu]: Tiếng kèn Saranai cao vút, luyến láy đặc trưng trong lễ hội.",
        sourceNote: "Tư liệu âm nhạc dân gian Chăm.",
      },
      {
        id: "kh-trang-phuc-cham",
        name: "Trang phục Truyền thống Chăm",
        category: "costume",
        icon: "👘",
        pos: { x: 0.72, y: 0.62 },
        visualType: "brocade-costume",
        origin: "Nghề dệt thổ cẩm truyền thống của phụ nữ Chăm",
        historyAndUse:
          "Áo dài Chăm kết hợp dây đai thổ cẩm dệt hoa văn chân chó, hoa văn quả trám vắt chéo qua vai và khăn đội đầu thanh nhã.",
        culturalMeaning:
          "Giữ gìn thẩm mỹ cổ truyền và bản sắc văn hóa độc đáo của cộng đồng Chăm.",
        festivalRole:
          "Khoác lên mình trong các dịp hành hương và múa lễ tại Tháp Bà.",
        soundPreset: "loom-weave",
        soundSubtitle:
          "[Âm thanh thuyết minh]: Hoa văn thổ cẩm tinh xảo trên trang phục lễ hội của thiếu nữ Chăm.",
        sourceNote: "Bảo tàng tỉnh Khánh Hòa.",
      },
      {
        id: "kh-gom-cham",
        name: "Nghệ thuật làm Gốm Chăm thủ công",
        category: "craft",
        icon: "🏺",
        pos: { x: 0.22, y: 0.75 },
        visualType: "wine-jar",
        origin:
          "Di sản văn hóa phi vật thể cần bảo vệ khẩn cấp của UNESCO (2022)",
        historyAndUse:
          "Nghệ nhân không dùng bàn xoay mà đi giật lùi vòng quanh bệ đất để nặn gốm bằng tay trần, sau đó nung lộ thiên bằng củi và rơm.",
        culturalMeaning:
          "Minh chứng sống động cho kỹ thuật làm gốm cổ đại hàng ngàn năm tuổi còn lưu truyền đến ngày nay.",
        festivalRole:
          "Trình diễn quy trình nặn gốm truyền thống giới thiệu tới công chúng.",
        soundPreset: "craft-bamboo",
        soundSubtitle:
          "[Âm thanh nghề gốm]: Bước chân nghệ nhân xoay quanh bệ đất tạo dáng bình gốm thủ công.",
        sourceNote: "Hồ sơ Nghệ thuật làm gốm của người Chăm – UNESCO.",
      },
      {
        id: "kh-mua-cham",
        name: "Điệu múa Đội nước & Múa Quạt Chăm",
        category: "festival",
        icon: "💃",
        pos: { x: 0.64, y: 0.74 },
        visualType: "dance-circle",
        origin: "Nghệ thuật múa dân gian và lễ hội của đồng bào Chăm",
        historyAndUse:
          "Các thiếu nữ Chăm đội lu nước hoặc bình gốm trên đầu mà vẫn xoay mình, bước đi uyển chuyển theo nhịp trống Ghi-năng.",
        culturalMeaning:
          "Ca ngợi vẻ đẹp lao động, sự khéo léo và ước vọng nguồn nước dồi dào cho mùa màng.",
        festivalRole:
          "Trình diễn dưới sân Tháp Bà Ponagar trong sự tán thưởng của du khách.",
        soundPreset: "cham-music",
        soundSubtitle:
          "[Âm thanh diễn xướng]: Nhịp múa Đội nước uyển chuyển hòa cùng tiếng trống Ghi-năng và kèn Saranai.",
        sourceNote:
          "Trình diễn trong phạm vi hoạt động văn hóa được cộng đồng cho phép.",
      },
    ],
  },
];
