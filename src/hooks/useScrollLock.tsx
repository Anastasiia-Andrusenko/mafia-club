import { useEffect, useSyncExternalStore } from "react";

// How many callers currently want the page locked. Locks can overlap (the lead
// form opens on top of the mobile drawer) and be released in either order.
let holders = 0;
// Holders that also cover the floating controls (every dialog; not the menu).
let covering = 0;

const listeners = new Set<() => void>();

const subscribe = (onChange: () => void) => {
  listeners.add(onChange);
  return () => {
    listeners.delete(onChange);
  };
};

/** True while a dialog or the mobile menu holds the page lock. */
export const useIsPageLocked = () =>
  useSyncExternalStore(
    subscribe,
    () => holders > 0,
    () => false,
  );

/** True while a dialog lies over the floating controls. */
export const useAreControlsCovered = () =>
  useSyncExternalStore(
    subscribe,
    () => covering > 0,
    () => false,
  );

const setPageOverflow = (value: "hidden" | "") => {
  document.documentElement.style.overflow = value;
  document.body.style.overflow = value;
};

/**
 * Locks page scrolling while `lock` is true; the last release unlocks it. Pass
 * `coversControls: false` for an overlay the floating controls stay above.
 */
export const useScrollLock = (lock: boolean, coversControls = true) => {
  useEffect(() => {
    if (!lock) return;
    holders += 1;
    if (coversControls) covering += 1;
    setPageOverflow("hidden");
    listeners.forEach((listener) => listener());
    return () => {
      holders -= 1;
      if (coversControls) covering -= 1;
      if (holders === 0) setPageOverflow("");
      listeners.forEach((listener) => listener());
    };
  }, [lock, coversControls]);
};
