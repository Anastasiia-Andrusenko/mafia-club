import Image from "next/image";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { useTranslation } from "@/hooks/useTranslation";
import css from "./ProductGallery.module.css";

interface ProductGalleryProps {
  images: string[];
  alt: string;
}

/**
 * Scroll-snap carousel: touch and trackpad swiping are native scrolling, so a
 * mouse drag never changes the slide and a tap is never mistaken for a swipe.
 * Mouse users get arrows and thumbnails (dots on small touch screens), keyboard
 * users the left / right arrow keys.
 */
const ProductGallery: React.FC<ProductGalleryProps> = ({ images, alt }) => {
  const { t } = useTranslation();
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  // Slide a button / key is scrolling to. Until it is reached, the positions
  // passed on the way must not move the active marker back.
  const targetRef = useRef<number | null>(null);
  const count = images.length;

  const goTo = useCallback(
    (index: number) => {
      const track = trackRef.current;
      const next = (index + count) % count;
      if (!track || next === activeIndex) return;

      // Animate single steps only; long jumps would flash every photo between.
      const smooth =
        Math.abs(next - activeIndex) === 1 &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      targetRef.current = smooth ? next : null;
      setActiveIndex(next);
      track.scrollTo({
        // Not clientWidth: it is rounded, and the error grows with the index.
        left: next * (track.scrollWidth / count),
        behavior: smooth ? "smooth" : "auto",
      });
    },
    [activeIndex, count],
  );

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track || !track.scrollWidth) return;
    const position = track.scrollLeft / (track.scrollWidth / count);

    if (targetRef.current !== null) {
      if (Math.abs(position - targetRef.current) < 0.02) {
        targetRef.current = null;
      }
      return;
    }
    setActiveIndex(Math.round(position));
  };

  // The user took over the scrolling: follow the track again.
  const releaseTarget = () => {
    targetRef.current = null;
  };

  useEffect(() => {
    if (count < 2) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      // Modified arrows belong to text selection and browser history.
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      e.preventDefault();
      goTo(activeIndex + (e.key === "ArrowRight" ? 1 : -1));
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, count, goTo]);

  return (
    // data-no-swipe: a swipe here changes the photo, never the product.
    <div
      className={css.gallery}
      role="group"
      aria-label={t.shopP.gallery}
      data-no-swipe
    >
      <div className={css.viewport}>
        <div
          ref={trackRef}
          className={css.track}
          onScroll={handleScroll}
          onPointerDown={releaseTarget}
          onTouchStart={releaseTarget}
          onWheel={releaseTarget}
        >
          {images.map((src, i) => (
            <div
              key={`${src}-${i}`}
              className={css.slide}
              aria-hidden={i !== activeIndex}
            >
              <Image
                src={src}
                alt={count > 1 ? `${alt} — ${i + 1}/${count}` : alt}
                width={900}
                height={600}
                loading={i === 0 ? "eager" : "lazy"}
                draggable={false}
                className={css.img}
              />
            </div>
          ))}
        </div>
        {count > 1 && (
          <>
            <button
              type="button"
              className={`${css.arrow} ${css.arrowPrev}`}
              onClick={() => goTo(activeIndex - 1)}
              aria-label={t.a11y.prevPhoto}
            >
              <FaChevronLeft aria-hidden="true" />
            </button>
            <button
              type="button"
              className={`${css.arrow} ${css.arrowNext}`}
              onClick={() => goTo(activeIndex + 1)}
              aria-label={t.a11y.nextPhoto}
            >
              <FaChevronRight aria-hidden="true" />
            </button>
          </>
        )}
      </div>
      {count > 1 && (
        <div className={css.thumbs}>
          {images.map((src, i) => (
            <button
              key={`${src}-${i}`}
              type="button"
              className={css.thumb}
              onClick={() => goTo(i)}
              aria-label={`${t.shopP.photo} ${i + 1}`}
              aria-current={i === activeIndex}
            >
              <Image
                src={src}
                alt=""
                width={56}
                height={44}
                draggable={false}
                className={css.thumbImg}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductGallery;
