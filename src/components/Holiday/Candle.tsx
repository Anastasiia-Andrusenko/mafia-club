import { useState } from "react";
import { useCandleSwitch } from "@/hooks/useHoliday";
import { useTranslation } from "@/hooks/useTranslation";
import css from "./Candle.module.css";

/**
 * "Playing by candlelight": click to light it (the page dims, see
 * CandlelightVeil) or to blow it out. The flame, halo, light pool and ember are
 * separate HTML boxes, so flickering only changes `transform` and `opacity` and
 * nothing is repainted.
 */
const Candle: React.FC<{ animate: boolean }> = ({ animate }) => {
  const [lit, setLit] = useCandleSwitch();
  // Smoke only after the visitor blows it out, not on page load.
  const [snuffed, setSnuffed] = useState(false);
  const { t } = useTranslation();

  return (
    <button
      type="button"
      className={`${css.candle} ${animate ? css.animate : ""}`}
      onClick={() => {
        setSnuffed(lit);
        setLit(!lit);
      }}
      aria-pressed={lit}
      aria-label={t.holiday.candle}
      title={t.holiday.candleHint}
    >
      {lit && <span className={css.pool} aria-hidden="true" />}
      {lit && <span className={css.halo} aria-hidden="true" />}
      {/* a breathing ember invites a click while the candle is out */}
      {!lit && <span className={css.ember} aria-hidden="true" />}
      <svg
        className={css.body}
        viewBox="0 0 44 64"
        aria-hidden="true"
        focusable="false"
      >
        {/* brass saucer with a finger loop */}
        <circle cx="37" cy="56" r="4.5" fill="none" stroke="#8a6a2c" strokeWidth="2" />
        <ellipse cx="21" cy="58" rx="16" ry="4.5" fill="#6f5320" />
        <ellipse cx="21" cy="56.5" rx="16" ry="3.8" fill="#b48d3e" />
        <ellipse cx="21" cy="56" rx="9" ry="2" fill="#7a5c25" />
        {/* wax: lit side, shaded side, melted top and a drip */}
        <path d="M14 31C14 29 28 29 28 31V55C28 57.5 14 57.5 14 55Z" fill="#e9dcc4" />
        <path d="M23 31.5H28V55C28 56 26 56.7 23 56.9Z" fill="#bfab8a" />
        <ellipse cx="21" cy="31" rx="7" ry="2.2" fill="#fbf1de" />
        <path d="M15 31.5C17 33 17.5 34 17.5 38.5C17.5 41 20 41 20 38.5V33Z" fill="#fbf1de" />
        {/* wick; it keeps an ember when out */}
        <path d="M21 31C21 29 22 28 21.6 26" fill="none" stroke="#2a1a12" strokeWidth="1.4" strokeLinecap="round" />
        {!lit && <circle cx="21.6" cy="26.2" r="1.1" fill="#e2551c" />}
      </svg>
      {lit && (
        <span className={css.flame} aria-hidden="true">
          <svg viewBox="0 0 14 24" focusable="false">
            <path d="M7 0C8 6 14 10 14 16C14 21 11 24 7 24C3 24 0 21 0 16C0 10 6 6 7 0Z" fill="#ff8a1f" />
            <path d="M7 6C8 10 11.5 13 11.5 17.500C11.500 21 9.500 23 7 23C4.500 23 2.500 21 2.500 17.500C2.500 13 6 10 7 6Z" fill="#ffd25a" />
            <path d="M7 13C8 15.500 9.500 17 9.500 19.500C9.500 21.500 8.400 22.500 7 22.500C5.600 22.500 4.500 21.500 4.500 19.500C4.500 17 6 15.500 7 13Z" fill="#fff6d8" />
          </svg>
        </span>
      )}
      {!lit && snuffed && animate && (
        <span className={css.smoke} aria-hidden="true">
          <svg viewBox="0 0 14 28" focusable="false">
            <path d="M7 27C3 22 11 19 7 14C3 9 10 6 8 1" fill="none" stroke="#cfc6c4" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
        </span>
      )}
    </button>
  );
};

export default Candle;
