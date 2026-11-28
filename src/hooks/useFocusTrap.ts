import { useEffect, useRef } from "react";

export const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

type Trap = { container: HTMLElement; onEscape: () => void };

// Active traps, innermost last. Only the last one reacts to the keyboard, so a
// dialog opened on top of another one takes over until it closes.
const traps: Trap[] = [];

/** Skips elements that CSS or `inert` currently take out of the tab order. */
const isReachable = (el: HTMLElement) =>
  el.getClientRects().length > 0 &&
  getComputedStyle(el).visibility !== "hidden" &&
  !el.closest("[inert]");

const handleKeyDown = (e: KeyboardEvent) => {
  const trap = traps[traps.length - 1];
  if (!trap) return;
  if (e.key === "Escape") {
    trap.onEscape();
    return;
  }
  if (e.key !== "Tab" || e.altKey || e.ctrlKey || e.metaKey) return;

  // Every Tab is moved by hand: focus can never slip past either end, and
  // links stay in the cycle in browsers that skip them by default.
  e.preventDefault();
  const items = Array.from(
    trap.container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
  ).filter(isReachable);
  if (!items.length) return;

  const current = items.indexOf(document.activeElement as HTMLElement);
  const step = e.shiftKey ? -1 : 1;
  // Focus outside the list: start from the matching end.
  const next =
    current === -1
      ? e.shiftKey
        ? items.length - 1
        : 0
      : (current + step + items.length) % items.length;
  items[next].focus();
};

/**
 * Keeps Tab / Shift+Tab cycling inside `container` while it is non-null, and
 * reports Escape to `onEscape`.
 */
export const useFocusTrap = (
  container: HTMLElement | null,
  onEscape?: () => void,
) => {
  const escapeRef = useRef(onEscape);

  useEffect(() => {
    escapeRef.current = onEscape;
  });

  useEffect(() => {
    if (!container) return;
    const trap: Trap = { container, onEscape: () => escapeRef.current?.() };
    traps.push(trap);
    // Capture phase: runs before the modals' own Escape listeners can change
    // which trap is on top.
    if (traps.length === 1) {
      document.addEventListener("keydown", handleKeyDown, true);
    }
    return () => {
      traps.splice(traps.indexOf(trap), 1);
      if (!traps.length) {
        document.removeEventListener("keydown", handleKeyDown, true);
      }
    };
  }, [container]);
};
