const VIDEO_EXTENSIONS = /\.(mp4|webm|mov|m4v|ogv|ogg)(?:[?#].*)?$/i;

/**
 * Determines whether a media URL points to a video (Cloudinary video upload,
 * video data URI, or common video file extension).
 */
export function isVideoUrl(url?: string | null): boolean {
  if (!url || typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (/^data:video\//i.test(trimmed)) return true;
  if (/\/video\/upload\//i.test(trimmed)) return true;
  return VIDEO_EXTENSIONS.test(trimmed);
}
