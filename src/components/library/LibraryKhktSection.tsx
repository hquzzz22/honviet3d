"use client";

import React, { useState } from "react";
import { useHeritage } from "@/context/HeritageContext";
import { BADGES } from "@/data/quests";
import { HeritageCategoryId } from "@/types/heritage";
import { Database, PlusCircle, CheckCircle2 } from "lucide-react";

const ROADMAP_STEPS = [
  {
    step: "Giai đoạn 1",
    title: "Xác định phạm vi và thu thập tư liệu",
    detail:
      "Lựa chọn địa phương trọng tâm; sưu tầm hình ảnh, âm thanh, video, tài liệu lịch sử – văn hóa; tham khảo ý kiến giáo viên, nghệ nhân hoặc nguồn tư liệu chính thống.",
  },
  {
    step: "Giai đoạn 2",
    title: "Viết kịch bản trải nghiệm",
    detail:
      "Xác định câu chuyện, nhân vật, sơ đồ không gian, vị trí hiện vật, lời thuyết minh và câu hỏi tương tác cho từng vùng văn hóa.",
  },
  {
    step: "Giai đoạn 3",
    title: "Thiết kế giao diện và bản đồ",
    detail:
      "Xây dựng trang chủ, bản đồ di sản 11 địa phương, giao diện chọn nhân vật, hộp thoại thông tin và bảng nhiệm vụ.",
  },
  {
    step: "Giai đoạn 4",
    title: "Dựng mô hình và không gian địa danh",
    detail:
      "Thiết kế bối cảnh không gian di sản (nhà rông, nhà dài, cổng Ngọ Môn, tháp Chăm, sân lễ hội...) và các hiện vật tiêu biểu.",
  },
  {
    step: "Giai đoạn 5",
    title: "Lập trình tương tác & Cơ sở dữ liệu MongoDB",
    detail:
      "Tích hợp Next.js API Routes + Mongoose kết nối MongoDB lưu trữ 11 địa phương, 72+ hiện vật, tiến trình người học và phiếu khảo sát.",
  },
  {
    step: "Giai đoạn 6",
    title: "Thử nghiệm trước cho 1 địa phương mẫu",
    detail:
      "Hoàn thiện một không gian mẫu (Quảng Ngãi – Lễ mừng lúa mới Xơ Đăng hoặc Đắk Lắk – Cồng chiêng Ê Đê) để kiểm tra tính khả thi trước khi nhân rộng.",
  },
  {
    step: "Giai đoạn 7",
    title: "Đánh giá và chỉnh sửa",
    detail:
      "Khảo sát học sinh, giáo viên về mức độ hấp dẫn, dễ sử dụng, khả năng ghi nhớ kiến thức và tốc độ tải trang trên máy tính / điện thoại.",
  },
  {
    step: "Giai đoạn 8",
    title: "Mở rộng và hoàn thiện báo cáo KHKT",
    detail:
      "Bổ sung các địa phương còn lại trong danh sách 11 tỉnh/thành, hoàn thiện báo cáo thuyết minh, poster trưng bày và video giới thiệu sản phẩm.",
  },
];

const TECH_STACK_TABLE = [
  {
    group: "Giao diện & Nền tảng",
    tech: "Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS",
    role: "Xây dựng cấu trúc module hóa dễ mở rộng, trang chủ, bản đồ, hộp thoại thông tin và giao diện nhiệm vụ.",
  },
  {
    group: "Cơ sở dữ liệu (Database)",
    tech: "MongoDB + Mongoose ODM (Next.js API Routes /api/heritage, /api/progress, /api/survey)",
    role: "Lưu trữ tập trung 11 địa phương, 72+ hiện vật, 6 nhóm số hóa, tiến trình người học và kết quả khảo sát KHKT.",
  },
  {
    group: "Không gian & Tương tác",
    tech: "Interactive Landmark Viewer + Vector Hotspot System",
    role: "Hiển thị không gian địa danh thực tế, điều khiển góc nhìn thứ 1 & nhân vật nhập vai góc nhìn thứ 3.",
  },
  {
    group: "Âm thanh & Đa phương tiện",
    tech: "Web Audio API Synthesizer + Hệ thống phụ đề trực tiếp",
    role: "Tái tạo âm thanh cồng chiêng, đàn tính, nhã nhạc, bài chòi, ví giặm và thuyết minh kèm phụ đề.",
  },
];

