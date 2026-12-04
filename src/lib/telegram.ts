/**
 * Replaces lone UTF-16 surrogates (e.g. half of an emoji cut by a length
 * limit) with U+FFFD. The Bot API requires UTF-8, and a lone surrogate has no
 * UTF-8 encoding.
 */
const toWellFormed = (text: string): string =>
  // Valid pairs are matched first and kept; any surrogate left over is lone.
  // (No lookbehind: older iOS Safari cannot parse it.)
  text.replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDFFF]/g, (m) =>
    m.length === 2 ? m : "\uFFFD",
  );

/**
 * Escapes text for Telegram MarkdownV2. Per the Bot API docs every one of
 * `_ * [ ] ( ) ~ ` > # + - = | { } . !` must be escaped, and the escape
 * character itself (`\`) must be escaped too - otherwise user input such as
 * `a\b` or a trailing backslash makes Telegram reject the message (HTTP 400).
 *
 * Also drops NUL (our /api/sendToTelegram rejects it) and repairs lone
 * surrogates, so any string is safe to embed outside an entity.
 */
export const escapeMarkdown = (text: string): string =>
  toWellFormed(String(text))
    .replace(/\0/g, "")
    .replace(/[\\_*[\]()~`>#+\-=|{}.!]/g, "\\$&");

/** Builds a `tel:` link target that is safe inside a MarkdownV2 `(...)`. */
export const telLink = (phone: string): string =>
  `tel:${phone.replace(/\s/g, "").replace(/\+/g, "%2B")}`;
