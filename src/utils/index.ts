export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}

export function truncate(str: string, n: number): string {
  return str.length > n ? `${str.slice(0, n - 1)}…` : str;
}

const FALLBACK_BLOG_IMAGE =
  "https://images.unsplash.com/photo-1445205170230-053b83016050?w=1200&auto=format&fit=crop&q=85";

export function blogImage(images: string[], index: number): string {
  return images[index] || images[0] || FALLBACK_BLOG_IMAGE;
}

/**
 * Returns a smaller, modern-format version of a Cloudinary image.
 *
 * Adds `f_auto,q_auto,c_limit,w_<width>` so Cloudinary serves WebP/AVIF at
 * automatic quality, never wider than `width` pixels (it never upscales).
 * Uploaded photos are often 2-5 MB; this usually cuts them by 80-95% with no
 * visible difference. The resizing happens on Cloudinary's CDN, so it costs
 * no Vercel CPU or image-optimization quota.
 *
 * Non-Cloudinary URLs, videos, and URLs that already carry their own
 * transformation are returned unchanged.
 */
export function optimizeImage(url: string | undefined | null, width: number): string {
  if (!url) return "";

  const marker = "/image/upload/";
  const at = url.indexOf(marker);
  if (!url.includes("res.cloudinary.com") || at === -1) return url;

  const before = url.slice(0, at + marker.length);
  const after = url.slice(at + marker.length);
  const firstSegment = after.split("/")[0];

  // Leave URLs that already have transformations (e.g. "c_fill,w_400").
  if (/^[a-z]{1,3}_[^/]+$/.test(firstSegment) && !/^v\d+$/.test(firstSegment)) {
    return url;
  }

  return `${before}f_auto,q_auto,c_limit,w_${Math.round(width)}/${after}`;
}

const VIDEO_MARKER = "/video/upload/";

function splitCloudinaryVideo(url: string) {
  const at = url.indexOf(VIDEO_MARKER);
  if (!url.includes("res.cloudinary.com") || at === -1) return null;
  const after = url.slice(at + VIDEO_MARKER.length);
  const firstSegment = after.split("/")[0];
  // Skip URLs that already carry their own transformation.
  if (/^[a-z]{1,3}_[^/]+$/.test(firstSegment) && !/^v\d+$/.test(firstSegment)) return null;
  return { before: url.slice(0, at + VIDEO_MARKER.length), after };
}

/** Cloudinary video at automatic quality (about a third smaller, same look). */
export function optimizeVideo(url: string): string {
  const parts = splitCloudinaryVideo(url);
  return parts ? `${parts.before}q_auto/${parts.after}` : url;
}

/** A still frame of a Cloudinary video, used as its poster before playback. */
export function videoPoster(url: string, width = 800): string | undefined {
  const parts = splitCloudinaryVideo(url);
  if (!parts) return undefined;
  const still = parts.after.replace(/\.[a-z0-9]+$/i, ".jpg");
  return `${parts.before}so_1,f_jpg,q_auto,w_${Math.round(width)}/${still}`;
}
