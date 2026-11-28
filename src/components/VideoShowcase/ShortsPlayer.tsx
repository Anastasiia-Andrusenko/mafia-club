import { useEffect } from "react";
import { FaChevronLeft, FaChevronRight, FaTimes } from "react-icons/fa";
import OverlayModal from "@/components/common/OverlayModal";
import YouTubeFrame from "@/components/YouTubeFacade/YouTubeFrame";
import { useTranslation } from "@/hooks/useTranslation";
import { youTubePoster } from "@/lib/youtube";
import css from "./ShortsPlayer.module.css";

type ShortsPlayerProps = {
  videos: { id: string; caption: string }[];
  /** The Short being watched; null while the dialog is closed. */
  index: number | null;
  onChange: (index: number) => void;
  onClose: () => void;
};

/**
 * Dialog that plays one Short at a time: a single iframe, replaced as the
 * visitor steps through the list (arrow keys or buttons, wrapping around).
 */
const ShortsPlayer: React.FC<ShortsPlayerProps> = ({
  videos,
  index,
  onChange,
  onClose,
}) => {
  const { t } = useTranslation();
  const count = videos.length;
  const video = index === null ? null : videos[index];

  const step = (direction: 1 | -1) => {
    if (index !== null) onChange((index + direction + count) % count);
  };

  useEffect(() => {
    if (index === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      // Modified arrows belong to browser history.
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      e.preventDefault();
      const direction = e.key === "ArrowRight" ? 1 : -1;
      onChange((index + direction + count) % count);
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [index, count, onChange]);

  return (
    <OverlayModal
      isOpen={index !== null}
      onClose={onClose}
      trapFocus
      label={t.a11y.videoPlayer}
      overlayClassName={css.backdrop}
      wrapperClassName={css.dialog}
    >
      {video && index !== null && (
        <div className={css.player}>
          <p className={css.info} aria-live="polite">
            <span className={css.caption}>{video.caption}</span>
            <span className={css.counter}>
              {index + 1} / {count}
            </span>
          </p>
          <button
            type="button"
            className={`${css.button} ${css.close}`}
            onClick={onClose}
            aria-label={t.a11y.closeVideo}
            data-autofocus
          >
            <FaTimes aria-hidden="true" />
          </button>
          {/* the poster fills the frame while the player loads */}
          <div
            className={css.stage}
            style={{ backgroundImage: `url("${youTubePoster(video.id)}")` }}
          >
            {/* keyed: changing the src of a live iframe adds history entries.
                tabIndex puts the player into the dialog's focus cycle. */}
            <YouTubeFrame
              key={video.id}
              className={css.frame}
              videoId={video.id}
              title={`${video.caption} (${index + 1}/${count})`}
              tabIndex={0}
            />
          </div>
          <button
            type="button"
            className={`${css.button} ${css.prev}`}
            onClick={() => step(-1)}
            aria-label={t.a11y.prevVideo}
          >
            <FaChevronLeft aria-hidden="true" />
          </button>
          <button
            type="button"
            className={`${css.button} ${css.next}`}
            onClick={() => step(1)}
            aria-label={t.a11y.nextVideo}
          >
            <FaChevronRight aria-hidden="true" />
          </button>
        </div>
      )}
    </OverlayModal>
  );
};

export default ShortsPlayer;
