import { useEffect, useState } from "react";
import { useHolidayEffects } from "@/hooks/useHoliday";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import CursorSparkles from "./CursorSparkles";
import SleighFlyover from "./SleighFlyover";
import css from "./SkyEffects.module.css";

/** True once the page has loaded and the main thread has had a quiet moment. */
const useAfterLoad = () => {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let idle = 0;
    let timer = 0;
    const schedule = () => {
      if (typeof window.requestIdleCallback === "function") {
        idle = window.requestIdleCallback(() => setReady(true), {
          timeout: 2000,
        });
      } else {
        timer = window.setTimeout(() => setReady(true), 300); // Safari
      }
    };

    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });

    return () => {
      window.removeEventListener("load", schedule);
      if (idle) window.cancelIdleCallback(idle);
      window.clearTimeout(timer);
    };
  }, []);

  return ready;
};

/**
 * Everything that moves over the whole page: snow, the sleigh and, with a
 * mouse, cursor sparkles. Mounted only after load, so the hero (the largest
 * paint) is never competing with it.
 */
const SkyEffects = () => {
  const { animate } = useHolidayEffects();
  const hasMouse = useMediaQuery("(hover: hover) and (pointer: fine)");
  const ready = useAfterLoad();

  if (!animate || !ready) return null;

  return (
    <>
      <div className={css.sky} aria-hidden="true">
        <div className={`${css.layer} ${css.far}`} />
        <div className={`${css.layer} ${css.middle}`} />
        <div className={`${css.layer} ${css.near}`} />
        <SleighFlyover />
      </div>
      {hasMouse && <CursorSparkles />}
    </>
  );
};

export default SkyEffects;
