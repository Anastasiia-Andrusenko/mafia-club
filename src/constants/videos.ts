import type ua from "@/locales/ua.json";

/**
 * Videos of the Home showcase. Every id needs a self-hosted poster at
 * public/img/video/<id>.webp: 640x360 for landscape videos, 450x800 for Shorts.
 * The captions are keys of `video` / `homeP` in src/locales.
 */
export const HOME_VIDEOS = [
  { id: "tUHAoshTRQ0", titleKey: "videoTitle1" },
  { id: "CY4_zTEm_sk", titleKey: "videoTitle2" },
] as const;

/** A per-Short caption: any `video` key except the section's own texts. */
export type ShortCaptionKey = Exclude<
  keyof typeof ua.video,
  "title" | "lead" | "shortsTitle"
>;

type HomeShort = { id: string; captionKey: ShortCaptionKey };

export const HOME_SHORTS = [
  { id: "Lx7yYRmNnbg", captionKey: "shortBirthday" },
  { id: "QmBj6e2Imqs", captionKey: "shortKids" },
  { id: "5OwkrJU0z_A", captionKey: "shortAwayCountryside" },
  { id: "usEV5gQKz9s", captionKey: "shortKids" },
  { id: "As-DE76I5dI", captionKey: "shortOffice" },
  { id: "5mad7dTfFP8", captionKey: "shortKids" },
  { id: "tKcFCwHyPT8", captionKey: "shortNature" },
  { id: "ZVNOFJYwfzY", captionKey: "shortKids" },
  { id: "niexRU7-xy4", captionKey: "shortCountryside" },
  { id: "-NpabdM5nYM", captionKey: "shortKids" },
  { id: "aZFKhzAMnh4", captionKey: "shortBirthday" },
] as const satisfies readonly HomeShort[];
