import { escapeMarkdown } from "@/lib/telegram";

/**
 * First-party traffic attribution for lead / order notifications.
 *
 * Model: "last non-direct touch", kept for 30 days.
 *   - Each full page load is an entry. An entry WITH a source signal
 *     (gclid / gbraid / wbraid / fbclid / utm_* / an external referrer)
 *     replaces the stored touch.
 *   - An entry WITHOUT a signal (typed URL, bookmark, internal reload) keeps
 *     the stored touch while it is younger than 30 days; otherwise it is
 *     recorded as a direct visit.
 *   - Client-side navigations are not entries: capture runs once per load.
 *
 * Storage: localStorage, falling back to memory when storage is blocked, so a
 * submission in the same tab still carries its source. Nothing here ever
 * throws into the caller.
 */

const STORAGE_KEY = "md_attribution";
const TTL_MS = 30 * 24 * 60 * 60 * 1000;
const MAX_VALUE_LENGTH = 300;
/** Telegram's hard limit for one message. */
const TELEGRAM_MAX_LENGTH = 4096;

const CLICK_ID_KEYS = ["gclid", "gbraid", "wbraid", "fbclid"] as const;
const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
] as const;
const PARAM_KEYS = [...UTM_KEYS, ...CLICK_ID_KEYS] as const;

type ParamKey = (typeof PARAM_KEYS)[number];

export type AttributionTouch = {
  v: 1;
  /** ms timestamp of the entry this touch was captured on */
  capturedAt: number;
  /** full landing URL of that entry (clipped) */
  landingUrl: string;
  /** external document.referrer, "" when none / same site */
  referrer: string;
  params: Partial<Record<ParamKey, string>>;
};

let captured = false;
let currentTouch: AttributionTouch | null = null;

/**
 * Single-line, length-limited value. Cuts by code point (never through an
 * emoji's surrogate pair) and turns control characters (NUL, CR/LF, ...) that
 * a decoded utm_* value may contain into spaces.
 */
const clip = (value: string): string =>
  Array.from(value.replace(/[\u0000-\u001F\u007F]+/g, " "))
    .slice(0, MAX_VALUE_LENGTH)
    .join("");
const bareHost = (host: string) => host.toLowerCase().replace(/^www\./, "");

const isTouch = (value: unknown): value is AttributionTouch => {
  if (!value || typeof value !== "object") return false;
  const t = value as Partial<AttributionTouch>;
  return (
    t.v === 1 &&
    typeof t.capturedAt === "number" &&
    typeof t.landingUrl === "string" &&
    typeof t.referrer === "string" &&
    !!t.params &&
    typeof t.params === "object"
  );
};

const readStored = (now: number): AttributionTouch | null => {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!isTouch(parsed) || now - parsed.capturedAt > TTL_MS) {
      window.localStorage.removeItem(STORAGE_KEY);
      return null;
    }
    // Keep only known string params from storage (it may be tampered with).
    const params: AttributionTouch["params"] = {};
    PARAM_KEYS.forEach((key) => {
      const value = parsed.params[key];
      if (typeof value === "string" && value) params[key] = clip(value);
    });
    return {
      v: 1,
      capturedAt: parsed.capturedAt,
      landingUrl: clip(parsed.landingUrl),
      referrer: clip(parsed.referrer),
      params,
    };
  } catch {
    return null;
  }
};

const writeStored = (touch: AttributionTouch) => {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(touch));
  } catch {
    // Storage blocked / full: the in-memory copy still serves this tab.
  }
};

const externalReferrer = (): string => {
  try {
    const ref = document.referrer;
    if (!ref) return "";
    const refUrl = new URL(ref);
    if (bareHost(refUrl.host) === bareHost(window.location.host)) return "";
    return clip(ref);
  } catch {
    return "";
  }
};

/** Records the current entry. Safe to call repeatedly; runs once per load. */
export const captureAttribution = (): void => {
  if (captured || typeof window === "undefined") return;
  captured = true;

  try {
    const now = Date.now();
    const url = new URL(window.location.href);
    const params: AttributionTouch["params"] = {};
    PARAM_KEYS.forEach((key) => {
      const value = url.searchParams.get(key)?.trim();
      if (value) params[key] = clip(value);
    });
    const referrer = externalReferrer();
    const hasSignal = Object.keys(params).length > 0 || referrer !== "";

    const stored = readStored(now);
    if (!hasSignal && stored) {
      currentTouch = stored;
      return;
    }

    currentTouch = {
      v: 1,
      capturedAt: now,
      landingUrl: clip(url.href),
      referrer,
      params,
    };
    writeStored(currentTouch);
  } catch {
    currentTouch = null;
  }
};

