export const runtime = "nodejs";
export const revalidate = 3600;

const BASE_URL = "https://khamphahonviet.com";

interface SitemapEntry {
  url: string;
  changeFrequency: "daily" | "weekly" | "monthly";
  priority: string;
}

const STATIC_ENTRIES: SitemapEntry[] = [
  { url: `${BASE_URL}/`, changeFrequency: "weekly", priority: "1.0" },
  { url: `${BASE_URL}/ban-do`, changeFrequency: "weekly", priority: "0.9" },
  { url: `${BASE_URL}/bao-tang`, changeFrequency: "weekly", priority: "0.9" },
  { url: `${BASE_URL}/nhiem-vu`, changeFrequency: "weekly", priority: "0.8" },
  { url: `${BASE_URL}/gioi-thieu`, changeFrequency: "monthly", priority: "0.8" },
];

function buildSitemapXml(): string {
  const lastmod = new Date().toISOString();
  const urls = STATIC_ENTRIES.map(
    (entry) =>
      `  <url>\n    <loc>${entry.url}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${entry.changeFrequency}</changefreq>\n    <priority>${entry.priority}</priority>\n  </url>`
  ).join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

function xmlHeaders(contentLength?: number): Record<string, string> {
  const headers: Record<string, string> = {
    "Content-Type": "application/xml; charset=utf-8",
    "Cache-Control": "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400",
    "X-Content-Type-Options": "nosniff",
  };
  if (typeof contentLength === "number") {
    headers["Content-Length"] = String(contentLength);
  }
  return headers;
}

export async function GET() {
  const xml = buildSitemapXml();
  return new Response(xml, {
    status: 200,
    headers: xmlHeaders(Buffer.byteLength(xml, "utf8")),
  });
}

export async function HEAD() {
  const xml = buildSitemapXml();
  return new Response(null, {
    status: 200,
    headers: xmlHeaders(Buffer.byteLength(xml, "utf8")),
  });
}

