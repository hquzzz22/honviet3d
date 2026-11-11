"use client";

import React, { useState } from "react";
import { useHeritage } from "@/context/HeritageContext";
import {
  BADGES,
  BAI_CHOI_ROUNDS,
  QUIZ_QUESTIONS,
  SEQUENCE_CHALLENGES,
  VI_GIAM_ROUNDS,
} from "@/data/quests";
import { Volume2 } from "lucide-react";

type QuestMode = "quiz" | "baichoi" | "vigiam" | "sequence" | "soundguess";

export function QuestsHubSection() {
  const {
    score,
    addScore,
    unlockedBadges,
    unlockBadge,
    playSoundWithSubtitle,
  } = useHeritage();

  const [mode, setMode] = useState<QuestMode>("quiz");
  const [quizIdx, setQuizIdx] = useState(0);
  const [selectedAns, setSelectedAns] = useState<number | null>(null);

  const [baiChoiIdx, setBaiChoiIdx] = useState(0);
  const [pickedCard, setPickedCard] = useState<string | null>(null);

  const [viGiamIdx, setViGiamIdx] = useState(0);
  const [viGiamAns, setViGiamAns] = useState<number | null>(null);

  const [seqIdx, setSeqIdx] = useState(0);
  const [seqVerified, setSeqVerified] = useState(false);

  const [soundGuessIdx, setSoundGuessIdx] = useState(0);
  const [soundGuessAns, setSoundGuessAns] = useState<string | null>(null);

  const currentQuiz = QUIZ_QUESTIONS[quizIdx % QUIZ_QUESTIONS.length];
  const currentBaiChoi = BAI_CHOI_ROUNDS[baiChoiIdx % BAI_CHOI_ROUNDS.length];
  const currentViGiam = VI_GIAM_ROUNDS[viGiamIdx % VI_GIAM_ROUNDS.length];
  const currentSeq =
    SEQUENCE_CHALLENGES[seqIdx % SEQUENCE_CHALLENGES.length];

  const soundSamples = [
    {
      preset: "gong-xodang",
      subtitle:
        "[Đang phát mẫu thử]: Âm sắc hợp kim đồng ngân vang đa tầng của núi rừng Tây Nguyên...",
      correct: "Hòa tấu Cồng chiêng Tây Nguyên (Quảng Ngãi, Gia Lai, Đắk Lắk, Lâm Đồng)",
      options: [
        "Hòa tấu Cồng chiêng Tây Nguyên (Quảng Ngãi, Gia Lai, Đắk Lắk, Lâm Đồng)",
        "Tiếng phách tre Hát Bài Chòi Đà Nẵng",
        "Khúc đàn tranh Nhã nhạc Cung đình Huế",
      ],
    },
    {
      preset: "dan-tranh-hue",
      subtitle:
        "[Đang phát mẫu thử]: Âm sắc dây gảy ngũ cung thanh tao nơi Duyệt Thị Đường...",
      correct: "Đàn Tranh & Nhã nhạc Cung đình Huế",
      options: [
        "Đàn Tranh & Nhã nhạc Cung đình Huế",
        "Trống hội Cầu ngư Quảng Trị",
        "Tiếng khung dệt thổ cẩm Ê Đê",
      ],
    },
    {
      preset: "cham-music",
      subtitle:
        "[Đang phát mẫu thử]: Tiếng kèn hơi lấy hơi liên tục réo rắt dưới chân Tháp Chăm...",
      correct: "Kèn Saranai & Trống Ghi-năng trong Lễ hội Tháp Bà Ponagar (Khánh Hòa)",
      options: [
        "Kèn Saranai & Trống Ghi-năng trong Lễ hội Tháp Bà Ponagar (Khánh Hòa)",
        "Hát Ví Đò Đưa trên sông Lam (Nghệ An)",
        "Trống trận Lam Kinh (Thanh Hóa)",
      ],
    },
  ];
  const currentSoundSample =
    soundSamples[soundGuessIdx % soundSamples.length];

  const questTabs = [
    {
      id: "quiz",
      shortTitle: "1. Trắc nghiệm",
      title: "1. Trắc nghiệm Nhận diện Di sản",
      desc: "Câu hỏi kiến thức về hiện vật, kiến trúc & đạo đức văn hóa 11 địa phương.",
    },
    {
      id: "baichoi",
      shortTitle: "2. Bài Chòi",
      title: "2. Hội Bài Chòi Đà Nẵng",
      desc: "Nghe Anh Hiệu hô câu thai và chọn đúng thẻ bài tre tương ứng.",
    },
    {
      id: "vigiam",
      shortTitle: "3. Ví, Giặm",
      title: "3. Đối đáp Dân ca Ví, Giặm",
      desc: "Chọn câu hát đối đáp đúng vần lưng và hoàn cảnh diễn xướng xứ Nghệ.",
    },
    {
      id: "sequence",
      shortTitle: "4. Quy trình",
      title: "4. Sắp xếp Quy trình & Lịch sử",
      desc: "Lễ mừng lúa mới Xơ Đăng, Khởi nghĩa Lam Sơn & Dệt thổ cẩm.",
    },
    {
      id: "soundguess",
      shortTitle: "5. Đoán âm",
      title: "5. Nghe & Đoán Thanh Âm",
      desc: "Lắng nghe âm sắc nhạc cụ và đoán đúng loại hình di sản âm nhạc.",
    },
  ] as const;

  return (
    <div className="space-y-6 sm:space-y-10">
      <div className="text-center max-w-3xl mx-auto space-y-2">
        <span className="inline-block text-[10px] sm:text-xs font-bold uppercase tracking-widest text-dongson bg-dongson/10 border border-dongson/30 px-3 sm:px-3.5 py-1 rounded-full">
          🏅 Học tập chủ động qua trải nghiệm
        </span>
        <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-stone-100">
          Thử Thách Người Giữ Hồn Di Sản
        </h2>
        <p className="text-xs sm:text-sm text-stone-400">
          Tham gia 5 hình thức nhiệm vụ tương tác để kiểm tra mức độ hiểu biết, khả năng ghi nhớ và mở khóa bộ Huy hiệu học tập di sản.
        </p>
      </div>

      {/* Thanh chọn nhanh chế độ chơi 1 hàng ngang trên di động & máy tính bảng (< lg) */}
      <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1 lg:hidden">
        {questTabs.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setMode(item.id)}
            className={`shrink-0 rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
              mode === item.id
                ? "border-amber-300 bg-amber-400 text-slate-950 shadow-md"
                : "border-white/10 bg-lacquer-900 text-stone-200"
            }`}
          >
            {item.shortTitle}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
        {/* Sidebar Menu trên màn hình lớn */}
        <aside className="hidden lg:block lg:col-span-4 bg-lacquer-900 border border-dongson/35 rounded-2xl p-3.5 space-y-2">
          {questTabs.map((item) => (
            <button
              key={item.id}
              onClick={() => setMode(item.id)}
              className={`w-full p-3.5 rounded-xl border text-left transition ${
                mode === item.id
                  ? "bg-dongson/20 border-dongson shadow-md"
                  : "bg-lacquer-800 border-stone-800 hover:border-dongson/40"
              }`}
            >
              <h4 className="text-sm font-bold text-dongson-light">
                {item.title}
              </h4>
              <p className="text-xs text-stone-400 mt-0.5">{item.desc}</p>
            </button>
          ))}
        </aside>

        {/* Main Interactive Stage */}
        <div className="lg:col-span-8 bg-lacquer-900 border border-dongson/35 rounded-2xl p-4 sm:p-6 min-h-0 lg:min-h-[460px] flex flex-col justify-between">
          {/* MODE 1: QUIZ */}
          {mode === "quiz" && (
            <div className="space-y-4 sm:space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-dongson bg-dongson/10 border border-dongson/30 px-2.5 sm:px-3 py-1 rounded-full">
                  Câu {quizIdx + 1}/{QUIZ_QUESTIONS.length} •{" "}
                  {currentQuiz.province}
                </span>
                <span className="text-xs text-stone-400">
                  Điểm: <strong className="text-dongson-light">{score}</strong>
                </span>
              </div>

              <h3 className="font-display text-lg sm:text-2xl font-bold text-stone-100 leading-snug">
                {currentQuiz.question}
              </h3>

              <div className="space-y-2.5">
                {currentQuiz.options.map((opt, idx) => {
                  const isPicked = selectedAns === idx;
                  const isCorrect = idx === currentQuiz.correctIndex;
                  let btnStyle =
                    "bg-lacquer-800 border-stone-800 hover:border-dongson/50";
                  if (selectedAns !== null) {
                    if (isCorrect)
                      btnStyle = "bg-jade/25 border-jade-light text-white";
                    else if (isPicked)
                      btnStyle = "bg-vermilion/25 border-vermilion-light";
                  }

                  return (
                    <button
                      key={idx}
                      disabled={selectedAns !== null}
                      onClick={() => {
                        setSelectedAns(idx);
                        if (idx === currentQuiz.correctIndex) {
                          addScore(20);
                          if (currentQuiz.badgeTarget)
                            unlockBadge(currentQuiz.badgeTarget);
                          playSoundWithSubtitle(
                            "imperial-bell",
                            "Chính xác! Bạn nhận thêm 20 điểm Người Giữ Hồn Di Sản."
                          );
                        }
                      }}
                      className={`w-full p-3.5 rounded-xl border text-left flex items-center gap-3 text-sm transition ${btnStyle}`}
                    >
                      <span className="w-7 h-7 rounded-lg bg-dongson text-lacquer-950 font-extrabold text-xs flex items-center justify-center shrink-0">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>

              {selectedAns !== null && (
                <div className="p-4 rounded-xl bg-jade/10 border border-jade/40 text-xs text-stone-200">
                  <strong className="text-jade-light block mb-1">
                    {selectedAns === currentQuiz.correctIndex
                      ? "✓ Chính xác (+20 điểm)!"
                      : "💡 Giải thích tư liệu:"}
                  </strong>
                  {currentQuiz.explanation}
                </div>
              )}

              <div className="flex justify-end pt-2">
                <button
                  onClick={() => {
                    setSelectedAns(null);
                    setQuizIdx((i) => (i + 1) % QUIZ_QUESTIONS.length);
                  }}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-white/10 hover:bg-dongson hover:text-lacquer-950 transition"
                >
                  Câu tiếp theo →
                </button>
              </div>
            </div>
          )}

          {/* MODE 2: BÀI CHÒI ĐÀ NẴNG */}
          {mode === "baichoi" && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-dongson bg-dongson/10 border border-dongson/30 px-3 py-1 rounded-full">
                  🎴 Hội Bài Chòi Đà Nẵng • Ván {baiChoiIdx + 1}/
                  {BAI_CHOI_ROUNDS.length}
                </span>
                <button
                  onClick={() =>
                    playSoundWithSubtitle(
                      "baichoi-chant",
                      `Anh Hiệu hô: ${currentBaiChoi.chant}`,
                      "Nghệ thuật Bài Chòi Đà Nẵng"
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-dongson/20 border border-dongson text-dongson-light"
                >
                  <Volume2 className="w-3.5 h-3.5" /> Nghe tiếng phách & câu thai
                </button>
              </div>

              <div className="p-4 rounded-xl bg-vermilion/10 border border-dongson/40 space-y-2">
                <div className="text-xs font-bold uppercase text-dongson">
                  Anh Hiệu rút ống thẻ và hô câu thai:
                </div>
                <p className="font-display italic text-xl text-dongson-light">
                  {currentBaiChoi.chant}
                </p>
                <p className="text-xs text-stone-300">
                  💡 Gợi ý: {currentBaiChoi.hint}
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {currentBaiChoi.cards.map((c) => {
                  const isPicked = pickedCard === c.name;
                  const isWin = isPicked && c.name === currentBaiChoi.correctCard;
                  return (
                    <button
                      key={c.name}
                      onClick={() => {
                        setPickedCard(c.name);
                        if (c.name === currentBaiChoi.correctCard) {
                          addScore(25);
                          unlockBadge("badge-baichoi");
                          playSoundWithSubtitle(
                            "baichoi-chant",
                            `Tới rồi! Chòi bạn đã trúng quân bài "${c.name}"!`
                          );
                        }
                      }}
                      className={`p-4 rounded-xl border-2 text-center transition hover:-translate-y-1 ${
                        isWin
                          ? "bg-jade/25 border-jade-light"
                          : isPicked
                          ? "bg-vermilion/25 border-vermilion-light"
                          : "bg-lacquer-800 border-dongson/40 hover:border-dongson-light"
                      }`}
                    >
                      <div className="text-3xl mb-1">{c.icon}</div>
                      <div className="text-[10px] uppercase text-dongson font-bold">
                        {c.pho}
                      </div>
                      <div className="font-display text-lg font-bold text-white">
                        {c.name}
                      </div>
                      <div className="text-[11px] text-stone-400 mt-0.5">
                        {c.desc}
                      </div>
                    </button>
                  );
                })}
              </div>

              {pickedCard && (
                <div className="p-3.5 rounded-xl bg-jade/10 border border-jade/40 text-xs text-stone-200">
                  {pickedCard === currentBaiChoi.correctCard
                    ? `🎉 Gõ mõ TỚI RỒI (+25 điểm)! Quân bài "${pickedCard}" hoàn toàn khớp với câu thai của Anh Hiệu!`
                    : `Chưa trúng rồi! Câu thai này ứng với quân bài "${currentBaiChoi.correctCard}".`}
                </div>
              )}

              <div className="flex justify-end">
                <button
                  onClick={() => {
                    setPickedCard(null);
                    setBaiChoiIdx((i) => (i + 1) % BAI_CHOI_ROUNDS.length);
                  }}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-white/10 hover:bg-dongson hover:text-lacquer-950 transition"
                >
                  Rút ống thẻ ván tiếp theo →
                </button>
              </div>
            </div>
          )}

          {/* MODE 3: ĐỐI ĐÁP VÍ GIẶM */}
          {mode === "vigiam" && (
            <div className="space-y-4 sm:space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-dongson bg-dongson/10 border border-dongson/30 px-2.5 sm:px-3 py-1 rounded-full">
                  🎶 Đối đáp Ví, Giặm Nghệ Tĩnh
                </span>
                <button
                  onClick={() =>
                    playSoundWithSubtitle(
                      "vigiam-song",
                      currentViGiam.artistCall,
                      "Dân ca Ví, Giặm Nghệ Tĩnh"
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-dongson/20 border border-dongson text-dongson-light"
                >
                  <Volume2 className="w-3.5 h-3.5" /> Nghe làn điệu Ví, Giặm
                </button>
              </div>

              <p className="text-xs text-stone-300">{currentViGiam.context}</p>

              <div className="p-3.5 sm:p-4 rounded-r-xl bg-dongson/10 border-l-4 border-dongson font-display text-base sm:text-xl text-dongson-light whitespace-pre-line">
                {currentViGiam.artistCall}
              </div>

              <div className="space-y-2.5">
                {currentViGiam.options.map((opt, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setViGiamAns(idx);
                      if (idx === currentViGiam.correctIndex) {
                        addScore(25);
                        unlockBadge("badge-vigiam");
                        playSoundWithSubtitle(
                          "vigiam-song",
                          "Câu đối đáp chuẩn xác, đúng vần lưng Ví Giặm xứ Nghệ!"
                        );
                      }
                    }}
                    className={`w-full p-3.5 rounded-xl border text-left text-sm transition ${
                      viGiamAns === idx
                        ? idx === currentViGiam.correctIndex
                          ? "bg-jade/25 border-jade-light"
                          : "bg-vermilion/25 border-vermilion-light"
                        : "bg-lacquer-800 border-stone-800 hover:border-dongson/40"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>

              {viGiamAns !== null && (
                <div className="p-3.5 rounded-xl bg-jade/10 border border-jade/40 text-xs text-stone-200">
                  {currentViGiam.explanation}
                </div>
              )}

              <div className="flex justify-end">
                <button
                  onClick={() => {
                    setViGiamAns(null);
                    setViGiamIdx((i) => (i + 1) % VI_GIAM_ROUNDS.length);
                  }}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-white/10 hover:bg-dongson hover:text-lacquer-950 transition"
                >
                  Canh hát tiếp theo →
                </button>
              </div>
            </div>
          )}

          {/* MODE 4: SẮP XẾP QUY TRÌNH & LỊCH SỬ */}
          {mode === "sequence" && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-dongson bg-dongson/10 border border-dongson/30 px-3 py-1 rounded-full">
                  ⏳ Trình tự Văn hóa & Lịch sử ({seqIdx + 1}/
                  {SEQUENCE_CHALLENGES.length})
                </span>
                <button
                  onClick={() => {
                    setSeqVerified(false);
                    setSeqIdx((i) => (i + 1) % SEQUENCE_CHALLENGES.length);
                  }}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/10 hover:bg-dongson hover:text-lacquer-950 transition"
                >
                  Đổi chủ đề →
                </button>
              </div>

              <h3 className="font-display text-2xl font-bold text-dongson-light">
                {currentSeq.title}
              </h3>

              <div className="space-y-2.5">
                {currentSeq.steps.map((st, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-lacquer-800 border border-dongson/30 flex items-center gap-3 text-sm text-stone-200"
                  >
                    <span className="px-2.5 py-1 rounded bg-dongson text-lacquer-950 font-bold text-xs shrink-0">
                      Bước {idx + 1}
                    </span>
                    <span>{st}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={() => {
                  setSeqVerified(true);
                  addScore(30);
                  unlockBadge("badge-xodang");
                  unlockBadge("badge-congchieng");
                  playSoundWithSubtitle(
                    "gong-xodang",
                    `Hoàn thành tìm hiểu quy trình: ${currentSeq.title}`
                  );
                }}
                className="px-5 py-3 rounded-xl font-bold text-xs bg-dongson text-lacquer-950 hover:brightness-110 transition"
              >
                ✓ Xác nhận hoàn thành quy trình (+30 điểm)
              </button>

              {seqVerified && (
                <div className="p-3.5 rounded-xl bg-jade/15 border border-jade/40 text-xs text-jade-light font-semibold">
                  🎉 Tuyệt vời (+30 điểm)! Bạn đã nắm vững trình tự chuẩn mực của{" "}
                  {currentSeq.title}.
                </div>
              )}
            </div>
          )}

          {/* MODE 5: NGHE VÀ ĐOÁN THANH ÂM */}
          {mode === "soundguess" && (
            <div className="space-y-5">
              <span className="inline-block text-xs font-bold uppercase tracking-wider text-dongson bg-dongson/10 border border-dongson/30 px-3 py-1 rounded-full">
                🎧 Thử thách Nghe & Đoán Thanh Âm Di Sản
              </span>

              <h3 className="font-display text-2xl font-bold text-stone-100">
                Nhấn nút lắng nghe âm sắc và nhận diện đúng loại hình di sản âm nhạc:
              </h3>

              <button
                onClick={() =>
                  playSoundWithSubtitle(
                    currentSoundSample.preset,
                    currentSoundSample.subtitle,
                    "Thử thách Nghe & Đoán"
                  )
                }
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-xs bg-dongson text-lacquer-950 shadow-lg"
              >
                <Volume2 className="w-4 h-4" /> Phát Mẫu Âm Thanh Di Sản
              </button>

              <div className="space-y-2.5">
                {currentSoundSample.options.map((opt, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setSoundGuessAns(opt);
                      if (opt === currentSoundSample.correct) {
                        addScore(20);
                        playSoundWithSubtitle(
                          "imperial-bell",
                          "Chính xác! Bạn có đôi tai thẩm âm di sản rất nhạy bén!"
                        );
                      }
                    }}
                    className={`w-full p-3.5 rounded-xl border text-left text-sm transition ${
                      soundGuessAns === opt
                        ? opt === currentSoundSample.correct
                          ? "bg-jade/25 border-jade-light"
                          : "bg-vermilion/25 border-vermilion-light"
                        : "bg-lacquer-800 border-stone-800 hover:border-dongson/40"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>

              <div className="flex justify-end">
                <button
                  onClick={() => {
                    setSoundGuessAns(null);
                    setSoundGuessIdx((i) => i + 1);
                  }}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-white/10 hover:bg-dongson hover:text-lacquer-950 transition"
                >
                  Mẫu âm thanh tiếp theo →
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* BADGES COLLECTION */}
      <div className="space-y-3 sm:space-y-4 pt-2 sm:pt-4">
        <div>
          <h3 className="font-display text-xl sm:text-2xl md:text-3xl font-bold text-dongson-light">
            Bộ Sưu Tập Huy Hiệu Học Tập
          </h3>
          <p className="text-xs text-stone-400">
            Huy hiệu ghi nhận quá trình học tập và tìm hiểu của người chơi trên hệ thống.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3.5">
          {BADGES.map((b) => {
            const isUnlocked = unlockedBadges.includes(b.id);
            return (
              <div
                key={b.id}
                className={`p-3 sm:p-4 rounded-2xl border text-center transition ${
                  isUnlocked
                    ? "bg-gradient-to-b from-dongson/20 to-lacquer-900 border-dongson shadow-lg"
                    : "bg-lacquer-900/50 border-stone-800 opacity-55 grayscale"
                }`}
              >
                <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-full mx-auto mb-2 sm:mb-2.5 bg-gradient-to-br from-dongson-light to-dongson-dark border-2 border-white flex items-center justify-center text-xl sm:text-2xl shadow-md">
                  {b.icon}
                </div>
                <h4 className="font-display text-xs sm:text-base font-bold text-dongson-light leading-snug">
                  {b.title}
                </h4>
                <p className="hidden sm:block text-[11px] text-stone-400 mt-1 mb-2">{b.desc}</p>
                <span
                  className={`mt-1.5 sm:mt-0 inline-block text-[10px] font-bold px-2 sm:px-2.5 py-0.5 rounded-full ${
                    isUnlocked
                      ? "bg-jade/20 text-jade-light"
                      : "bg-stone-800 text-stone-400"
                  }`}
                >
                  {isUnlocked ? "✓ Đã nhận" : "🔒 Chưa mở"}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
