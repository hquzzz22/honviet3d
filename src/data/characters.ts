import { CharacterProfile, HeritageValueGroup } from "@/types/heritage";

export const CHARACTERS: CharacterProfile[] = [
  {
    id: "char-taynguyen",
    name: "Y Đam San (Người bạn Cao Nguyên)",
    role: "Người khám phá buôn làng Tây Nguyên & miền núi",
    region: "Quảng Ngãi • Gia Lai • Đắk Lắk • Lâm Đồng",
    primaryColor: "#c93b2b",
    accentColor: "#e0b252",
    skinColor: "#d2996c",
    bio: "Khoác trang phục thổ cẩm dệt tay truyền thống với hoa văn hình học đặc trưng. Đồng hành cùng bạn trong lễ mừng lúa mới Xơ Đăng, hành hương Lễ hội Chùa Ông Núi (Gia Lai) và nhà dài Ê Đê.",
    ethicsNote:
      "Trang phục minh họa dựa trên tư liệu thổ cẩm truyền thống, không sử dụng tùy tiện các phù hiệu chỉ dành riêng cho già làng hoặc nghi thức thiêng.",
  },
  {
    id: "char-xunghe",
    name: "Minh Tâm (Sứ giả Làng Quê & Xứ Nghệ)",
    role: "Người tìm hiểu văn hóa dân gian & lịch sử",
    region: "Thanh Hóa • Nghệ An • Hà Tĩnh",
    primaryColor: "#6d4c3d",
    accentColor: "#e0b252",
    skinColor: "#ecc096",
    bio: "Trang phục áo nâu, khăn đóng mộc mạc gắn liền với không gian lao động bên dòng sông Lam, sân đình hát Ví, Giặm và hành trình tìm về cội nguồn Lam Kinh.",
    ethicsNote:
      "Tái hiện trang phục sinh hoạt và diễn xướng dân gian Bắc Trung Bộ theo tư liệu bảo tàng địa phương.",
  },
  {
    id: "char-kinhky",
    name: "Bảo Trân (Học giả Cố Đô)",
    role: "Người nghiên cứu di sản Cung đình & Kiến trúc cổ",
    region: "Thành phố Huế • Khánh Hòa",
    primaryColor: "#3b5998",
    accentColor: "#f6d586",
    skinColor: "#f1c7a0",
    bio: "Trang phục Áo ngũ thân truyền thống thanh lịch, tôn trọng chuẩn mực thẩm mỹ cố đô khi tham quan Đại Nội Huế, thưởng thức Nhã nhạc và khám phá kiến trúc Tháp Bà Ponagar.",
    ethicsNote:
      "Phân biệt rõ trang phục ngũ thân thường lễ với triều phục/mão phục nghi lễ triều Nguyễn.",
  },
  {
    id: "char-mienbien",
    name: "Hải Đăng (Người con Duyên Hải)",
    role: "Người đồng hành cùng văn hóa biển & Bài Chòi",
    region: "Quảng Trị • Thành phố Đà Nẵng • Khánh Hòa",
    primaryColor: "#2d8a74",
    accentColor: "#e0b252",
    skinColor: "#dfa87c",
    bio: "Trang phục năng động lấy cảm hứng từ sắc xanh biển cả và khăn rằn cư dân ven biển Trung Bộ, sẵn sàng tham gia hội Bài Chòi Đà Nẵng và lễ hội Cầu ngư Quảng Trị.",
    ethicsNote:
      "Tôn trọng tập quán tín ngưỡng cư dân vạn chài và nghệ nhân dân gian Trung Bộ.",
  },
];

export const SIX_VALUE_GROUPS: HeritageValueGroup[] = [
  {
    id: "music",
    name: "Di sản Âm nhạc",
    icon: "🎵",
    shortDesc: "Cồng chiêng, Ví – Giặm, Nhã nhạc, Bài Chòi, nhạc cụ truyền thống.",
    fullDesc:
      "Lưu trữ bản ghi âm mô phỏng đúng âm sắc, thang âm ngũ cung, cấu tạo nhạc cụ (cồng chiêng, đàn tranh, đàn tỳ bà, trống Ghi-năng, kèn Saranai, trống hội) và bối cảnh diễn xướng.",
  },
  {
    id: "festival",
    name: "Di sản Lễ hội",
    icon: "🏮",
    shortDesc: "Nghi lễ, trò chơi, hoạt động cộng đồng và không gian tổ chức.",
    fullDesc:
      "Tái hiện trình tự hoạt động văn hóa, lễ mừng lúa mới, lễ hội Lam Kinh, lễ hội Cầu ngư, hội Bài Chòi và lễ hội Tháp Bà Ponagar trong phạm vi cộng đồng cho phép.",
  },
  {
    id: "costume",
    name: "Di sản Trang phục",
    icon: "👘",
    shortDesc: "Thổ cẩm, trang phục Chăm, trang phục cung đình và dân gian.",
    fullDesc:
      "Số hóa chất liệu sợi bông, tơ tằm, kỹ thuật nhuộm chàm, dệt hoa văn hình học, trang phục Xơ Đăng, Ba Na, Ê Đê, K'Ho, Chăm và áo mão cung đình Huế.",
  },
  {
    id: "architecture",
    name: "Di sản Kiến trúc",
    icon: "🏛️",
    shortDesc: "Nhà rông, nhà dài, tháp Chăm, đình làng, công trình cung đình.",
    fullDesc:
      "Mô hình hóa cấu trúc nhà rông Tây Nguyên, nhà dài mẫu hệ Ê Đê, kỹ thuật xây gạch nung không mạch vữa của Tháp Chăm, Ngọ Môn Huế và chính điện Lam Kinh.",
  },
  {
    id: "craft",
    name: "Di sản Nghề thủ công",
    icon: "🧺",
    shortDesc: "Dệt, đan lát, làm gốm, chế tác nhạc cụ và nghề truyền thống.",
    fullDesc:
      "Giới thiệu quy trình đan gùi tre, dệt thổ cẩm trên khung dệt truyền thống, làm gốm Bàu Trúc không dùng bàn xoay, đan lưới và đóng thuyền độc mộc.",
  },
  {
    id: "knowledge",
    name: "Tri thức & Tín ngưỡng",
    icon: "🌾",
    shortDesc: "Canh tác lúa, tín ngưỡng dân gian, tri thức đi biển, tập quán cộng đồng.",
    fullDesc:
      "Truyền tải lòng biết ơn hạt lúa mới, ý thức bảo vệ bến nước rừng đầu nguồn, tri thức xem sao đi biển, tín ngưỡng thờ Cá Ông và đạo lý uống nước nhớ nguồn.",
  },
];
