export const SAMPLE_HERITAGE_VIDEO_URL =
  "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4";


export type HeritageVideoSource =
  | { kind: "youtube"; src: string }
  | { kind: "file"; src: string };

export function getHeritageVideoSource(value?: string): HeritageVideoSource | null {
  if (!value?.trim()) return null;

  const input = value.trim();
  if ((input.startsWith("/videos/") || input.startsWith("/uploads/")) && !input.includes("..")) {
    return { kind: "file", src: input };
  }

  try {
    const url = new URL(input);
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;

    const host = url.hostname.toLowerCase();
    if (host === "youtu.be") {
      const id = url.pathname.split("/").filter(Boolean)[0];
      return id ? { kind: "youtube", src: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}` } : null;
    }

    if (host === "youtube.com" || host.endsWith(".youtube.com")) {
      const segments = url.pathname.split("/").filter(Boolean);
      const id = url.searchParams.get("v") ||
        (segments[0] === "embed" || segments[0] === "shorts" ? segments[1] : null);
      return id ? { kind: "youtube", src: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}` } : null;
    }

    if (/\.(mp4|webm|ogg|mov|m4v)$/i.test(url.pathname)) {
      return { kind: "file", src: url.toString() };
    }
  } catch {
    return null;
  }

  return null;
}
