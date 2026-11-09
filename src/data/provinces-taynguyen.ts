import { ProvinceSpace } from "@/types/heritage";

export const TAY_NGUYEN_PROVINCES: ProvinceSpace[] = [
  // 1. QUẢNG NGÃI – KHÔNG GIAN LỄ MỪNG LÚA MỚI CỦA NGƯỜI XƠ ĐĂNG (MẪU TRỌNG TÂM KHKT)
  {
    id: "quang-ngai",
    order: 1,
    isPilot: true,
    name: "Quảng Ngãi",
    subRegion: "Tây Nguyên – Duyên hải (Khu vực Kon Tum cũ / Xơ Đăng)",
    filterGroup: "tay-nguyen",
    spaceTitle: "Không gian Lễ mừng lúa mới của người Xơ Đăng",
    communityNote:
      "Cộng đồng người Xơ Đăng (nhóm Tơ Đrá / Mơ Nâm) – Xác minh theo tư liệu địa phương",
    mapCoords: { x: 235, y: 315 },
    themeColors: {
      skyTop: "#1a130e",
      skyBottom: "#3d2616",
      ground: "#2a331e",
      accent: "#e0b252",
    },
    architectureType: "nha-rong-xodang",
    coreValues: [
      "Tri thức canh tác lúa",
      "Tín ngưỡng & lòng biết ơn thiên nhiên",
      "Nghệ thuật cồng chiêng",
      "Nghề đan lát",
      "Tinh thần đoàn kết cộng đồng",
    ],
    summary:
      "Hóa thân thành một thành viên trong buôn làng Xơ Đăng với nhà rông, nhà sàn, ruộng lúa chín vàng, kho thóc và sân sinh hoạt cộng đồng để chuẩn bị cho Lễ mừng lúa mới.",
    questHint:
      "Tìm hiểu 4 nhóm nội dung: Mùa màng, Cộng đồng, Âm nhạc và Lao động để mở khóa toàn bộ câu chuyện Lễ mừng lúa mới.",
    objects: [
      {
        id: "qn-cong-chieng",
        name: "Cồng chiêng Xơ Đăng",
        category: "music",
        icon: "🔔",
        pos: { x: 0.34, y: 0.62 },
        visualType: "gong-set",
        origin: "Cộng đồng người Xơ Đăng (khu vực miền núi Quảng Ngãi – Kon Tum cũ)",
        historyAndUse:
          "Bộ cồng chiêng được chế tác từ hợp kim đồng, chỉnh âm công phu bởi các nghệ nhân giàu kinh nghiệm. Được diễn tấu theo đội hình vòng tròn quanh sân nhà rông.",
        culturalMeaning:
          "Tiếng chiêng là ngôn ngữ kết nối con người với thần linh (Yang), báo tin mùa lúa mới bội thu và gắn kết mọi thành viên trong buôn làng.",
        festivalRole:
          "Mở đầu và dẫn dắt nhịp điệu trong suốt phần hội của Lễ mừng lúa mới.",
        soundPreset: "gong-xodang",
        soundSubtitle:
          "[Âm thanh tư liệu mô phỏng]: Tiếng cồng chiêng Xơ Đăng ngân vang nhịp nhàng, hòa cùng tiếng trống báo hiệu ngày hội lúa mới.",
        sourceNote:
          "Tư liệu tham khảo: Hồ sơ Không gian văn hóa Cồng chiêng Tây Nguyên (UNESCO) & Bảo tàng tỉnh. Mô hình 3D minh họa phục vụ học tập.",
      },
      {
        id: "qn-hat-lua-moi",
        name: "Hạt lúa mới & Kho thóc",
        category: "knowledge",
        icon: "🌾",
        pos: { x: 0.76, y: 0.54 },
        visualType: "rice-sheaf",
        origin: "Ruộng bậc thang và nương lúa rẫy của đồng bào Xơ Đăng",
        historyAndUse:
          "Giống lúa bản địa được gieo trồng thuận theo chu kỳ mưa nắng của núi rừng, thu hoạch bằng tay và cất giữ trong các kho thóc (lẫm lúa) dựng tách biệt để phòng hỏa hoạn.",
        culturalMeaning:
          "Biểu tượng của sự sống, sự no đủ và lòng biết ơn sâu sắc đối với đất trời, thần Lúa đã che chở cho mùa màng.",
        festivalRole:
          "Trung tâm của lễ thức: những bông lúa đẹp nhất được rước về kho và nấu mẻ cơm mới đầu tiên để cả làng cùng thưởng thức.",
        soundPreset: "nature-harvest",
        soundSubtitle:
          "[Âm thanh không gian]: Tiếng gió thổi qua đồng lúa chín rì rào và tiếng giã gạo rộn rã đầu làng.",
        sourceNote:
          "Tư liệu tham khảo: Tri thức canh tác nông nghiệp truyền thống người Xơ Đăng.",
      },
      {
        id: "qn-gui-tre",
        name: "Gùi tre đan lát",
        category: "craft",
        icon: "🧺",
        pos: { x: 0.22, y: 0.72 },
        visualType: "bamboo-basket",
        origin: "Nghề thủ công đan lát truyền thống của nam giới Xơ Đăng",
        historyAndUse:
          "Đan từ tre, nứa, lồ ô già được vót nhẵn và hun khói gác bếp để chống mối mọt. Có nhiều loại: gùi thóc hạt nhỏ khít, gùi củi, gùi trang sức đi lễ hội.",
        culturalMeaning:
          "Phản ánh đôi bàn tay khéo léo, tư duy hình học qua các mắt đan hoa văn và sự gắn bó mật thiết với hệ sinh thái rừng tre nứa.",
        festivalRole:
          "Dùng để gùi những bông lúa mới từ rẫy về buôn làng trong ngày hội.",
        soundPreset: "craft-bamboo",
        soundSubtitle:
          "[Âm thanh lao động]: Tiếng chẻ nan tre và đan gùi lách cách nhịp nhàng bên hiên nhà sàn.",
        sourceNote:
          "Tư liệu tham khảo: Nghề thủ công truyền thống các dân tộc Trường Sơn – Tây Nguyên.",
      },
      {
        id: "qn-che-ruou-can",
        name: "Ché rượu cần",
        category: "festival",
        icon: "🏺",
        pos: { x: 0.56, y: 0.68 },
        visualType: "wine-jar",
        origin: "Ché gốm cổ truyền gắn với sinh hoạt cộng đồng Xơ Đăng",
        historyAndUse:
          "Rượu được ủ từ gạo nếp rẫy, sắn hoặc hạt bo bo cùng men lá rừng tự nhiên trong những chiếc ché sành quý.",
        culturalMeaning:
          "Biểu trưng cho lòng hiếu khách, sự đồng lòng và tình đoàn kết cộng đồng. Khi vít cần rượu, mọi người cùng chia sẻ niềm vui sau một mùa lao động vất vả.",
        festivalRole:
          "Đặt tại trung tâm sân hội hoặc trong nhà rông để dân làng và khách quý cùng chung vui mừng mùa vàng.",
        soundPreset: "festive-cheer",
        soundSubtitle:
          "[Âm thanh cộng đồng]: Tiếng trò chuyện ấm áp và tiếng chúc mừng mùa màng no ấm bên ché rượu cần.",
        sourceNote:
          "Ghi chú văn hóa: Giới thiệu dưới góc độ văn hóa ẩm thực và gắn kết cộng đồng.",
      },
      {
        id: "qn-nha-rong",
        name: "Nhà Rông (Nhà sinh hoạt cộng đồng)",
        category: "architecture",
        icon: "🏛️",
        pos: { x: 0.5, y: 0.36 },
        visualType: "nha-rong",
        origin: "Trung tâm kiến trúc của buôn làng Xơ Đăng",
        historyAndUse:
          "Dựng hoàn toàn bằng gỗ, tre, nứa, lá tranh kết nối bằng dây mây mà không dùng đinh sắt, với mái cao vút uy nghi như lưỡi rìu vươn lên bầu trời.",
        culturalMeaning:
          "Là trái tim của buôn làng, nơi hội họp của các già làng, nơi truyền dạy sử thi, luật tục cho thế hệ trẻ và đón tiếp khách phương xa.",
        festivalRole:
          "Không gian trung tâm diễn ra các hoạt động hội họp và diễn tấu cồng chiêng trong Lễ mừng lúa mới.",
        soundPreset: "fire-crackle",
        soundSubtitle:
          "[Âm thanh không gian]: Tiếng lửa hồng bập bùng trong lòng Nhà Rông và tiếng già làng kể chuyện cổ.",
        sourceNote:
          "Mô hình kiến trúc minh họa dựa trên khảo tả dân tộc học về nhà rông Xơ Đăng.",
      },
      {
        id: "qn-trang-phuc",
        name: "Trang phục truyền thống Xơ Đăng",
        category: "costume",
        icon: "👘",
        pos: { x: 0.68, y: 0.74 },
        visualType: "brocade-costume",
        origin: "Nghề trồng bông, kéo sợi, dệt vải của phụ nữ Xơ Đăng",
        historyAndUse:
          "Nền vải chàm đen điểm xuyết các dải hoa văn màu đỏ, trắng, vàng chạy dọc thân áo và chân váy, tượng trưng cho núi rừng, dòng suối và hạt giống.",
        culturalMeaning:
          "Mỗi tấm thổ cẩm là một tác phẩm nghệ thuật lưu giữ bản sắc tộc người và sự kiên nhẫn của người phụ nữ.",
        festivalRole:
          "Thành viên buôn làng khoác lên mình bộ trang phục đẹp nhất khi bước vào vòng xoang mừng lúa mới.",
        soundPreset: "loom-weave",
        soundSubtitle:
          "[Âm thanh nghề dệt]: Tiếng thoi đưa lách cách trên khung dệt thổ cẩm truyền thống.",
        sourceNote: "Tư liệu tham khảo: Bảo tàng Dân tộc học Việt Nam.",
      },
      {
        id: "qn-cay-neu",
        name: "Cây nêu ngày hội",
        category: "knowledge",
        icon: "🎋",
        pos: { x: 0.48, y: 0.55 },
        visualType: "cay-neu",
        origin: "Biểu tượng văn hóa tại sân sinh hoạt cộng đồng",
        historyAndUse:
          "Được dựng từ cây tre cao thẳng, trang trí tua rua tre vót mảnh, hình chim chóc, bông lúa và các họa tiết mặt trời – mặt trăng.",
        culturalMeaning:
          "Trục vũ trụ kết nối đất – trời – con người, gửi gắm ước vọng mưa thuận gió hòa, mùa màng tươi tốt.",
        festivalRole:
          "Tâm điểm của vòng múa xoang và đội cồng chiêng trên sân hội.",
        soundPreset: "gong-xodang",
        soundSubtitle:
          "[Âm thanh lễ hội]: Tiếng tua tre xào xạc trong gió hòa cùng nhịp chiêng trầm hùng.",
        sourceNote:
          "Lưu ý đạo đức văn hóa: Chỉ mô phỏng hình thức trang trí nghệ thuật dân gian đã được tư liệu hóa.",
      },
    ],
  },

  // 2. GIA LAI – KHÔNG GIAN VĂN HÓA CỒNG CHIÊNG VÀ MÚA XOANG
  {
    id: "gia-lai",
    order: 2,
    name: "Gia Lai",
    subRegion: "Tây Nguyên (Cộng đồng Ba Na / Gia Rai)",
    filterGroup: "tay-nguyen",
    spaceTitle: "Không gian Văn hóa Cồng chiêng và Múa Xoang",
    communityNote:
      "Phân biệt rõ đặc trưng văn hóa cộng đồng Ba Na và Gia Rai tại Gia Lai",
    mapCoords: { x: 222, y: 348 },
    themeColors: {
      skyTop: "#141824",
      skyBottom: "#2e2218",
      ground: "#33291f",
      accent: "#f6d586",
    },
    architectureType: "nha-rong-bana",
    coreValues: [
      "Diễn tấu cồng chiêng",
      "Nghệ thuật múa xoang",
      "Dệt thổ cẩm",
      "Điêu khắc gỗ dân gian",
      "Kiến trúc Nhà Rông",
      "Tinh thần cộng đồng",
    ],
    summary:
      "Bước vào buôn làng Tây Nguyên hùng vĩ dưới bóng nhà rông cao vút, lắng nghe dàn cồng chiêng đa âm sắc và hòa nhịp cùng vòng múa xoang cộng đồng.",
    questHint:
      "Quan sát nhịp chiêng, tìm hiểu điệu múa xoang và ghép trình tự hoạt động văn hóa cộng đồng.",
    objects: [
      {
        id: "gl-bo-cong-chieng",
        name: "Bộ Cồng Chiêng Gia Rai / Ba Na",
        category: "music",
        icon: "🔔",
        pos: { x: 0.35, y: 0.6 },
        visualType: "gong-set",
        origin: "Di sản văn hóa phi vật thể đại diện của nhân loại (UNESCO 2005)",
        historyAndUse:
          "Một dàn chiêng gồm chiêng có núm (cồng) giữ bè trầm và chiêng bằng giữ bè giai điệu, mỗi người đánh một chiếc tạo nên bản hòa tấu đa thanh độc đáo.",
        culturalMeaning:
          "Gắn bó với vòng đời con người từ lễ thổi tai khi mới sinh, lễ trưởng thành, mừng mùa cho đến lễ tiễn đưa.",
        festivalRole:
          "Trái tim âm nhạc điều khiển nhịp bước chân của vòng múa xoang.",
        soundPreset: "gong-xodang",
        soundSubtitle:
          "[Âm thanh tư liệu]: Hòa tấu cồng chiêng Tây Nguyên với bè trầm giữ nhịp và bè cao rộn rã.",
        sourceNote:
          "Nguồn: Hồ sơ Không gian văn hóa Cồng chiêng Tây Nguyên – UNESCO.",
      },
      {
        id: "gl-trong-truyen-thong",
        name: "Trống lớn truyền thống (H'gơr)",
        category: "music",
        icon: "🥁",
        pos: { x: 0.25, y: 0.66 },
        visualType: "drum-ceremonial",
        origin: "Nhạc cụ gõ giữ nhịp chủ đạo trong dàn chiêng Gia Lai",
        historyAndUse:
          "Tang trống khoét từ thân cây gỗ lớn nguyên khối, hai mặt bịt da trâu hoặc da bò, tạo âm trầm vang xa hàng cây số.",
        culturalMeaning:
          "Tiếng trống như nhịp tim của buôn làng, dẫn dắt và thống nhất tiết tấu cho cả đội chiêng hàng chục nghệ nhân.",
        festivalRole: "Khởi nhịp và giữ phách chính trong các bài chiêng mừng hội.",
        soundPreset: "drum-festival",
        soundSubtitle:
          "[Âm thanh nhạc cụ]: Tiếng trống H'gơr trầm hùng vang vọng giữa đại ngàn.",
        sourceNote: "Tư liệu Bảo tàng tỉnh Gia Lai.",
      },
      {
        id: "gl-tuong-go",
        name: "Nghệ thuật Điêu khắc Tượng gỗ dân gian",
        category: "craft",
        icon: "🪵",
        pos: { x: 0.78, y: 0.62 },
        visualType: "wood-sculpture",
        origin: "Nghệ thuật tạo hình gỗ bằng rìu và đục truyền thống",
        historyAndUse:
          "Các nghệ nhân dân gian chỉ dùng rìu và dao đẽo trực tiếp vào thân gỗ tròn để tạo nên những bức tượng giàu cảm xúc về đời sống thường ngày.",
        culturalMeaning:
          "Thể hiện nhãn quan nghệ thuật mộc mạc mà sâu sắc về con người, thiên nhiên và vũ trụ quan của cư dân bản địa.",
        festivalRole:
          "Được giới thiệu trong bối cảnh tôn trọng tuyệt đối không gian văn hóa cộng đồng.",
        soundPreset: "craft-bamboo",
        soundSubtitle:
          "[Âm thanh chế tác]: Tiếng rìu đẽo gỗ mộc mạc của nghệ nhân điêu khắc dân gian.",
        sourceNote:
          "Lưu ý đạo đức văn hóa: Trình bày tôn trọng bối cảnh văn hóa, chỉ giới thiệu giá trị điêu khắc tạo hình.",
      },
      {
        id: "gl-cay-neu",
        name: "Cây nêu lễ hội",
        category: "festival",
        icon: "🎋",
        pos: { x: 0.5, y: 0.56 },
        visualType: "cay-neu",
        origin: "Sân nhà rông cộng đồng Ba Na / Gia Rai",
        historyAndUse:
          "Chạm khắc và trang trí công phu bằng các dải hoa văn đen – đỏ – trắng cùng hình chim Kơ-túc.",
        culturalMeaning:
          "Điểm hội tụ tinh thần đoàn kết của cả buôn làng trong các dịp sinh hoạt lớn.",
        festivalRole:
          "Tâm điểm định vị không gian cho đội chiêng và vòng xoang di chuyển ngược chiều kim đồng hồ.",
        soundPreset: "gong-xodang",
        soundSubtitle:
          "[Âm thanh lễ hội]: Không khí hội làng rộn ràng quanh cây nêu.",
        sourceNote: "Tư liệu văn hóa dân gian Gia Lai.",
      },
      {
        id: "gl-nha-rong",
        name: "Nhà Rông Ba Na",
        category: "architecture",
        icon: "🏛️",
        pos: { x: 0.5, y: 0.34 },
        visualType: "nha-rong",
        origin: "Kiến trúc biểu tượng của các buôn làng Bắc Tây Nguyên",
        historyAndUse:
          "Nổi bật với phần mái tranh cao vút, độ dốc lớn, hệ vì kèo gỗ chằng buộc khéo léo bằng dây mây chịu được gió bão cao nguyên.",
        culturalMeaning:
          "Niềm tự hào về kỹ thuật kiến trúc dân gian và sức mạnh hiệp lực của cộng đồng.",
        festivalRole:
          "Nơi hội tụ của già làng, nghệ nhân và toàn thể cộng đồng trong ngày lễ.",
        soundPreset: "fire-crackle",
        soundSubtitle:
          "[Âm thanh không gian]: Gió cao nguyên thổi qua mái nhà rông cao vút.",
        sourceNote: "Mô hình 3D minh họa kiến trúc nhà rông Ba Na.",
      },
      {
        id: "gl-trang-phuc-tho-cam",
        name: "Trang phục Thổ cẩm Gia Rai / Ba Na",
        category: "costume",
        icon: "👘",
        pos: { x: 0.65, y: 0.72 },
        visualType: "brocade-costume",
        origin: "Khung dệt truyền thống của phụ nữ Tây Nguyên",
        historyAndUse:
          "Sử dụng kỹ thuật dệt cài hoa văn nổi trên nền chàm đen với sắc đỏ từ vỏ cây và vàng từ củ nghệ rừng.",
        culturalMeaning:
          "Hoa văn đối xứng phản ánh trật tự hài hòa của vũ trụ và thiên nhiên.",
        festivalRole:
          "Tạo nên sắc màu rực rỡ, uyển chuyển trong vòng múa xoang.",
        soundPreset: "loom-weave",
        soundSubtitle: "[Âm thanh nghề dệt]: Tiếng khung dệt thổ cẩm đều đặn.",
        sourceNote: "Tư liệu dệt thổ cẩm truyền thống.",
      },
      {
        id: "gl-vong-mua-xoang",
        name: "Vòng Múa Xoang cộng đồng",
        category: "festival",
        icon: "💃",
        pos: { x: 0.52, y: 0.7 },
        visualType: "dance-circle",
        origin: "Nghệ thuật trình diễn tập thể gắn liền với cồng chiêng",
        historyAndUse:
          "Người tham gia nắm tay nhau hoặc nhịp nhàng nâng bàn tay, bước chân nhún nhảy theo nhịp chiêng tạo thành vòng tròn rộng lớn.",
        culturalMeaning:
          "Xóa nhòa khoảng cách, kết nối các thế hệ từ già làng đến em nhỏ trong niềm vui chung.",
        festivalRole: "Hoạt động cộng đồng sôi nổi nhất trên sân lễ hội.",
        soundPreset: "gong-xodang",
        soundSubtitle:
          "[Âm thanh diễn xướng]: Nhịp bước chân đều đặn hòa cùng tiếng chiêng múa xoang.",
        sourceNote: "Hồ sơ Cồng chiêng & Múa xoang Tây Nguyên.",
      },
    ],
  },

  // 3. ĐẮK LẮK – KHÔNG GIAN VĂN HÓA Ê ĐÊ
  {
    id: "dak-lak",
    order: 3,
    name: "Đắk Lắk",
    subRegion: "Tây Nguyên (Cộng đồng Ê Đê)",
    filterGroup: "tay-nguyen",
    spaceTitle: "Không gian Văn hóa Buôn làng Ê Đê",
    communityNote:
      "Buôn làng người Ê Đê với nhà dài mẫu hệ, ghế Kpan, bến nước và sử thi Đam San",
    mapCoords: { x: 232, y: 382 },
    themeColors: {
      skyTop: "#1a1410",
      skyBottom: "#3a2518",
      ground: "#2c241b",
      accent: "#e0b252",
    },
    architectureType: "nha-dai-ede",
    coreValues: [
      "Kiến trúc Nhà dài",
      "Sử thi (Khan) & truyện kể",
      "Diễn tấu Cồng chiêng",
      "Nghề dệt thổ cẩm",
      "Tri thức bảo vệ bến nước",
      "Văn hóa mẫu hệ",
    ],
    summary:
      "Khám phá kiến trúc nhà dài Ê Đê độc đáo hình con thuyền, ngồi trên chiếc ghế Kpan nguyên khối lắng nghe kể Khan (sử thi) và tìm hiểu tập quán bến nước.",
    questHint:
      "Khám phá nhà dài, tìm hiểu kỹ thuật dệt và nhận diện các hoa văn truyền thống Ê Đê.",
    objects: [
      {
        id: "dl-nha-dai",
        name: "Nhà dài Ê Đê (Sang Prông)",
        category: "architecture",
        icon: "🏠",
        pos: { x: 0.48, y: 0.38 },
        visualType: "nha-dai",
        origin: "Kiến trúc truyền thống của đại gia đình mẫu hệ Ê Đê",
        historyAndUse:
          "Nhà sàn bằng gỗ, tre, nứa có hình dáng như con thuyền dài, thường được nối dài thêm mỗi khi một người con gái trong gia đình lập gia đình. Cầu thang chính chạm hình đôi bầu sữa và vầng trăng khuyết.",
        culturalMeaning:
          "Tôn vinh vai trò người phụ nữ trong chế độ mẫu hệ và sự gắn kết bền chặt của đại gia đình nhiều thế hệ.",
        festivalRole:
          "Không gian gian khách (Gah) rộng lớn là nơi diễn ra lễ cúng sức khỏe, mừng mùa và hát kể sử thi.",
        soundPreset: "fire-crackle",
        soundSubtitle:
          "[Âm thanh không gian]: Tiếng bước chân trên sàn gỗ nhà dài và tiếng hát kể sử thi Khan trầm ấm.",
        sourceNote: "Tư liệu Bảo tàng Đắk Lắk.",
      },
      {
        id: "dl-cong-chieng",
        name: "Bộ Chiêng Knah Ê Đê",
        category: "music",
        icon: "🔔",
        pos: { x: 0.36, y: 0.56 },
        visualType: "gong-set",
        origin: "Dàn nhạc cồng chiêng cổ truyền của người Ê Đê",
        historyAndUse:
          "Dàn chiêng Ê Đê thường gồm từ 6 đến 10 chiếc kèm trống H'gơr, nổi tiếng với lối đánh tiết tấu nhanh, biến ảo và đầy nội lực.",
        culturalMeaning:
          "Báu vật gia truyền thể hiện uy tín của gia tộc và tâm hồn phóng khoáng của cư dân cao nguyên Đắk Lắk.",
        festivalRole:
          "Tấu các bài chiêng đón khách, mừng lúa mới và lễ trưởng thành.",
        soundPreset: "gong-xodang",
        soundSubtitle:
          "[Âm thanh tư liệu]: Nhịp chiêng Knah Ê Đê dồn dập, rộn rã vang khắp gian Gah.",
        sourceNote: "Hồ sơ Cồng chiêng Tây Nguyên – Đắk Lắk.",
      },
      {
        id: "dl-ghe-kpan",
        name: "Ghế dài Kpan",
        category: "craft",
        icon: "🪑",
        pos: { x: 0.55, y: 0.52 },
        visualType: "kpan-bench",
        origin: "Gian khách (Gah) trong nhà dài Ê Đê",
        historyAndUse:
          "Được đẽo gọt từ một thân cây gỗ rừng nguyên khối dài từ 7 đến hơn 10 mét, hai đầu uốn cong như mũi thuyền độc mộc.",
        culturalMeaning:
          "Nơi trang trọng nhất dành cho dàn nghệ nhân đánh chiêng ngồi biểu diễn và nơi tiếp đón khách quý.",
        festivalRole:
          "Sân khấu danh dự của đội cồng chiêng trong mọi nghi lễ lớn của gia đình và buôn làng.",
        soundPreset: "craft-bamboo",
        soundSubtitle:
          "[Âm thanh thuyết minh]: Ghế Kpan nguyên khối – biểu tượng bề thế của gian khách nhà dài Ê Đê.",
        sourceNote: "Tư liệu Bảo tàng Đắk Lắk – Mô hình 3D minh họa.",
      },
      {
        id: "dl-che",
        name: "Ché cổ (Ché Tuk, Ché Tang)",
        category: "festival",
        icon: "🏺",
        pos: { x: 0.44, y: 0.65 },
        visualType: "wine-jar",
        origin: "Hiện vật quý trong mỗi nếp nhà dài Ê Đê",
        historyAndUse:
          "Ché gốm tráng men có hoa văn rồng, voi hoặc sóng nước, được buộc vào cột cái nhà dài khi làm lễ.",
        culturalMeaning:
          "Vật chứng cho những lời giao ước tốt đẹp, lòng hiếu khách và sự sung túc của gia đình.",
        festivalRole: "Mời khách quý và họ hàng cùng thưởng thức hương vị núi rừng.",
        soundPreset: "festive-cheer",
        soundSubtitle:
          "[Âm thanh cộng đồng]: Không khí sum vầy ấm cúng bên hàng ché cổ.",
        sourceNote: "Tư liệu văn hóa vật thể người Ê Đê.",
      },
      {
        id: "dl-khung-det",
        name: "Khung dệt Thổ cẩm (Ktung Mniê)",
        category: "craft",
        icon: "🧵",
        pos: { x: 0.68, y: 0.62 },
        visualType: "loom-frame",
        origin: "Nghề dệt truyền thống của phụ nữ Ê Đê",
        historyAndUse:
          "Khung dệt cầm tay căng bằng lưng người dệt, tạo nên các dải hoa văn Kơ-tê tinh xảo hình chim đại bàng, rùa, thằn lằn, hoa pơ-lang.",
        culturalMeaning: "Giữ gìn ký ức văn hóa qua từng sợi chỉ đỏ, đen, vàng.",
        festivalRole: "Dệt nên những tấm váy, áo mới cho mùa lễ hội.",
        soundPreset: "loom-weave",
        soundSubtitle:
          "[Âm thanh nghề dệt]: Tiếng thanh gỗ đập sợi đều đặn trên khung dệt thổ cẩm Ê Đê.",
        sourceNote: "Tư liệu nghề dệt thổ cẩm Ê Đê.",
      },
      {
        id: "dl-thuyen-doc-moc",
        name: "Thuyền độc mộc",
        category: "craft",
        icon: "🛶",
        pos: { x: 0.22, y: 0.76 },
        visualType: "dugout-canoe",
        origin: "Phương tiện giao thông truyền thống trên sông Sêrêpốk và hồ Lắk",
        historyAndUse:
          "Chế tác từ một thân cây gỗ sao hoặc gỗ dầu lớn nguyên khối, chịu nước tốt, lướt êm trên mặt hồ và ghềnh thác.",
        culturalMeaning:
          "Minh chứng cho kỹ năng chinh phục sông nước và sự am hiểu địa hình của cư dân Tây Nguyên.",
        festivalRole: "Tham gia hội đua thuyền độc mộc sôi nổi vào dịp xuân về.",
        soundPreset: "water-stream",
        soundSubtitle:
          "[Âm thanh sông nước]: Tiếng mái chèo khua nước nhịp nhàng trên mặt hồ phẳng lặng.",
        sourceNote: "Tư liệu văn hóa vùng hồ Lắk – Đắk Lắk.",
      },
      {
        id: "dl-ben-nuoc",
        name: "Bến nước buôn làng (Pin Ea)",
        category: "knowledge",
        icon: "💧",
        pos: { x: 0.8, y: 0.74 },
        visualType: "water-wharf",
        origin: "Mạch nguồn sinh thái đầu buôn làng Ê Đê",
        historyAndUse:
          "Nước từ mạch ngầm rừng đầu nguồn được dẫn qua các ống nứa chảy liên tục ngày đêm để dân làng lấy nước bằng bầu khô.",
        culturalMeaning:
          "Nuôi dưỡng ý thức bảo vệ rừng đầu nguồn và nguồn nước sạch thiêng liêng của cả cộng đồng.",
        festivalRole:
          "Hằng năm buôn làng đều tổ chức Lễ cúng Bến nước để tạ ơn thiên nhiên và dọn vệ sinh nguồn nước.",
        soundPreset: "water-stream",
        soundSubtitle:
          "[Âm thanh thiên nhiên]: Tiếng nước suối trong vắt chảy qua máng nứa tại bến nước đầu buôn.",
        sourceNote: "Tư liệu Lễ cúng Bến nước của người Ê Đê.",
      },
    ],
  },

  // 4. LÂM ĐỒNG – KHÔNG GIAN VĂN HÓA K’HO, MẠ VÀ CHURU
  {
    id: "lam-dong",
    order: 4,
    name: "Lâm Đồng",
    subRegion: "Nam Tây Nguyên (Cộng đồng K’Ho, Mạ, Churu)",
    filterGroup: "tay-nguyen",
    spaceTitle: "Không gian Văn hóa K’Ho, Mạ và Churu",
    communityNote:
      "Không gian cao nguyên Langbiang – Di Linh với nghề dệt, đan lát và nhạc cụ tre nứa",
    mapCoords: { x: 226, y: 422 },
    themeColors: {
      skyTop: "#121f1d",
      skyBottom: "#23362f",
      ground: "#1f2e24",
      accent: "#4cb59c",
    },
    architectureType: "nha-san-kho",
    coreValues: [
      "Cồng chiêng Nam Tây Nguyên",
      "Dệt thổ cẩm K'Ho – Mạ",
      "Nghề đan lát",
      "Tri thức nông nghiệp",
      "Nhạc cụ tre nứa & bầu khô",
    ],
    summary:
      "Giữa sương mờ cao nguyên Lâm Viên, khám phá ngôi nhà truyền thống của người K’Ho, lắng nghe tiếng kèn bầu Kơmbu và ghép các mảnh hoa văn thổ cẩm.",
    questHint:
      "Thu thập các mảnh hoa văn, ghép thành mẫu thổ cẩm hoàn chỉnh và tìm hiểu câu chuyện nghề dệt.",
    objects: [
      {
        id: "ld-cong-chieng",
        name: "Bộ Chiêng 6 chiếc (Chiêng K'Ho)",
        category: "music",
        icon: "🔔",
        pos: { x: 0.36, y: 0.6 },
        visualType: "gong-set",
        origin: "Cộng đồng người K'Ho và người Mạ tại Lâm Đồng",
        historyAndUse:
          "Bộ chiêng 6 chiếc không có núm (chiêng bằng), khi diễn tấu kết hợp với trống tạo nên âm hưởng sâu lắng, uyển chuyển như tiếng gió rừng thông.",
        culturalMeaning: "Lưu giữ tâm hồn và nhịp điệu núi rừng Nam Tây Nguyên.",
        festivalRole:
          "Diễn tấu trong lễ mừng lúa mới (Nhô Lir Bông) và các dịp hội buôn.",
        soundPreset: "gong-xodang",
        soundSubtitle:
          "[Âm thanh tư liệu]: Tiếng chiêng bằng 6 chiếc của người K'Ho ngân vang giữa rừng thông.",
        sourceNote: "Tư liệu Bảo tàng Lâm Đồng.",
      },
      {
        id: "ld-khung-det",
        name: "Khung dệt Thổ cẩm K'Ho & Mạ",
        category: "craft",
        icon: "🧵",
        pos: { x: 0.66, y: 0.58 },
        visualType: "loom-frame",
        origin: "Làng nghề dệt thổ cẩm truyền thống Lâm Đồng",
        historyAndUse:
          "Nổi tiếng với các họa tiết hình quả trám, mắt chim, sóng nước trên nền vải trắng hoặc chàm đen.",
        culturalMeaning:
          "Ghi chép lại cảnh sắc thiên nhiên cao nguyên qua bàn tay người phụ nữ.",
        festivalRole: "Tạo nên trang phục lễ hội rực rỡ của buôn làng.",
        soundPreset: "loom-weave",
        soundSubtitle:
          "[Âm thanh nghề dệt]: Tiếng dệt thổ cẩm nhịp nhàng bên hiên nhà gỗ.",
        sourceNote: "Tư liệu nghề dệt truyền thống Lâm Đồng.",
      },
      {
        id: "ld-gui",
        name: "Gùi hoa văn đan lát",
        category: "craft",
        icon: "🧺",
        pos: { x: 0.25, y: 0.72 },
        visualType: "bamboo-basket",
        origin: "Nghề đan lát tre lồ ô của người K'Ho, Churu",
        historyAndUse:
          "Chiếc gùi có nắp đậy hoặc gùi hở miệng, phần đế đan chắc chắn bằng mây rừng, thân gùi tạo hoa văn đen – đỏ từ nan nhuộm tự nhiên.",
        culturalMeaning:
          "Vật bất ly thân của người dân cao nguyên trong lao động và lễ hội.",
        festivalRole: "Đựng lúa mới và lễ vật nông sản trong ngày hội mùa.",
        soundPreset: "craft-bamboo",
        soundSubtitle:
          "[Âm thanh thủ công]: Tiếng vót nan mây và đan gùi khéo léo.",
        sourceNote: "Tư liệu văn hóa dân gian Lâm Đồng.",
      },
      {
        id: "ld-nong-cu",
        name: "Bộ Nông cụ truyền thống",
        category: "knowledge",
        icon: "🌾",
        pos: { x: 0.78, y: 0.7 },
        visualType: "rice-sheaf",
        origin: "Tri thức canh tác lúa nước của người Churu & lúa rẫy K'Ho",
        historyAndUse:
          "Gồm gậy chọc lỗ tra hạt, nhíp hái lúa từng bông và hệ thống dẫn nước tưới ruộng bậc thang cổ truyền.",
        culturalMeaning:
          "Thể hiện phương thức canh tác bền vững, tôn trọng độ phì nhiêu của đất mẹ.",
        festivalRole:
          "Được làm lễ rửa nông cụ và cất giữ trang trọng khi kết thúc vụ mùa.",
        soundPreset: "nature-harvest",
        soundSubtitle:
          "[Âm thanh mùa vụ]: Tiếng thu hoạch mùa màng trên cánh đồng cao nguyên.",
        sourceNote: "Tư liệu tri thức nông nghiệp bản địa.",
      },
      {
        id: "ld-nhac-cu-dan-gian",
        name: "Kèn bầu (Kơmbu) & Sáo T'rưng/K'lông pút",
        category: "music",
        icon: "🪈",
        pos: { x: 0.48, y: 0.72 },
        visualType: "flute-bamboo",
        origin: "Nhạc cụ hơi và gõ từ tre nứa, quả bầu khô",
        historyAndUse:
          "Chế tác từ những ống nứa rừng già và quả bầu khô gắn sáp ong rừng, tạo ra âm thanh mộc mạc, trữ tình.",
        culturalMeaning:
          "Giai điệu tâm tình của thanh niên nam nữ và tiếng lòng hòa quyện cùng thiên nhiên.",
        festivalRole: "Hòa tấu trong đêm hội bên ánh lửa hồng.",
        soundPreset: "pentatonic-flute",
        soundSubtitle:
          "[Âm thanh nhạc cụ]: Tiếng kèn bầu và sáo trúc ngân nga giai điệu núi rừng.",
        sourceNote: "Tư liệu âm nhạc dân gian các dân tộc Lâm Đồng.",
      },
      {
        id: "ld-nha-truyen-thong",
        name: "Nhà truyền thống K'Ho",
        category: "architecture",
        icon: "🏠",
        pos: { x: 0.5, y: 0.36 },
        visualType: "nha-dai",
        origin: "Kiến trúc nhà sàn cổ truyền vùng cao nguyên",
        historyAndUse:
          "Dựng bằng gỗ thông, gỗ dẻ và tre nứa, mái lợp cỏ tranh dày giữ ấm giữa khí hậu lạnh của cao nguyên Lâm Viên.",
        culturalMeaning:
          "Không gian giữ lửa ấm và truyền dạy văn hóa gia đình qua nhiều thế hệ.",
        festivalRole: "Nơi sum họp gia đình và đón tiếp bà con trong buôn.",
        soundPreset: "fire-crackle",
        soundSubtitle:
          "[Âm thanh không gian]: Bếp lửa ấm áp reo vui giữa sương chiều cao nguyên.",
        sourceNote: "Mô hình kiến trúc minh họa.",
      },
    ],
  },
];
