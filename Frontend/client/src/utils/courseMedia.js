export function getYouTubeEmbedUrl(link) {
  if (!link?.trim()) return null;

  try {
    const url = new URL(/^https?:\/\//i.test(link) ? link.trim() : `https://${link.trim()}`);

    if (url.hostname.includes("youtube.com")) {
      const videoId = url.searchParams.get("v");
      if (videoId) return `https://www.youtube.com/embed/${videoId}`;
    }

    if (url.hostname === "youtu.be" && url.pathname.length > 1) {
      return `https://www.youtube.com/embed/${url.pathname.slice(1)}`;
    }
  } catch {
    return null;
  }

  return null;
}

export function hasCourseMedia(course) {
  if (course?.mediaType === "upload" && course?.videoFile) return true;
  if (course?.link?.trim()) return true;
  return false;
}

export function getUploadedVideoUrl(videoFile) {
  if (!videoFile) return null;
  return videoFile.startsWith("http") ? videoFile : videoFile;
}
