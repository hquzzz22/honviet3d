import { connectMongoDB } from "@/lib/mongodb";
import { ensureDefaultAdminUser } from "@/lib/admin-auth";
import {
  CharacterModel,
  ProvinceModel,
  QuestBundleModel,
  ValueGroupModel,
} from "@/models/HeritageModels";
import { PROVINCES } from "@/data/provinces";
import {
  DEFAULT_NODE_INTERACTIONS,
  withDefaultNodeInteractions,
} from "@/lib/default-interactions";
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
    await ProvinceModel.insertMany(withDefaultNodeInteractions(PROVINCES));
  } else {
    // Backfill cấu hình Góc trải nghiệm mặc định cho các Node chưa có trường interaction
    const existingProvs = await ProvinceModel.find({}).lean();
    for (const prov of existingProvs) {
      let changed = false;
      const nextObjects = (prov.objects || []).map((obj) => {
        if (!obj.interaction && DEFAULT_NODE_INTERACTIONS[obj.id]) {
          changed = true;
          return {
            ...obj,
            interaction: { ...DEFAULT_NODE_INTERACTIONS[obj.id] },
          };
        }
        return obj;
      });
      if (changed) {
        await ProvinceModel.updateOne(
          { id: prov.id },
          { $set: { objects: nextObjects } }
        );
      }
    }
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
