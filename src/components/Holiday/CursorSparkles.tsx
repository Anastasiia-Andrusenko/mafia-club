import { useEffect, useRef } from "react";
import css from "./CursorSparkles.module.css";

const POOL_SIZE = 18;
const MIN_GAP_MS = 32;
const MIN_DISTANCE_PX = 16;

/**
 * A short trail of golden sparks behind a mouse. A fixed pool of elements is
 * reused and driven by the Web Animations API (`transform` / `opacity`), with
 * no React state and no DOM churn while the pointer moves.
 */
const CursorSparkles = () => {
  const poolRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sparks = Array.from(poolRef.current?.children ?? []) as HTMLElement[];
    let next = 0;
    let lastTime = 0;
    let lastX = -1000;
    let lastY = -1000;

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const { clientX, clientY, timeStamp } = event;
      if (timeStamp - lastTime < MIN_GAP_MS) return;
      if (Math.hypot(clientX - lastX, clientY - lastY) < MIN_DISTANCE_PX) return;
      lastTime = timeStamp;
      lastX = clientX;
      lastY = clientY;

      const spark = sparks[next];
      next = (next + 1) % sparks.length;
      // below and beside the pointer, so it never hides what is being clicked
      const x = clientX + 6 + Math.random() * 10;
      const y = clientY + 10 + Math.random() * 8;
      const drift = (Math.random() - 0.5) * 24;
      const size = 0.7 + Math.random() * 0.65;

      const at = (px: number, py: number, scale: number, turn: number) =>
        `translate3d(${px}px, ${py}px, 0) scale(${scale}) rotate(${turn}deg)`;
      spark.animate(
        [
          { transform: at(x, y, size, 0), opacity: 1 },
          // stays bright for the first third, then falls away
          {
            transform: at(x + drift * 0.35, y + 8, size * 0.9, 35),
            opacity: 1,
            offset: 0.35,
          },
          { transform: at(x + drift, y + 32, 0.2, 110), opacity: 0 },
        ],
        { duration: 950, easing: "ease-out" },
      );
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      sparks.forEach((spark) => spark.getAnimations().forEach((a) => a.cancel()));
    };
  }, []);

  return (
    <div ref={poolRef} aria-hidden="true">
      {Array.from({ length: POOL_SIZE }, (_, index) => (
        <span key={index} className={css.spark} />
      ))}
    </div>
  );
};

export default CursorSparkles;