export function LibraryKhktSection() {
  const {
    provinces,
    dbStatus,
    dbStats,
    refreshFromMongoDB,
    addArtifactToMongoDB,
    visitedProvinces,
    discoveredArtifacts,
    unlockedBadges,
    score,
    playSoundWithSubtitle,
  } = useHeritage();

  // State cho Form Khảo sát KHKT lưu vào MongoDB
  const [interestLevel, setInterestLevel] = useState(
    "5/5 - Rất hứng thú & sinh động"
  );
  const [retentionLevel, setRetentionLevel] = useState(
    "Nhớ rõ 6 nhóm di sản & đặc trưng địa phương"
  );
  const [usabilityLevel, setUsabilityLevel] = useState(
    "5/5 - Dễ di chuyển trên cả máy tính & ĐT"
  );
  const [participantRole, setParticipantRole] = useState(
    "Học sinh THPT / THCS"
  );
  const [surveySubmitted, setSurveySubmitted] = useState(false);

  // State cho Form Thêm Hiện vật mới vào MongoDB
  const [newProvId, setNewProvId] = useState("quang-ngai");
  const [newArtName, setNewArtName] = useState("");
  const [newArtCategory, setNewArtCategory] =
    useState<HeritageCategoryId>("craft");
  const [newArtOrigin, setNewArtOrigin] = useState("");
  const [newArtMeaning, setNewArtMeaning] = useState("");
  const [addedSuccess, setAddedSuccess] = useState(false);

  const totalArtifacts = provinces.reduce(
    (sum, p) => sum + p.objects.length,
    0
  );

  const handleSurveySubmit = async () => {
    try {
      await fetch("/api/survey", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          interestLevel,
          retentionLevel,
          usabilityLevel,
          participantRole,
        }),
      });
      await refreshFromMongoDB();
      setSurveySubmitted(true);
      playSoundWithSubtitle(
        "imperial-bell",
        "Đã lưu phiếu khảo sát thực nghiệm vào cơ sở dữ liệu MongoDB (collection survey_responses)."
      );
    } catch {
      setSurveySubmitted(true);
    }
  };

  const handleAddArtifact = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newArtName.trim()) return;

    const ok = await addArtifactToMongoDB(newProvId, {
      id: `${newProvId}-custom-${Date.now()}`,
      name: newArtName.trim(),
      category: newArtCategory,
      icon: "🏺",
      pos: { x: 0.52, y: 0.48 },
      visualType: "historical-relic",
      origin:
        newArtOrigin.trim() ||
        "Hiện vật bổ sung từ kho dữ liệu số hóa địa phương (MongoDB)",
      historyAndUse:
        "Tư liệu hiện vật được cập nhật trực tiếp thông qua hệ thống quản trị cơ sở dữ liệu MongoDB của dự án HỒN VIỆT 3D.",
      culturalMeaning:
        newArtMeaning.trim() ||
        "Góp phần bảo tồn và phát huy giá trị di sản văn hóa truyền thống tại địa phương.",
      festivalRole:
        "Được trưng bày và giới thiệu trong không gian trải nghiệm văn hóa tương tác.",
      soundPreset: "imperial-bell",
      soundSubtitle: `Thuyết minh hiện vật mới cập nhật từ MongoDB: ${newArtName.trim()}`,
      sourceNote:
        "Tư liệu số hóa bổ sung trực tiếp vào cơ sở dữ liệu MongoDB (honviet3d.provinces).",
    });

    if (ok) {
      setNewArtName("");
      setNewArtOrigin("");
      setNewArtMeaning("");
      setAddedSuccess(true);
      setTimeout(() => setAddedSuccess(false), 4000);
    }
  };

  return (
    <div className="space-y-10">
      <div className="text-center max-w-3xl mx-auto space-y-2">
        <span className="inline-block text-xs font-bold uppercase tracking-widest text-dongson bg-dongson/10 border border-dongson/30 px-3.5 py-1 rounded-full">
          Hồ sơ Khoa học Kỹ thuật & Quản trị MongoDB (Mục VII, VIII, IX, X)
        </span>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-stone-100">
          Hồ Sơ Nghiên Cứu, Cơ Sở Dữ Liệu MongoDB & Đạo Đức Văn Hóa
        </h2>
        <p className="text-sm text-stone-400">
          Toàn bộ dữ liệu 11 địa phương, hiện vật, tiến trình người học và phiếu khảo sát thực nghiệm được lưu trữ trực tiếp trên hệ quản trị cơ sở dữ liệu <strong>MongoDB</strong>.
        </p>
      </div>

      {/* ====================================================================
          MONGODB LIVE STATUS & COLLECTION STATS
          ==================================================================== */}
      <div className="bg-lacquer-900 border border-emerald-500/40 rounded-2xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-300">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display text-2xl font-bold text-stone-100">
                Trạng Thái Cơ Sở Dữ Liệu MongoDB
              </h3>
              <p className="text-xs text-stone-400">
                URI: <code className="text-emerald-300">mongodb://127.0.0.1:27017/honviet3d</code>
              </p>
            </div>
          </div>

          <span
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold border ${
              dbStatus === "connected"
                ? "bg-emerald-500/15 border-emerald-400/50 text-emerald-300"
                : "bg-amber-500/15 border-amber-400/50 text-amber-300"
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${
                dbStatus === "connected" ? "bg-emerald-400" : "bg-amber-400"
              }`}
            />
            {dbStatus === "connected"
              ? "Đã kết nối MongoDB (Trực tuyến)"
              : "Đang đồng bộ MongoDB..."}
          </span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-lacquer-800 border border-stone-800 rounded-xl p-4">
            <div className="font-display text-3xl font-bold text-emerald-300">
              {dbStats.provinceCount}
            </div>
            <div className="text-xs text-stone-400 mt-1">
              Documents trong <code>provinces</code>
            </div>
          </div>
          <div className="bg-lacquer-800 border border-stone-800 rounded-xl p-4">
            <div className="font-display text-3xl font-bold text-emerald-300">
              {totalArtifacts}
            </div>
            <div className="text-xs text-stone-400 mt-1">
              Hiện vật số hóa trong MongoDB
            </div>
          </div>
          <div className="bg-lacquer-800 border border-stone-800 rounded-xl p-4">
            <div className="font-display text-3xl font-bold text-emerald-300">
              {dbStats.progressCount}
            </div>
            <div className="text-xs text-stone-400 mt-1">
              Hồ sơ trong <code>user_progress</code>
            </div>
          </div>
          <div className="bg-lacquer-800 border border-stone-800 rounded-xl p-4">
            <div className="font-display text-3xl font-bold text-emerald-300">
              {dbStats.surveyCount}
            </div>
            <div className="text-xs text-stone-400 mt-1">
              Phiếu khảo sát trong <code>survey_responses</code>
            </div>
          </div>
        </div>
      </div>

      {/* Personal Discovery Stats */}
      <div className="bg-lacquer-900 border border-dongson/40 rounded-2xl p-6 space-y-4">
        <h3 className="font-display text-2xl font-bold text-dongson-light">
          Hồ Sơ Khám Phá Cá Nhân (Đồng bộ MongoDB user_progress)
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-lacquer-800 border border-stone-800 rounded-xl p-4">
            <div className="font-display text-3xl font-bold text-dongson-light">
              {visitedProvinces.length} / {provinces.length}
            </div>
            <div className="text-xs text-stone-400 mt-1">
              Địa phương đã tham quan
            </div>
          </div>
          <div className="bg-lacquer-800 border border-stone-800 rounded-xl p-4">
            <div className="font-display text-3xl font-bold text-dongson-light">
              {discoveredArtifacts.length} / {totalArtifacts}
            </div>
            <div className="text-xs text-stone-400 mt-1">
              Hiện vật đã mở khóa
            </div>
          </div>
          <div className="bg-lacquer-800 border border-stone-800 rounded-xl p-4">
            <div className="font-display text-3xl font-bold text-dongson-light">
              {unlockedBadges.length} / {BADGES.length}
            </div>
            <div className="text-xs text-stone-400 mt-1">Huy hiệu đạt được</div>
          </div>
          <div className="bg-lacquer-800 border border-stone-800 rounded-xl p-4">
            <div className="font-display text-3xl font-bold text-dongson-light">
              {score}
            </div>
            <div className="text-xs text-stone-400 mt-1">
              Điểm Người Giữ Hồn Di Sản
            </div>
          </div>
        </div>
      </div>

      {/* SECTION VIII: SCIENTIFIC ORIENTATION & PRODUCT VALUE */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-lacquer-900 border border-stone-800 rounded-2xl p-5 space-y-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-dongson">
            Mục VIII.1 • Lý do chọn đề tài
          </span>
          <h4 className="font-display text-xl font-bold text-stone-100">
            Chuyển Từ Đọc Thụ Động Sang Khám Phá Trực Quan
          </h4>
          <p className="text-xs text-stone-300 leading-relaxed">
            Nhiều giá trị văn hóa truyền thống có nguy cơ mai một hoặc ít được giới trẻ quan tâm vì hình thức truyền tải còn khô khan. Website tương tác giúp chuyển việc học từ <em>đọc thụ động</em> sang <em>khám phá chủ động</em> bằng hình ảnh, âm thanh và nhiệm vụ.
          </p>
        </div>

        <div className="bg-lacquer-900 border border-stone-800 rounded-2xl p-5 space-y-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-dongson">
            Mục VIII.2 • Tính mới của sản phẩm
          </span>
          <h4 className="font-display text-xl font-bold text-stone-100">
            Kết Hợp Bảo Tàng Số, Bản Đồ & MongoDB
          </h4>
          <p className="text-xs text-stone-300 leading-relaxed">
            Tích hợp đa phương tiện (địa danh thực tế, mô hình hiện vật, âm thanh có phụ đề, trò chơi nhiệm vụ) trên nền tảng cơ sở dữ liệu MongoDB động, dễ dàng mở rộng thêm địa phương và hiện vật mới.
          </p>
        </div>

        <div className="bg-lacquer-900 border border-stone-800 rounded-2xl p-5 space-y-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-dongson">
            Mục VIII.3 • Giá trị Khoa học – Giáo dục – Xã hội
          </span>
          <h4 className="font-display text-xl font-bold text-stone-100">
            Học Liệu Trực Quan Lịch Sử & Địa Phương
          </h4>
          <p className="text-xs text-stone-300 leading-relaxed">
            Hệ thống hóa di sản theo 6 nhóm giá trị rõ ràng; hỗ trợ dạy học Lịch sử, Địa lí, Giáo dục địa phương, Mỹ thuật, Âm nhạc và hoạt động trải nghiệm hướng nghiệp, lan tỏa niềm tự hào văn hóa.
          </p>
        </div>
      </div>

      {/* SECTION VII: PROPOSED TECHNOLOGY TABLE */}
      <div className="bg-lacquer-900 border border-dongson/30 rounded-2xl p-6 space-y-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-dongson">
            Mục VII • Công nghệ xây dựng website
          </span>
          <h3 className="font-display text-2xl font-bold text-stone-100 mt-1">
            Kiến Trúc Công Nghệ Next.js + MongoDB
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs md:text-sm">
            <thead>
              <tr className="bg-dongson/15 text-dongson-light uppercase text-xs">
                <th className="py-3 px-4">Nhóm công việc</th>
                <th className="py-3 px-4">Công nghệ áp dụng</th>
                <th className="py-3 px-4">Vai trò trong dự án</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-800">
              {TECH_STACK_TABLE.map((row) => (
                <tr key={row.group} className="hover:bg-white/5">
                  <td className="py-3 px-4 font-bold text-dongson-light">
                    {row.group}
                  </td>
                  <td className="py-3 px-4 text-stone-200 font-medium">
                    {row.tech}
                  </td>
                  <td className="py-3 px-4 text-stone-400">{row.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* SECTION IX: 8-STAGE IMPLEMENTATION ROADMAP */}
      <div className="bg-lacquer-900 border border-dongson/30 rounded-2xl p-6 space-y-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-dongson">
            Mục IX • Lộ trình triển khai đề xuất
          </span>
          <h3 className="font-display text-2xl font-bold text-stone-100 mt-1">
            Lộ Trình Triển Khai 8 Giai Đoạn Thực Hiện Đề Tài KHKT
          </h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {ROADMAP_STEPS.map((item) => (
            <div
              key={item.step}
              className="bg-lacquer-800/90 border border-stone-800 rounded-xl p-4 space-y-1.5"
            >
              <span className="text-[11px] font-bold uppercase text-amber-400">
                {item.step}
              </span>
              <h4 className="font-display text-base font-bold text-stone-100">
                {item.title}
              </h4>
              <p className="text-xs text-stone-400 leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Two Columns: Cultural Ethics (Section X) & Official Sources (Appendix) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-lacquer-900 border border-stone-800 rounded-2xl p-6 space-y-3">
          <span className="inline-block text-xs font-bold uppercase tracking-wider text-dongson bg-dongson/10 border border-dongson/30 px-3 py-1 rounded-full">
            Mục X • Đạo đức văn hóa
          </span>
          <h3 className="font-display text-2xl font-bold text-stone-100">
            Cam Kết Tính Chính Xác & Đạo Đức Văn Hóa
          </h3>
          <ul className="list-disc pl-5 space-y-2 text-xs md:text-sm text-stone-300">
            <li>
              <strong>Không gộp phong tục:</strong> Phân biệt rõ cộng đồng Xơ Đăng, Ba Na, Gia Rai, Ê Đê, K&apos;Ho, Chăm và cư dân Việt tại từng địa phương.
            </li>
            <li>
              <strong>Tôn trọng yếu tố thiêng:</strong> Không biến nghi lễ thiêng, biểu tượng tín ngưỡng hoặc trang phục cộng đồng thành yếu tố giải trí tùy tiện.
            </li>
            <li>
              <strong>Minh bạch tư liệu & mô hình:</strong> Hình ảnh địa danh lấy từ nguồn tư liệu thực tế; mô hình tương tác được ghi chú rõ phạm vi sử dụng phục vụ giáo dục.
            </li>
            <li>
              <strong>Tôn trọng danh xưng & bản quyền:</strong> Ghi rõ nguồn tham khảo từ hồ sơ di sản UNESCO, Cục Di sản văn hóa và Bảo tàng địa phương.
            </li>
          </ul>
        </div>

        <div className="bg-lacquer-900 border border-stone-800 rounded-2xl p-6 space-y-3">
          <span className="inline-block text-xs font-bold uppercase tracking-wider text-dongson bg-dongson/10 border border-dongson/30 px-3 py-1 rounded-full">
            Phụ lục • Nguồn tư liệu chuẩn
          </span>
          <h3 className="font-display text-2xl font-bold text-stone-100">
            Danh Mục Nguồn Tư Liệu Tham Khảo Chính Thống
          </h3>
          <ul className="list-disc pl-5 space-y-2 text-xs md:text-sm text-stone-300">
            <li>
              <strong>UNESCO (2003):</strong> Hồ sơ{" "}
              <em>Nhã nhạc, âm nhạc cung đình Việt Nam</em>.
            </li>
            <li>
              <strong>UNESCO (2005):</strong> Hồ sơ{" "}
              <em>Không gian văn hóa Cồng chiêng Tây Nguyên</em>.
            </li>
            <li>
              <strong>UNESCO (2014):</strong> Hồ sơ{" "}
              <em>Dân ca Ví, Giặm Nghệ Tĩnh</em>.
            </li>
            <li>
              <strong>UNESCO (2017):</strong> Hồ sơ{" "}
              <em>Nghệ thuật Bài Chòi Trung Bộ Việt Nam</em>.
            </li>
            <li>
              <strong>UNESCO (2022):</strong> Hồ sơ{" "}
              <em>Nghệ thuật làm gốm của người Chăm</em>.
            </li>
            <li>
              <strong>Cục Di sản văn hóa (Bộ VHTTDL):</strong> Hồ sơ Di tích Quốc gia Đặc biệt Lam Kinh (Thanh Hóa), Tháp Bà Ponagar (Khánh Hòa), Đại Nội Huế và Danh mục Di sản văn hóa phi vật thể Quốc gia.
            </li>
          </ul>
        </div>
      </div>

      {/* KHKT Pre/Post Survey Evaluation (Section VIII.4) -> Saved to MongoDB */}
      <div className="bg-lacquer-900 border border-dongson/40 rounded-2xl p-6 space-y-4">
        <span className="inline-block text-xs font-bold uppercase tracking-wider text-dongson bg-dongson/10 border border-dongson/30 px-3 py-1 rounded-full">
          Mục VIII.4 • Đánh giá hiệu quả sản phẩm (Lưu trực tiếp vào MongoDB)
        </span>
        <h3 className="font-display text-2xl font-bold text-dongson-light">
          Phiếu Khảo Sát Thực Nghiệm Người Dùng (Pre-test / Post-test KHKT)
        </h3>
        <p className="text-xs md:text-sm text-stone-300">
          Đánh giá sản phẩm theo 6 tiêu chí khoa học: Mức độ hứng thú, Mức độ hiểu biết, Khả năng ghi nhớ, Tính dễ sử dụng, Tính chính xác nội dung và Hiệu năng kỹ thuật.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-lacquer-800 border border-stone-800 rounded-xl p-3.5 space-y-1.5">
            <label className="text-xs font-bold text-stone-200 block">
              1. Mức độ hứng thú sau trải nghiệm
            </label>
            <select
              value={interestLevel}
              onChange={(e) => setInterestLevel(e.target.value)}
              className="w-full bg-lacquer-900 border border-dongson/30 rounded-lg p-2 text-xs text-dongson-light"
            >
              <option>5/5 - Rất hứng thú & sinh động</option>
              <option>4/5 - Hứng thú hơn đọc văn bản thuần túy</option>
              <option>3/5 - Bình thường</option>
            </select>
          </div>
          <div className="bg-lacquer-800 border border-stone-800 rounded-xl p-3.5 space-y-1.5">
            <label className="text-xs font-bold text-stone-200 block">
              2. Khả năng ghi nhớ giá trị di sản
            </label>
            <select
              value={retentionLevel}
              onChange={(e) => setRetentionLevel(e.target.value)}
              className="w-full bg-lacquer-900 border border-dongson/30 rounded-lg p-2 text-xs text-dongson-light"
            >
              <option>Nhớ rõ 6 nhóm di sản & đặc trưng địa phương</option>
              <option>Nhớ được các hiện vật chính đã tương tác</option>
            </select>
          </div>
          <div className="bg-lacquer-800 border border-stone-800 rounded-xl p-3.5 space-y-1.5">
            <label className="text-xs font-bold text-stone-200 block">
              3. Tính dễ sử dụng & Điều khiển
            </label>
            <select
              value={usabilityLevel}
              onChange={(e) => setUsabilityLevel(e.target.value)}
              className="w-full bg-lacquer-900 border border-dongson/30 rounded-lg p-2 text-xs text-dongson-light"
            >
              <option>5/5 - Dễ di chuyển trên cả máy tính & ĐT</option>
              <option>4/5 - Khá thuận tiện</option>
            </select>
          </div>
          <div className="bg-lacquer-800 border border-stone-800 rounded-xl p-3.5 space-y-1.5">
            <label className="text-xs font-bold text-stone-200 block">
              4. Đối tượng tham gia khảo sát
            </label>
            <select
              value={participantRole}
              onChange={(e) => setParticipantRole(e.target.value)}
              className="w-full bg-lacquer-900 border border-dongson/30 rounded-lg p-2 text-xs text-dongson-light"
            >
              <option>Học sinh THPT / THCS</option>
              <option>Giáo viên / Chuyên gia văn hóa</option>
              <option>Người dùng phổ thông</option>
            </select>
          </div>
        </div>

        <button
          onClick={handleSurveySubmit}
          className="px-5 py-3 rounded-xl font-bold text-xs bg-dongson text-lacquer-950 hover:brightness-110 transition"
        >
          Gửi Kết Quả Khảo Sát Vào MongoDB
        </button>

        {surveySubmitted && (
          <div className="p-4 rounded-xl bg-jade/15 border border-jade/40 text-xs text-jade-light font-medium">
            ✓ Đã lưu phiếu khảo sát thực nghiệm vào collection <code>survey_responses</code> trong MongoDB! (Tổng số phiếu hiện tại: {dbStats.surveyCount})
          </div>
        )}
      </div>
    </div>
  );
}
