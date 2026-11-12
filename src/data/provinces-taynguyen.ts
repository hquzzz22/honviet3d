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

  // 2. GIA LAI – LỄ HỘI CHÙA ÔNG NÚI (CHÙA LINH PHONG)
  {
    id: "gia-lai",
    order: 2,
    name: "Gia Lai",
    subRegion: "Gia Lai (Quần thể tâm linh Chùa Linh Phong – Núi Bà)",
    filterGroup: "tay-nguyen",
    spaceTitle: "Lễ hội Chùa Ông Núi",
    communityNote:
      "Tôn trọng không gian tôn nghiêm nơi cửa Phật, giữ gìn nếp văn hóa hành hương thanh tịnh và tri ân các bậc tiền nhân khai sơn chùa Linh Phong",
    mapCoords: { x: 222, y: 348 },
    themeColors: {
      skyTop: "#141824",
      skyBottom: "#2e2218",
      ground: "#33291f",
      accent: "#f6d586",
    },
    architectureType: "chua-linh-phong",
    coreValues: [
      "Tín ngưỡng Phật giáo cộng đồng",
      "Nghi lễ dâng hương & tưởng niệm Tổ sư",
      "Kiến trúc Phật giáo truyền thống",
      "Huyền tích Ông Núi (Thiền sư Lê Ban)",
      "Phong tục hành hương đầu xuân",
      "Tượng Phật Thích Ca & Khu mộ tháp",
    ],
    summary:
      "Hành hương về không gian văn hóa tâm linh Lễ hội Chùa Ông Núi (Chùa Linh Phong) trên sườn núi Bà, tìm hiểu huyền tích Thiền sư Lê Ban, nghi lễ dâng hương Hang Tổ, kiến trúc cổ tự và tượng Phật Thích Ca ngồi cao 69 m.",
    questHint:
      "Khám phá trọn vẹn 7 điểm văn hóa – di sản của Lễ hội Chùa Ông Núi, huyền tích Thiền sư Lê Ban và phong tục hành hương ngày 24 – 25 tháng Giêng âm lịch.",
    objects: [
      {
        id: "gl-tin-nguong-phat-giao",
        name: "Tín ngưỡng Phật giáo trong đời sống cộng đồng",
        category: "knowledge",
        icon: "🪷",
        pos: { x: 0.32, y: 0.58 },
        visualType: "historical-relic",
        origin:
          "Đời sống tâm linh cư dân địa phương gắn với chùa Linh Phong (Chùa Ông Núi)",
        historyAndUse:
          "Trải qua hơn ba thế kỷ hình thành và phát triển trên sườn núi Bà, không gian thờ Phật tại chùa Linh Phong trở thành điểm tựa tinh thần, nuôi dưỡng nếp sống nhân ái, hiếu nghĩa trong cộng đồng.",
        culturalMeaning:
          "Phản ánh đời sống tâm linh của người dân thông qua việc thờ Phật, hướng thiện, tìm kiếm sự bình an và gửi gắm những ước nguyện tốt đẹp trong cuộc sống.",
        festivalRole:
          "Tâm điểm quy tụ lòng thành kính của người dân và du khách thập phương khi về lễ Phật, cầu quốc thái dân an.",
        soundPreset: "imperial-bell",
        soundSubtitle:
          "[Âm thanh không gian]: Tiếng chuông chùa Linh Phong ngân vang thanh tịnh giữa sườn núi Bà.",
        sourceNote:
          "Tư liệu Di tích Lịch sử – Văn hóa Chùa Linh Phong (Chùa Ông Núi).",
      },
      {
        id: "gl-nghi-le-dang-huong",
        name: "Nghi lễ dâng hương và tưởng niệm Tổ sư",
        category: "festival",
        icon: "🕯️",
        pos: { x: 0.44, y: 0.62 },
        visualType: "historical-relic",
        origin:
          "Nghi thức truyền thống tại Chánh điện chùa Linh Phong và di tích Hang Tổ",
        historyAndUse:
          "Hằng năm vào dịp húy kỵ Tổ sư Viên Minh (Thiền sư Lê Ban), chư tăng, Phật tử và nhân dân trang nghiêm cử hành lễ dâng hương, dâng lễ vật tại chùa và khu vực Hang Tổ trên núi.",
        culturalMeaning:
          "Hoạt động dâng hương tại chùa và Hang Tổ thể hiện lòng thành kính, sự biết ơn đối với các bậc tiền nhân, đặc biệt là những vị thiền sư có công khai sơn và phát triển chốn thiền môn.",
        festivalRole:
          "Nghi thức cốt lõi mở đầu và xuyên suốt Lễ hội Chùa Ông Núi, giáo dục đạo lý 'Uống nước nhớ nguồn'.",
        soundPreset: "imperial-bell",
        soundSubtitle:
          "[Âm thanh nghi lễ]: Tiếng chuông thỉnh trang nghiêm trong nghi thức dâng hương tưởng niệm Tổ sư.",
        sourceNote:
          "Tư liệu Lễ hội truyền thống Chùa Ông Núi – Chùa Linh Phong.",
      },
      {
        id: "gl-kien-truc-phat-giao",
        name: "Kiến trúc Phật giáo truyền thống",
        category: "architecture",
        icon: "🏯",
        pos: { x: 0.5, y: 0.38 },
        visualType: "imperial-palace",
        origin:
          "Quần thể kiến trúc cổ tự Linh Phong khởi dựng từ thời chúa Nguyễn (thế kỷ XVIII)",
        historyAndUse:
          "Khởi đầu từ thảo am nhỏ năm 1702, đến năm 1733 được sắc tứ danh hiệu 'Linh Phong Thiền Tự' với bố cục lưng tựa đỉnh núi Bà vững chãi, mặt hướng ra biển Đông thoáng đãng.",
        culturalMeaning:
          "Không gian chùa Linh Phong mang dấu ấn kiến trúc Phật giáo với chánh điện, mái ngói, hoa văn trang trí và các công trình thờ tự, thể hiện sự giao hòa giữa nghệ thuật kiến trúc và đời sống tín ngưỡng.",
        festivalRole:
          "Không gian hành lễ tôn nghiêm kết nối hài hòa cảnh quan núi non hùng vĩ với nghệ thuật kiến trúc truyền thống.",
        soundPreset: "imperial-bell",
        soundSubtitle:
          "[Âm thanh không gian]: Tiếng chuông ngân hòa cùng gió núi qua mái ngói cổ tự Linh Phong.",
        sourceNote:
          "Hồ sơ Di tích Lịch sử – Văn hóa Quốc gia Chùa Linh Phong.",
      },
      {
        id: "gl-huyen-tich-ong-nui",
        name: "Huyền tích Ông Núi – Di sản ký ức dân gian",
        category: "knowledge",
        icon: "📜",
        pos: { x: 0.68, y: 0.56 },
        visualType: "scroll-book",
        origin:
          "Kho tàng truyện kể dân gian về Thiền sư Lê Ban (Tổ sư Viên Minh – Mộc Y Sơn Ông)",
        historyAndUse:
          "Tương truyền Thiền sư ẩn tu trong hang đá trên núi Bà, lấy vỏ cây làm y phục, ngày đêm tu tập, giúp đỡ dân lành và hái thảo dược trên núi cứu chữa người bệnh.",
        culturalMeaning:
          "Những câu chuyện về thiền sư Lê Ban, người sống tu hành nơi núi Bà, mặc áo bằng vỏ cây và hái thuốc chữa bệnh cứu người, được lưu truyền qua nhiều thế hệ, góp phần tạo nên bản sắc riêng của lễ hội.",
        festivalRole:
          "Mạch nguồn ký ức dân gian làm nên tên gọi thân thương 'Chùa Ông Núi' và sức sống bền bỉ của lễ hội.",
        soundPreset: "pentatonic-flute",
        soundSubtitle:
          "[Âm thanh tư liệu]: Giai điệu trầm lắng gợi nhớ huyền tích Thiền sư Lê Ban nơi núi Bà.",
        sourceNote:
          "Tư liệu lịch sử Phật giáo & văn hóa dân gian về Thiền sư Lê Ban.",
      },
      {
        id: "gl-hanh-huong-dau-xuan",
        name: "Phong tục hành hương đầu xuân",
        category: "festival",
        icon: "🌸",
        pos: { x: 0.25, y: 0.68 },
        visualType: "palanquin",
        origin:
          "Sinh hoạt văn hóa lễ hội mùa xuân ngày 24 – 25 tháng Giêng âm lịch hằng năm",
        historyAndUse:
          "Hàng vạn người dân và du khách vượt qua những bậc đá rợp bóng cây rừng từ chân núi Bà lên chùa Linh Phong và Hang Tổ để vãn cảnh xuân, lễ Phật và tưởng nhớ công đức Ông Núi.",
        culturalMeaning:
          "Vào ngày 24 – 25 tháng Giêng âm lịch, người dân và du khách từ nhiều nơi về chùa lễ Phật, dâng hương, cầu bình an. Đây là nét sinh hoạt văn hóa tâm linh thể hiện truyền thống hướng về cội nguồn.",
        festivalRole:
          "Ngày hội lớn nhất trong năm tại quần thể Linh Phong, gắn kết cộng đồng trong không khí du xuân thanh tịnh.",
        soundPreset: "drum-festival",
        soundSubtitle:
          "[Âm thanh lễ hội]: Nhịp trống khai hội đầu xuân trên cung đường hành hương lên núi Bà.",
        sourceNote:
          "Tư liệu Lễ hội Chùa Ông Núi (24 – 25 tháng Giêng âm lịch).",
      },
      {
        id: "gl-tuong-phat-thich-ca",
        name: "Tượng Phật Thích Ca – Biểu tượng tâm linh",
        category: "architecture",
        icon: "🙏",
        pos: { x: 0.62, y: 0.34 },
        visualType: "stone-stele",
        origin:
          "Công trình điêu khắc Phật giáo quy mô lớn trên sườn núi Bà (khánh thành năm 2017)",
        historyAndUse:
          "Tượng Đức Phật Thích Ca Mâu Ni ngự trên tòa sen uy nghi giữa lưng chừng núi Bà, lưng tựa non cao, mắt hướng biển rộng; bên dưới chân tượng là trung tâm thuyết pháp và hành lang La Hán.",
        culturalMeaning:
          "Tượng Phật Thích Ca ngồi có chiều cao khoảng 69 m, được khánh thành năm 2017. Công trình tọa lạc trên sườn núi Bà, trở thành điểm nhấn nổi bật của quần thể du lịch tâm linh Linh Phong.",
        festivalRole:
          "Biểu tượng kiến trúc – tâm linh tiêu biểu đón bước chân du khách thập phương chiêm bái trong mùa lễ hội.",
        soundPreset: "imperial-bell",
        soundSubtitle:
          "[Âm thanh chiêm bái]: Tiếng chuông ngân trầm mặc dưới đài sen Tượng Phật Thích Ca trên sườn núi Bà.",
        sourceNote:
          "Tư liệu Quần thể văn hóa – tâm linh Phật pháp Linh Phong.",
      },
      {
        id: "gl-khu-mo-thap",
        name: "Khu mộ tháp – Nơi tưởng niệm tiền nhân",
        category: "architecture",
        icon: "⛩️",
        pos: { x: 0.76, y: 0.66 },
        visualType: "stone-stele",
        origin:
          "Vườn tháp cổ trong khuôn viên chùa Linh Phong và lối đá dẫn về Hang Tổ",
        historyAndUse:
          "Các bảo tháp cổ kính trầm mặc nằm ẩn mình dưới tán rừng núi Bà, nơi an trí và tưởng niệm chư vị Tổ sư, các bậc cao tăng kế đăng gìn giữ chùa qua nhiều thế kỷ.",
        culturalMeaning:
          "Khu vực mộ tháp nằm trong không gian chùa và trên lối dẫn về Hang Tổ. Đây là nơi gắn với truyền thống tưởng niệm các bậc tu hành, thể hiện lòng tri ân đối với những người có công xây dựng và phát triển chốn thiền môn.",
        festivalRole:
          "Điểm dừng chân lắng đọng lòng thành kính và tri ân tiền nhân của khách hành hương trên lối về Hang Tổ.",
        soundPreset: "water-stream",
        soundSubtitle:
          "[Âm thanh thiên nhiên]: Tiếng suối khe và gió rừng tĩnh lặng bên lối đá cổ dẫn qua khu mộ tháp về Hang Tổ.",
        sourceNote:
          "Tư liệu Di tích Chùa Linh Phong & Hang Tổ – Núi Bà.",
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
