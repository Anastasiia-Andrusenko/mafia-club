/**
 * Videos of the Home showcase. Every id needs a self-hosted poster at
 * public/img/video/<id>.webp: 640x360 for landscape videos, 450x800 for Shorts.
 * The captions are keys of `video` / `homeP` in src/locales.
 */
export const HOME_VIDEOS = [
  { id: "tUHAoshTRQ0", titleKey: "videoTitle1" },
  { id: "CY4_zTEm_sk", titleKey: "videoTitle2" },
] as const;

export const HOME_SHORTS = [
  { id: "cAxAoo8pAdE", captionKey: "shortGame" },
  { id: "QmBj6e2Imqs", captionKey: "shortKids" },
  { id: "5OwkrJU0z_A", captionKey: "shortGame" },
  { id: "usEV5gQKz9s", captionKey: "shortKids" },
  { id: "As-DE76I5dI", captionKey: "shortGame" },
  { id: "5mad7dTfFP8", captionKey: "shortKids" },
  { id: "tKcFCwHyPT8", captionKey: "shortAtmosphere" },
  { id: "ZVNOFJYwfzY", captionKey: "shortKids" },
  { id: "-NpabdM5nYM", captionKey: "shortAtmosphere" },
  { id: "niexRU7-xy4", captionKey: "shortAtmosphere" },
  { id: "aZFKhzAMnh4", captionKey: "shortAtmosphere" },
] as const;
