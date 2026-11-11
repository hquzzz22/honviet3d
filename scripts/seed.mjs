import mongoose from "mongoose";
import crypto from "crypto";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 1. Tự động đọc biến MONGODB_URI từ file .env.local hoặc .env
function getMongoUri() {
  if (process.env.MONGODB_URI) return process.env.MONGODB_URI;

  const envPaths = [
    path.join(__dirname, "..", ".env.local"),
    path.join(__dirname, "..", ".env"),
  ];

  for (const envPath of envPaths) {
    if (fs.existsSync(envPath)) {
      const content = fs.readFileSync(envPath, "utf-8");
      for (const line of content.split("\n")) {
        const trimmed = line.trim();
        if (trimmed.startsWith("MONGODB_URI=")) {
          return trimmed.replace("MONGODB_URI=", "").trim();
        }
      }
    }
  }

  return "mongodb://127.0.0.1:27017/honviet3d";
}

function hashPassword(password, salt) {
  const actualSalt = salt || crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password, actualSalt, 64).toString("hex");
  return { salt: actualSalt, passwordHash: hash };
}

async function runSeed() {
  const isForce = process.argv.includes("--force");
  const mongoUri = getMongoUri();

  console.log("==================================================");
  console.log("   HỒN VIỆT 3D - BỘ KHỞI TẠO DỮ LIỆU MONGODB (SEED)");
  console.log("==================================================");
  console.log(`🔌 Kết nối MongoDB: ${mongoUri}`);

  try {
    await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 5000 });
    console.log("✓ Kết nối MongoDB thành công!\n");
  } catch (err) {
    console.error("❌ Không thể kết nối tới MongoDB:");
    console.error(err.message);
    console.error("\nVui lòng kiểm tra dịch vụ MongoDB hoặc chuỗi MONGODB_URI trong .env.local");
    process.exit(1);
  }

  const db = mongoose.connection.db;

  // Đọc file dữ liệu seed-data.json
  const dataPath = path.join(__dirname, "seed-data.json");
  if (!fs.existsSync(dataPath)) {
    console.error(`❌ Không tìm thấy tệp dữ liệu: ${dataPath}`);
    process.exit(1);
  }

  const seedData = JSON.parse(fs.readFileSync(dataPath, "utf-8"));

  // 1. Quản trị viên (admin_users)
  const adminCol = db.collection("admin_users");
  if (isForce) await adminCol.deleteMany({});
  const adminUsername = (process.env.ADMIN_USERNAME || "quantri_honviet").trim().toLowerCase();
  const initialPassword = process.env.ADMIN_INITIAL_PASSWORD;
  const adminExists = await adminCol.findOne({ username: adminUsername });
  if (!adminExists && initialPassword && initialPassword.length >= 8) {
    const { salt, passwordHash } = hashPassword(initialPassword);
    await adminCol.insertOne({
      username: adminUsername,
      passwordHash,
      salt,
      fullName: "Ban Quản Trị Hồn Việt 3D",
      role: "super_admin",
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    console.log(`✓ [1/5] Đã tạo tài khoản Admin từ biến môi trường: ${adminUsername}`);
  } else {
    console.log("✓ [1/5] Bỏ qua khởi tạo mới tài khoản Admin (đã tồn tại hoặc chưa đặt ADMIN_INITIAL_PASSWORD).");
  }

  // 2. Địa phương (provinces)
  const provCol = db.collection("provinces");
  if (isForce) await provCol.deleteMany({});
  const provCount = await provCol.countDocuments();
  if (provCount === 0 || isForce) {
    if (isForce) await provCol.deleteMany({});
    if (seedData.provinces && seedData.provinces.length > 0) {
      await provCol.insertMany(seedData.provinces);
      const totalArtifacts = seedData.provinces.reduce(
        (s, p) => s + (p.objects?.length || 0),
        0
      );
      console.log(
        `✓ [2/5] Đã nạp ${seedData.provinces.length} địa phương & ${totalArtifacts} hiện vật di sản.`
      );
    }
  } else {
    console.log(`✓ [2/5] Bộ sưu tập địa phương đã có sẵn (${provCount} tỉnh thành).`);
  }

  // 3. Nhân vật nhập vai (characters)
  const charCol = db.collection("characters");
  if (isForce) await charCol.deleteMany({});
  const charCount = await charCol.countDocuments();
  if (charCount === 0 || isForce) {
    if (seedData.characters && seedData.characters.length > 0) {
      await charCol.insertMany(seedData.characters);
      console.log(`✓ [3/5] Đã nạp ${seedData.characters.length} nhân vật nhập vai.`);
    }
  } else {
    console.log(`✓ [3/5] Nhân vật nhập vai đã có sẵn (${charCount} nhân vật).`);
  }

  // 4. Sáu nhóm giá trị số hóa (value_groups)
  const groupCol = db.collection("value_groups");
  if (isForce) await groupCol.deleteMany({});
  const groupCount = await groupCol.countDocuments();
  if (groupCount === 0 || isForce) {
    if (seedData.valueGroups && seedData.valueGroups.length > 0) {
      await groupCol.insertMany(seedData.valueGroups);
      console.log(`✓ [4/5] Đã nạp ${seedData.valueGroups.length} nhóm giá trị di sản.`);
    }
  } else {
    console.log(`✓ [4/5] Nhóm giá trị di sản đã có sẵn (${groupCount} nhóm).`);
  }

  // 5. Ngân hàng nhiệm vụ & câu hỏi (quests)
  const questCol = db.collection("quests");
  if (isForce) await questCol.deleteMany({});
  const questCount = await questCol.countDocuments();
  if (questCount === 0 || isForce) {
    if (seedData.quests) {
      await questCol.insertOne({
        ...seedData.quests,
        bundleKey: "main",
      });
      console.log("✓ [5/5] Đã nạp ngân hàng câu hỏi, Hội Bài Chòi, Ví Giặm & Huy hiệu.");
    }
  } else {
    console.log("✓ [5/5] Ngân hàng câu hỏi & thử thách đã có sẵn.");
  }

  console.log("\n==================================================");
  console.log("🎉 KHỞI TẠO CƠ SỞ DỮ LIỆU HOÀN TẤT THÀNH CÔNG!");
  console.log("==================================================");

  await mongoose.disconnect();
  process.exit(0);
}

runSeed().catch((err) => {
  console.error("Lỗi khi nạp dữ liệu:", err);
  process.exit(1);
});