export const getAttribution = (): AttributionTouch | null => {
  captureAttribution();
  return currentTouch;
};

// ---------------------------------------------------------------------------
// Human-readable formatting
// ---------------------------------------------------------------------------

const SEARCH_ENGINES = /(^|\.)(google|bing|yahoo|duckduckgo|yandex|ecosia|baidu)\./;
const SOCIAL =
  /(^|\.)(facebook|fb|instagram|t\.me|telegram|youtube|youtu\.be|tiktok|linkedin|twitter|x\.com|threads|viber)/;

const referrerHost = (referrer: string): string => {
  try {
    return bareHost(new URL(referrer).host);
  } catch {
    return referrer;
  }
};

/** One-line channel description, e.g. "Google Ads" or "Органічний пошук (google.com)". */
export const describeSource = (touch: AttributionTouch | null): string => {
  if (!touch) return "невідомо (немає даних)";
  const { params, referrer } = touch;
  if (params.gclid || params.gbraid || params.wbraid) return "Google Ads";
  if (params.utm_source) {
    return [params.utm_source, params.utm_medium].filter(Boolean).join(" / ");
  }
  if (params.fbclid) return "Facebook / Instagram";
  if (referrer) {
    const host = referrerHost(referrer);
    if (SEARCH_ENGINES.test(host)) return `Органічний пошук (${host})`;
    if (SOCIAL.test(host)) return `Соцмережа (${host})`;
    return `Перехід з сайту (${host})`;
  }
  return "Прямий захід";
};

/** Landing URL without our own origin, e.g. "/services/kids?gclid=...". */
const landingPath = (landingUrl: string): string => {
  try {
    const url = new URL(landingUrl);
    return `${url.pathname}${url.search}`;
  } catch {
    return landingUrl;
  }
};

const formatKyivTime = (ms: number): string => {
  const options: Intl.DateTimeFormatOptions = {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  };
  // Older ICU builds only know the legacy "Europe/Kiev" id.
  for (const timeZone of ["Europe/Kyiv", "Europe/Kiev"]) {
    try {
      return new Intl.DateTimeFormat("uk-UA", { ...options, timeZone }).format(
        ms,
      );
    } catch {
      // try the next id
    }
  }
  return new Date(ms).toISOString();
};

const currentPagePath = (): string => {
  try {
    return window.location.pathname;
  } catch {
    return "";
  }
};

type Line = { icon: string; label: string; value: string };

const attributionLines = (touch: AttributionTouch | null): Line[] => {
  const lines: Line[] = [
    { icon: "📊", label: "Джерело", value: describeSource(touch) },
  ];
  if (touch) {
    PARAM_KEYS.forEach((key) => {
      const value = touch.params[key];
      if (value) lines.push({ icon: "🏷️", label: key, value });
    });
    if (touch.referrer) {
      lines.push({ icon: "↩️", label: "Реферер", value: touch.referrer });
    }
    lines.push({
      icon: "🛬",
      label: "Сторінка входу",
      value: landingPath(touch.landingUrl),
    });
    lines.push({
      icon: "🕒",
      label: "Візит із джерела",
      value: formatKyivTime(touch.capturedAt),
    });
  }
  const page = currentPagePath();
  if (page) lines.push({ icon: "📄", label: "Сторінка заявки", value: page });
  return lines;
};

/** Plain-text source block (for e-mail templates / logs). */
export const formatAttributionPlain = (): string => {
  try {
    return attributionLines(getAttribution())
      .map((l) => `${l.label}: ${l.value}`)
      .join("\n");
  } catch {
    return "";
  }
};

/**
 * Appends a MarkdownV2 "source" block to a Telegram message. Falls back to a
 * one-line source, then to the bare message, so the result always stays under
 * Telegram's length limit and the lead is never rejected because of it.
 */
export const appendAttributionToTelegram = (message: string): string => {
  try {
    const lines = attributionLines(getAttribution());
    const render = (subset: Line[]) =>
      `${message}\n\n${subset
        .map((l) => `${l.icon} *${escapeMarkdown(l.label)}:* ${escapeMarkdown(l.value)}`)
        .join("\n")}`;

    const full = render(lines);
    if (full.length <= TELEGRAM_MAX_LENGTH) return full;
    const short = render(lines.slice(0, 1));
    if (short.length <= TELEGRAM_MAX_LENGTH) return short;
  } catch {
    // fall through
  }
  return message;
};
