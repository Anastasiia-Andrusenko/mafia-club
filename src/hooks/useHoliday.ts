import { useSyncExternalStore } from "react";
import { createStoredSwitch } from "@/hooks/createStoredSwitch";
import {
  useAreControlsCovered,
  useIsPageLocked,
} from "@/hooks/useScrollLock";
import { isHolidaySeason } from "@/lib/holiday";

// Every value below depends on the browser (clock, OS setting, localStorage).
// useSyncExternalStore renders the "server" value during hydration and only
// then switches to the real one, so the static HTML always matches.

// ------------------------------------------------------------------ season

const PREVIEW_KEY = "mdc:holiday-preview";

// Local review only, compiled out of production builds: open any page of
// `next dev` with ?holiday=on (or off) to override the date for this tab.
const devPreview = (): boolean | null => {
  if (process.env.NODE_ENV === "production") return null;
  const param = new URLSearchParams(window.location.search).get("holiday");
  if (param === "on" || param === "off") {
    window.sessionStorage.setItem(PREVIEW_KEY, param);
  }
  const stored = window.sessionStorage.getItem(PREVIEW_KEY);
  return stored ? stored === "on" : null;
};

const getSeason = () => devPreview() ?? isHolidaySeason(new Date());

// A tab left open across the first or last day catches up when revisited.
const subscribeSeason = (onChange: () => void) => {
  document.addEventListener("visibilitychange", onChange);
  return () => document.removeEventListener("visibilitychange", onChange);
};

export const useHolidaySeason = (): boolean =>
  useSyncExternalStore(subscribeSeason, getSeason, () => false);

// ----------------------------------------------------------------- effects

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

const subscribeReducedMotion = (onChange: () => void) => {
  const mql = window.matchMedia(REDUCED_MOTION_QUERY);
  mql.addEventListener("change", onChange);
  return () => mql.removeEventListener("change", onChange);
};

const getReducedMotion = () => window.matchMedia(REDUCED_MOTION_QUERY).matches;

/** The visitor's master switch for all holiday decorations. */
const useDecorSwitch = createStoredSwitch("mdc:holiday-decor");

/**
 * Whether the candle is lit, which also dims the page to candlelight. Off until
 * the visitor lights it: nobody lands on a darkened site.
 */
export const useCandleSwitch = createStoredSwitch("mdc:holiday-candle", false);

/**
 * What the holiday theme may show right now:
 * - `decorate`: ornaments (in season and not switched off);
 * - `animate`: motion on top of that. Never with prefers-reduced-motion, and
 *   paused while a dialog or the mobile menu covers the page;
 * - `animateControls`: the same for the floating controls, which stay in view
 *   over the mobile menu and only pause under a dialog.
 * The price note is not a decoration: it only looks at the season.
 */
export const useHolidayEffects = () => {
  const inSeason = useHolidaySeason();
  const [enabled, setEnabled] = useDecorSwitch();
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    () => true,
  );
  const pageLocked = useIsPageLocked();
  const controlsCovered = useAreControlsCovered();
  const decorate = inSeason && enabled;
  const motionAllowed = decorate && !prefersReducedMotion;

  return {
    inSeason,
    enabled,
    setEnabled,
    decorate,
    animate: motionAllowed && !pageLocked,
    animateControls: motionAllowed && !controlsCovered,
  };
};
