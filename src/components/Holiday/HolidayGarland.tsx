import { useHolidayEffects } from "@/hooks/useHoliday";
import css from "./HolidayGarland.module.css";

// Each group lights two bulbs of the repeating tile and keeps its own time.
const BULB_GROUPS = ["g1", "g2", "g3", "g4", "g5", "g6"] as const;

/**
 * Decorative string of lights. Absolutely positioned along the top edge of its
 * (positioned) parent, so appearing after hydration never shifts the layout.
 */
const HolidayGarland = () => {
  const { decorate, animate } = useHolidayEffects();

  if (!decorate) return null;

  return (
    <div
      className={`${css.garland} ${animate ? css.twinkle : ""}`}
      aria-hidden="true"
    >
      <span className={css.wire} />
      {BULB_GROUPS.map((group) => (
        <span key={group} className={css[group]} />
      ))}
    </div>
  );
};

export default HolidayGarland;
