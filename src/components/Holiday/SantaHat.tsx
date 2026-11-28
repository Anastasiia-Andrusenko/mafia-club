import { useHolidayEffects } from "@/hooks/useHoliday";
import css from "./SantaHat.module.css";

/**
 * Santa hat for the logo mobster (header and footer). The viewBox is the pixel grid of
 * /img/logo-sm.webp (120x146) and the SVG is stretched exactly like that
 * image, so the hat stays on the fedora at every size. Its parent must be the
 * positioned box of the image.
 */
const SantaHat = () => {
  const { decorate } = useHolidayEffects();

  if (!decorate) return null;

  return (
    <svg
      className={css.hat}
      viewBox="0 0 120 146"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      {/* cone, flopping over to the right */}
      <path
        d="M67 15.5C65.5 5 70.5-4.5 80-7.5C89-10 98.5-6 103.5 3.5L105 9.5L99.5 10C97.5 6 94.5 4 91.5 3.5C92.5 6.5 93 9.5 92.8 12.5C85.5 21 72 21.8 67 15.5Z"
        fill="#c61100"
      />
      {/* shadow in the fold, highlight on the crown */}
      <path
        d="M91.5 3.5C92.5 6.5 93 9.5 92.5 13L86 15C88.5 10 88 6 85.5 2.5C87.5 2.2 89.5 2.6 91.5 3.5Z"
        fill="#7d0a00"
      />
      <path
        d="M73 3C75.5-2.5 81-5.2 87-4.8"
        fill="none"
        stroke="#ff5a45"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity=".8"
      />
      {/* fur trim and pompom, outlined to separate them from the white fedora */}
      <path
        d="M65.8 12.8C70 18.8 85.5 18.6 93.2 9.8C95.8 9.6 96.8 13.6 94.8 15.4C86.5 24.2 71.5 25 65 18.6C62.8 16.2 63.6 13 65.8 12.8Z"
        fill="#f4eeec"
        stroke="#240000"
        strokeWidth=".9"
      />
      <circle
        cx="102.8"
        cy="12.5"
        r="5.2"
        fill="#f4eeec"
        stroke="#240000"
        strokeWidth=".9"
      />
    </svg>
  );
};

export default SantaHat;
