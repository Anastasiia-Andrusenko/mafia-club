import { PiSnowflake } from "react-icons/pi";
import { HOLIDAY_SEASON } from "@/config/features";
import { useHolidaySeason } from "@/hooks/useHoliday";
import { useTranslation } from "@/hooks/useTranslation";
import { formatShortDate } from "@/lib/holiday";
import css from "./SeasonalNotice.module.css";

/** New Year price note. The page sets its vertical spacing via `className`. */
const SeasonalNotice: React.FC<{ className?: string }> = ({
  className = "",
}) => {
  const inSeason = useHolidaySeason();
  const { t } = useTranslation();

  if (!inSeason) return null;

  const text = t.tempMessage.notification
    .replace("{from}", formatShortDate(HOLIDAY_SEASON.start))
    .replace("{to}", formatShortDate(HOLIDAY_SEASON.end));

  return (
    <p className={`${css.notice} ${className}`}>
      <span className={css.seal} aria-hidden="true">
        <PiSnowflake />
      </span>
      <span>{text}</span>
    </p>
  );
};

export default SeasonalNotice;
