/**
 * Global feature flags. Toggle features from a single place.
 */

/**
 * Winter holiday theme: decorations, effects and the New Year price note. Both
 * days are inclusive ("YYYY-MM-DD") and compared with the visitor's local
 * calendar date, so the theme starts and expires without a redeploy.
 */
export const HOLIDAY_SEASON = {
  start: "2026-12-01",
  end: "2027-01-15",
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
