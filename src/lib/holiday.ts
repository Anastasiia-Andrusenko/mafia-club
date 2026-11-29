import { HOLIDAY_SEASON } from "@/config/features";

/** Window event that silences the holiday music (e.g. a video starts). */
export const PAUSE_MUSIC_EVENT = "mdc:pause-music";

const createDateFormat = (timeZone: string) =>
  new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });

let seasonDateFormat: Intl.DateTimeFormat | undefined;

const getSeasonDateFormat = () => {
  if (!seasonDateFormat) {
    try {
      seasonDateFormat = createDateFormat(HOLIDAY_SEASON.timeZone);
    } catch {
      // Browsers older than the 2022 rename only know the previous spelling.
      seasonDateFormat = createDateFormat("Europe/Kiev");
    }
  }
  return seasonDateFormat;
};

/** The calendar date in Kyiv at that moment, as "YYYY-MM-DD". */
const toSeasonDate = (moment: Date): string => {
  const parts = getSeasonDateFormat().formatToParts(moment);
  const part = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((item) => item.type === type)?.value;
  return `${part("year")}-${part("month")}-${part("day")}`;
};

/** True while the date in Kyiv falls inside HOLIDAY_SEASON. */
export const isHolidaySeason = (now: Date): boolean => {
  // ISO dates compare correctly as plain strings.
  const today = toSeasonDate(now);
  return today >= HOLIDAY_SEASON.start && today <= HOLIDAY_SEASON.end;
};

/** "2026-12-01" -> "01.12.26" */
export const formatShortDate = (isoDate: string): string => {
  const [year, month, day] = isoDate.split("-");
  return `${day}.${month}.${year.slice(2)}`;
};
