import crypto from "crypto";
import fs from "fs/promises";
import path from "path";
import sharp from "sharp";
import mongoose from "mongoose";

function loadEnv(envPath) {
  return fs.readFile(envPath, "utf8").then((raw) => {
    for (const line of raw.split("\n")) {
      const m = line.match(/^([^#=]+)=(.*)$/);
      if (m && !process.env[m[1].trim()]) {
        process.env[m[1].trim()] = m[2].trim().replace(/^["']|["']$/g, "");
      }
    }
  });
}

function hmac(key, data) {
  return crypto.createHmac("sha256", key).update(data, "utf8").digest();
}

function sha256Hex(data) {
  return crypto.createHash("sha256").update(data).digest("hex");
}

async function uploadToR2(objectKey, buffer, contentType) {
  const endpoint = (process.env.R2_ENDPOINT || "").replace(/\/+$/, "");
  const accessKey = process.env.R2_ACCESS_KEY_ID || "";
  const secretKey = process.env.R2_SECRET_ACCESS_KEY || "";
  const bucket = process.env.R2_BUCKET || "";
  const publicBase = (process.env.R2_PUBLIC_URL || "").replace(/\/+$/, "");

  const targetUrl = new URL(`${endpoint}/${bucket}/${objectKey}`);
  const now = new Date();
  const amzDate = now.toISOString().replace(/[:-]|\.\d{3}/g, "");
  const dateStamp = amzDate.slice(0, 8);
  const payloadHash = sha256Hex(buffer);
  const cacheControl = "public, max-age=31536000, immutable";

  const signHeadersMap = {
    "cache-control": cacheControl,
    "content-type": contentType,
    host: targetUrl.host,
    "x-amz-content-sha256": payloadHash,
    "x-amz-date": amzDate,
  };

  const sortedKeys = Object.keys(signHeadersMap).sort();
  const signedHeaders = sortedKeys.join(";");
  const canonicalHeaders = sortedKeys
    .map((k) => `${k}:${signHeadersMap[k].trim()}\n`)
    .join("");

  const canonicalRequest = [
    "PUT",
    targetUrl.pathname,
    "",
    canonicalHeaders,
    signedHeaders,
    payloadHash,
  ].join("\n");

  const credentialScope = `${dateStamp}/auto/s3/aws4_request`;
  const stringToSign = [
    "AWS4-HMAC-SHA256",
    amzDate,
    credentialScope,
    sha256Hex(canonicalRequest),
  ].join("\n");

  const kDate = hmac(`AWS4${secretKey}`, dateStamp);
  const kRegion = hmac(kDate, "auto");
  const kService = hmac(kRegion, "s3");
  const kSigning = hmac(kService, "aws4_request");
  const signature = crypto
    .createHmac("sha256", kSigning)
    .update(stringToSign, "utf8")
    .digest("hex");

  const authorization = `AWS4-HMAC-SHA256 Credential=${accessKey}/${credentialScope}, SignedHeaders=${signedHeaders}, Signature=${signature}`;

  const res = await fetch(targetUrl.toString(), {
    method: "PUT",
    headers: {
      ...signHeadersMap,
      Authorization: authorization,
      "Content-Length": String(buffer.byteLength),
    },
    body: new Uint8Array(buffer),
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`R2 upload failed for ${objectKey} (${res.status}): ${text.slice(0, 200)}`);
  }

  return `${publicBase}/${objectKey}`;
}

function replaceStringsDeep(value, map) {
  if (typeof value === "string") {
    return map[value] ?? value;
  }
  if (Array.isArray(value)) {
    let changed = false;
    const next = value.map((item) => {
      const updated = replaceStringsDeep(item, map);
      if (updated !== item) changed = true;
      return updated;
    });
    return changed ? next : value;
  }
  if (value && typeof value === "object" && !(value instanceof Date) && !value._bsontype) {
    let changed = false;
    const next = {};
    for (const [k, v] of Object.entries(value)) {
      const updated = replaceStringsDeep(v, map);
      if (updated !== v) changed = true;
      next[k] = updated;
    }
    return changed ? next : value;
  }
  return value;
}

async function main() {
  const rootDir = "/home/prod/honviet3d";
  await loadEnv(path.join(rootDir, ".env"));

  const prefix = (process.env.R2_KEY_PREFIX || "honviet3d").replace(/^\/+|\/+$/g, "");
  const landmarksDir = path.join(rootDir, "public", "images", "landmarks");
  const files = (await fs.readdir(landmarksDir)).sort();

  const urlMap = {};
  let totalOrig = 0;
  let totalWebp = 0;

  for (const file of files) {
    const ext = path.extname(file).toLowerCase();
    if (![".jpg", ".jpeg", ".png", ".webp"].includes(ext)) continue;

    const fullPath = path.join(landmarksDir, file);
    const origBuf = await fs.readFile(fullPath);
    const stem = path.basename(file, ext);

    const webpBuf = await sharp(origBuf)
      .rotate()
      .resize({ width: 1920, height: 1920, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 82, effort: 5 })
      .toBuffer();

    const objectKey = `${prefix}/images/landmarks/${stem}.webp`;
    const cdnUrl = await uploadToR2(objectKey, webpBuf, "image/webp");

    // Verify CDN serves it live with HTTP 200
    const check = await fetch(cdnUrl, { method: "HEAD" });
    if (!check.ok) {
      throw new Error(`CDN HEAD check failed for ${cdnUrl}: HTTP ${check.status}`);
    }

    totalOrig += origBuf.byteLength;
    totalWebp += webpBuf.byteLength;
    urlMap[`/images/landmarks/${file}`] = cdnUrl;
    console.log(
      `OK ${file}: ${(origBuf.byteLength / 1024).toFixed(0)}KB -> ${(webpBuf.byteLength / 1024).toFixed(0)}KB => ${cdnUrl} (HTTP ${check.status})`
    );
  }

  console.log(
    `\nTotal: ${(totalOrig / 1024 / 1024).toFixed(2)} MB -> ${(totalWebp / 1024 / 1024).toFixed(2)} MB (saved ${(((totalOrig - totalWebp) / totalOrig) * 100).toFixed(1)}%)`
  );

  // Update MongoDB
  await mongoose.connect(process.env.MONGODB_URI);
  const cols = await mongoose.connection.db.listCollections().toArray();
  let updatedDocs = 0;
  for (const colInfo of cols) {
    const col = mongoose.connection.db.collection(colInfo.name);
    const docs = await col.find({}).toArray();
    for (const doc of docs) {
      const updated = replaceStringsDeep(doc, urlMap);
      if (updated !== doc) {
        const { _id, ...rest } = updated;
        await col.replaceOne({ _id }, rest);
        updatedDocs++;
        console.log(`DB updated: ${colInfo.name} (${doc.id || doc._id})`);
      }
    }
  }
  await mongoose.disconnect();
  console.log(`\nMongoDB documents updated: ${updatedDocs}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

