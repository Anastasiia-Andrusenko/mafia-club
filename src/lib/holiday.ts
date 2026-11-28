import { HOLIDAY_SEASON } from "@/config/features";

/** Window event that silences the holiday music (e.g. a video starts). */
export const PAUSE_MUSIC_EVENT = "mdc:pause-music";

const pad = (value: number) => String(value).padStart(2, "0");

/** True while the visitor's local date falls inside HOLIDAY_SEASON. */
export const isHolidaySeason = (now: Date): boolean => {
  // ISO dates compare correctly as plain strings.
  const today = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  return today >= HOLIDAY_SEASON.start && today <= HOLIDAY_SEASON.end;
};

/** "2026-12-01" -> "01.12.26" */
export const formatShortDate = (isoDate: string): string => {
  const [year, month, day] = isoDate.split("-");
  return `${day}.${month}.${year.slice(2)}`;
};
