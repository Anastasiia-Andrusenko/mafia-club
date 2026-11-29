import { useSyncExternalStore } from "react";

/**
 * An on / off choice remembered in localStorage and shared by every component
 * (and tab) that reads it. The server always renders the default.
 */
export const createStoredSwitch = (key: string, defaultOn = true) => {
  const listeners = new Set<() => void>();
  // Keeps the switch working when storage is blocked (it is just not saved).
  let unsaved: string | null = null;

  const read = () => {
    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem(key);
    } catch {
      // storage blocked
    }
    const value = stored ?? unsaved;
    return value === null ? defaultOn : value !== "off";
  };

  const write = (on: boolean) => {
    const value = on ? "on" : "off";
    try {
      window.localStorage.setItem(key, value);
      unsaved = null;
    } catch {
      unsaved = value;
    }
    listeners.forEach((listener) => listener());
  };

  const subscribe = (onChange: () => void) => {
    listeners.add(onChange);
    window.addEventListener("storage", onChange); // other tabs
    return () => {
      listeners.delete(onChange);
      window.removeEventListener("storage", onChange);
    };
  };

  return function useStoredSwitch() {
    const on = useSyncExternalStore(subscribe, read, () => defaultOn);
    return [on, write] as const;
  };
};
