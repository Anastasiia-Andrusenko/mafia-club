import { PAUSE_MUSIC_EVENT } from "@/lib/holiday";

export const YOUTUBE_EMBED_ORIGIN = "https://www.youtube-nocookie.com";

/** Window event telling inline players to pause: another video is starting. */
export const PAUSE_VIDEOS_EVENT = "mdc:pause-videos";

/** `enablejsapi` lets the page pause the player (see `pauseYouTubeFrame`). */
export const youTubeEmbedSrc = (videoId: string) =>
  `${YOUTUBE_EMBED_ORIGIN}/embed/${videoId}?autoplay=1&rel=0&playsinline=1&enablejsapi=1`;

/** Self-hosted poster, so nothing is requested from YouTube before a click. */
export const youTubePoster = (videoId: string) => `/img/video/${videoId}.webp`;

/** Call right before starting a video: one soundtrack at a time. */
export const silenceOtherPlayback = () => {
  window.dispatchEvent(new Event(PAUSE_MUSIC_EVENT));
  window.dispatchEvent(new Event(PAUSE_VIDEOS_EVENT));
};

/** The player's postMessage protocol; no YouTube script is needed for it. */
export const pauseYouTubeFrame = (frame: HTMLIFrameElement | null) => {
  frame?.contentWindow?.postMessage(
    JSON.stringify({ event: "command", func: "pauseVideo", args: [] }),
    YOUTUBE_EMBED_ORIGIN,
  );
};

let preconnected = false;

/** Opens the connection to the player origin a moment before the click. */
export const warmUpYouTube = () => {
  if (preconnected || typeof document === "undefined") return;
  preconnected = true;
  const link = document.createElement("link");
  link.rel = "preconnect";
  link.href = YOUTUBE_EMBED_ORIGIN;
  document.head.appendChild(link);
};
