/**
 * Cloudinary Image Optimization Helper for Saheb World
 * 
 * - Safely applies f_auto,q_auto only to HTTPS Cloudinary image URLs.
 * - Never alters audio, video (.mp4), data: URLs, or non-Cloudinary links.
 * - Preserves version stamps (v123456) and public IDs intact.
 * - Never double-applies transformations.
 */

export function optimizeCloudinaryImageUrl(rawUrl: string | undefined | null): string {
  if (!rawUrl || typeof rawUrl !== 'string') return '';
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';

  // Only apply to HTTPS Cloudinary image URLs
  if (!/^https:\/\/res\.cloudinary\.com\//i.test(trimmed)) {
    return trimmed;
  }

  // Do not modify audio or video resource paths
  if (/\/video\/upload\//i.test(trimmed) || /\/raw\/upload\//i.test(trimmed)) {
    return trimmed;
  }

  // Must contain /upload/
  const uploadMatch = trimmed.match(/(\/upload\/)(.*)$/i);
  if (!uploadMatch || uploadMatch.index === undefined) {
    return trimmed;
  }

  const prefix = trimmed.slice(0, uploadMatch.index + uploadMatch[1].length);
  const remainder = uploadMatch[2];

  // If already contains f_auto or q_auto right after /upload/, do not double-apply
  if (/^(?:f_auto|q_auto)/i.test(remainder)) {
    return trimmed;
  }

  return `${prefix}f_auto,q_auto/${remainder}`;
}

export function getRawCloudinaryUrl(url: string | undefined | null): string {
  if (!url || typeof url !== 'string') return '';
  return url.replace(/\/upload\/(?:f_auto,q_auto|q_auto,f_auto)\//i, '/upload/');
}
