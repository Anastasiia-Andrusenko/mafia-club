import { useEffect } from "react";
import { useCandleSwitch, useHolidayEffects } from "@/hooks/useHoliday";
import css from "./CandlelightVeil.module.css";

/**
 * The blackout while the candle burns, in two static layers: a soft-light
 * shade that sinks blacks and reds but leaves white type white, and a vignette
 * that closes in around the edges. Both stay mounted through the season, so
 * blowing the candle out (or switching decorations off) clears them smoothly.
 * They must not get a wrapper: a stacking context would cut the blend off from
 * the page.
 */
const CandlelightVeil = () => {
  const { inSeason, decorate } = useHolidayEffects();
  const [lit] = useCandleSwitch();
  const dark = decorate && lit;

  // Lets stylesheets warm up the type and deepen the header (globals.css).
  useEffect(() => {
    document.documentElement.toggleAttribute("data-candlelight", dark);
  }, [dark]);

  if (!inSeason) return null;

  const state = dark ? css.lit : "";

  return (
    <>
      <div className={`${css.layer} ${css.shade} ${state}`} aria-hidden="true" />
      <div
        className={`${css.layer} ${css.vignette} ${state}`}
        aria-hidden="true"
      />
    </>
  );
};

export default CandlelightVeil;
