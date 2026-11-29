import { PiSnowflake } from "react-icons/pi";
import { useHolidayEffects } from "@/hooks/useHoliday";
import { useTranslation } from "@/hooks/useTranslation";
import Candle from "./Candle";
import MusicToggle from "./MusicToggle";
import css from "./HolidayDock.module.css";

/**
 * Floating holiday controls stacked bottom left (scroll-to-top owns the right).
 * The snowflake is the master switch and stays put; candle and music disappear
 * with the other decorations (which also stops the music).
 */
const HolidayDock = () => {
  const { inSeason, enabled, setEnabled, animateControls } =
    useHolidayEffects();
  const { t } = useTranslation();

  if (!inSeason) return null;

  return (
    <div
      id="holiday-dock"
      className={css.dock}
      role="group"
      aria-label={t.holiday.panel}
    >
      <button
        type="button"
        className={css.button}
        onClick={() => setEnabled(!enabled)}
        aria-pressed={enabled}
        aria-label={t.holiday.effects}
        title={t.holiday.effects}
      >
        <PiSnowflake aria-hidden="true" />
      </button>
      {enabled && (
        <>
          <Candle animate={animateControls} />
          <MusicToggle />
        </>
      )}
    </div>
  );
};

export default HolidayDock;
