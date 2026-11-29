import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { FaChevronLeft, FaChevronRight, FaPlay } from "react-icons/fa";
import { HOME_SHORTS } from "@/constants/videos";
import { useTranslation } from "@/hooks/useTranslation";
import {
  silenceOtherPlayback,
  warmUpYouTube,
  youTubePoster,
} from "@/lib/youtube";
import ShortsPlayer from "./ShortsPlayer";
import css from "./ShortsRail.module.css";

/**
 * Scroll-snap row of vertical Shorts. Swiping and trackpads are native
 * scrolling; mouse users page with the arrows. A card opens the player dialog.
 */
const ShortsRail = () => {
  const { t } = useTranslation();
  const trackRef = useRef<HTMLUListElement>(null);
  const thumbRef = useRef<HTMLSpanElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const videos = HOME_SHORTS.map(({ id, captionKey }) => ({
    id,
    caption: t.video[captionKey],
  }));

  // The progress thumb is written straight to the DOM; state only changes when
  // an end is reached or left, so scrolling does not re-render the cards.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const { scrollLeft, scrollWidth, clientWidth } = track;
      if (!scrollWidth || !clientWidth) return;

      const thumb = thumbRef.current;
      if (thumb) {
        thumb.style.width = `${(clientWidth / scrollWidth) * 100}%`;
        // percentages of translateX refer to the thumb's own width
        thumb.style.transform = `translateX(${(scrollLeft / clientWidth) * 100}%)`;
      }

      // 2px of slack: scroll positions are fractional on zoomed screens
      const start = scrollLeft < 2;
      const end = scrollLeft + clientWidth > scrollWidth - 2;
      setEdges((prev) =>
        prev.start === start && prev.end === end ? prev : { start, end },
      );
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    track.addEventListener("scroll", schedule, { passive: true });
    // Also fires once on observe, which draws the initial state.
    const observer = new ResizeObserver(schedule);
    observer.observe(track);
    return () => {
      track.removeEventListener("scroll", schedule);
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  /** Scrolls by as many whole cards as are in view. */
  const page = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track || track.children.length < 2) return;
    const first = track.children[0] as HTMLElement;
    const second = track.children[1] as HTMLElement;

    const stride = second.offsetLeft - first.offsetLeft;
    const gap = stride - first.offsetWidth;
    // + 0.1: a row that fits exactly must not round down to one card less
    const inView = Math.floor((track.clientWidth + gap) / stride + 0.1);
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    track.scrollBy({
      left: direction * Math.max(inView, 1) * stride,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  const play = (index: number) => {
    silenceOtherPlayback();
    setOpenIndex(index);
  };

  return (
    <div className={css.shorts}>
      <div className={css.header}>
        <h3 id="shorts-title" className={css.title}>
          {t.video.shortsTitle}
        </h3>
        <div className={css.arrows}>
          {/* aria-disabled, not disabled: focus stays put at either end */}
          <button
            type="button"
            className={css.arrow}
            onClick={() => page(-1)}
            aria-disabled={edges.start}
            aria-label={t.a11y.prevVideos}
          >
            <FaChevronLeft aria-hidden="true" />
          </button>
          <button
            type="button"
            className={css.arrow}
            onClick={() => page(1)}
            aria-disabled={edges.end}
            aria-label={t.a11y.nextVideos}
          >
            <FaChevronRight aria-hidden="true" />
          </button>
        </div>
      </div>

      <ul ref={trackRef} className={css.track} aria-labelledby="shorts-title">
        {videos.map(({ id, caption }, index) => (
          <li key={id} className={css.item}>
            <button
              type="button"
              className={css.card}
              onClick={() => play(index)}
              onPointerEnter={warmUpYouTube}
              onFocus={warmUpYouTube}
              aria-haspopup="dialog"
              aria-label={`${t.a11y.playVideo}: ${caption} (${index + 1}/${videos.length})`}
            >
              <Image
                className={css.poster}
                src={youTubePoster(id)}
                alt=""
                width={450}
                height={800}
              />
              <span className={css.badge} aria-hidden="true">
                <FaPlay />
              </span>
              <span className={css.caption} aria-hidden="true">
                {caption}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <div className={css.progress} aria-hidden="true">
        <span ref={thumbRef} className={css.thumb} />
      </div>

      <ShortsPlayer
        videos={videos}
        index={openIndex}
        onChange={setOpenIndex}
        onClose={() => setOpenIndex(null)}
      />
    </div>
  );
};

export default ShortsRail;
