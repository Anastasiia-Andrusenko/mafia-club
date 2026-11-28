/**
 * Global feature flags. Toggle features from a single place.
 */

/**
 * Winter holiday season: decorations, effects, holiday event rates and the New
 * Year price note. Both days are inclusive ("YYYY-MM-DD") calendar dates in
 * `timeZone`, wherever the visitor is: it runs from 00:00 on `start` to the end
 * of `end`, and starts and expires without a redeploy.
 */
export const HOLIDAY_SEASON = {
  start: "2026-12-01",
  end: "2027-01-15",
  timeZone: "Europe/Kyiv",
} as const;

/**
 * "Shchedryk" for the holiday music button. AAC in .m4a, silence trimmed from
 * both ends, so that it loops without a gap; MP3 padding leaves an audible one.
 */
export const HOLIDAY_AUDIO_SRC: string | null = "/audio/shchedryk.m4a";

/** The sleigh crossing the sky: first appearance, then the pause between. */
export const HOLIDAY_FLYOVER = {
  firstDelayMs: 20_000,
  intervalMs: 90_000,
} as const;
