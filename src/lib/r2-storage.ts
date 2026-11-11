import crypto from "crypto";

export interface R2UploadResult {
  url: string;
  key: string;
}

function hmac(key: crypto.BinaryLike, data: string): Buffer {
  return crypto.createHmac("sha256", key).update(data, "utf8").digest();
}

function sha256Hex(data: Buffer | string): string {
  return crypto.createHash("sha256").update(data).digest("hex");
}

export function isR2Configured(): boolean {
  return Boolean(
    process.env.R2_ENDPOINT &&
      process.env.R2_ACCESS_KEY_ID &&
      process.env.R2_SECRET_ACCESS_KEY &&
      process.env.R2_BUCKET &&
      process.env.R2_PUBLIC_URL
  );
}

/**
 * Tải trực tiếp Buffer lên Cloudflare R2 bằng chuẩn chữ ký AWS Signature V4 thuần Node crypto
 * (không cần cài gói SDK nặng và không ghi bất kỳ tệp tạm nào ra ổ cứng VPS).
 */
export async function uploadBufferToR2(params: {
  buffer: Buffer;
  folder: "images" | "audio" | "videos";
  fileName: string;
  contentType: string;
}): Promise<R2UploadResult> {
  const endpoint = (process.env.R2_ENDPOINT || "").replace(/\/+$/, "");
  const accessKey = process.env.R2_ACCESS_KEY_ID || "";
  const secretKey = process.env.R2_SECRET_ACCESS_KEY || "";
  const bucket = process.env.R2_BUCKET || "";
  const publicBase = (process.env.R2_PUBLIC_URL || "").replace(/\/+$/, "");
  const prefix = (process.env.R2_KEY_PREFIX || "honviet3d").replace(/^\/+|\/+$/g, "");

  if (!endpoint || !accessKey || !secretKey || !bucket || !publicBase) {
    throw new Error("Chưa cấu hình đầy đủ biến môi trường Cloudflare R2");
  }

  const objectKey = `${prefix}/${params.folder}/${params.fileName}`;
  const targetUrl = new URL(`${endpoint}/${bucket}/${objectKey}`);

  const now = new Date();
  const amzDate = now.toISOString().replace(/[:-]|\.\d{3}/g, "");
  const dateStamp = amzDate.slice(0, 8);
  const payloadHash = sha256Hex(params.buffer);
  const cacheControl = "public, max-age=31536000, immutable";

  const signHeadersMap: Record<string, string> = {
    "cache-control": cacheControl,
    "content-type": params.contentType,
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

  const response = await fetch(targetUrl.toString(), {
    method: "PUT",
    headers: {
      ...signHeadersMap,
      Authorization: authorization,
      "Content-Length": String(params.buffer.byteLength),
    },
    body: new Uint8Array(params.buffer),
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => "");
    throw new Error(`Tải lên Cloudflare R2 thất bại (${response.status}): ${errText.slice(0, 180)}`);
  }

  return {
    key: objectKey,
    url: `${publicBase}/${objectKey}`,
  };
}

