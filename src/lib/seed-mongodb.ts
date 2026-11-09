import { connectMongoDB } from "@/lib/mongodb";
import { ensureDefaultAdminUser } from "@/lib/admin-auth";
import {
  CharacterModel,
  ProvinceModel,
  QuestBundleModel,
  ValueGroupModel,
} from "@/models/HeritageModels";
import { PROVINCES } from "@/data/provinces";
import { CHARACTERS, SIX_VALUE_GROUPS } from "@/data/characters";
import {
  BADGES,
  BAI_CHOI_ROUNDS,
  QUIZ_QUESTIONS,
  SEQUENCE_CHALLENGES,
  VI_GIAM_ROUNDS,
} from "@/data/quests";

let isSeededInProcess = false;

export async function ensureMongoDBSeeded() {
  await connectMongoDB();
  await ensureDefaultAdminUser();

  if (isSeededInProcess) return;

  const provinceCount = await ProvinceModel.countDocuments();
  if (provinceCount === 0) {
    await ProvinceModel.insertMany(PROVINCES);
  }

  const charCount = await CharacterModel.countDocuments();
  if (charCount === 0) {
    await CharacterModel.insertMany(CHARACTERS);
  }

  const groupCount = await ValueGroupModel.countDocuments();
  if (groupCount === 0) {
    await ValueGroupModel.insertMany(SIX_VALUE_GROUPS);
  }

  const questCount = await QuestBundleModel.countDocuments();
  if (questCount === 0) {
    await QuestBundleModel.create({
      bundleKey: "main",
      badges: BADGES,
      quizBank: QUIZ_QUESTIONS,
      baiChoiRounds: BAI_CHOI_ROUNDS,
      viGiamRounds: VI_GIAM_ROUNDS,
      sequenceChallenges: SEQUENCE_CHALLENGES,
    });
  }

  isSeededInProcess = true;
}
