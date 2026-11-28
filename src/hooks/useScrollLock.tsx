import { useEffect } from "react";

// How many callers currently want the page locked. Locks can overlap (the lead
// form opens on top of the mobile drawer) and be released in either order.
let holders = 0;

const setPageOverflow = (value: "hidden" | "") => {
  document.documentElement.style.overflow = value;
  document.body.style.overflow = value;
};

/** Locks page scrolling while `lock` is true; the last release unlocks it. */
export const useScrollLock = (lock: boolean) => {
  useEffect(() => {
    if (!lock) return;
    holders += 1;
    setPageOverflow("hidden");
    return () => {
      holders -= 1;
      if (holders === 0) setPageOverflow("");
    };
  }, [lock]);
};
