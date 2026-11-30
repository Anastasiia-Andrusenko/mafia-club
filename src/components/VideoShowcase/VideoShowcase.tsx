import YouTubeFacade from "@/components/YouTubeFacade/YouTubeFacade";
import { HOME_VIDEOS } from "@/constants/videos";
import { useTranslation } from "@/hooks/useTranslation";
import { youTubePoster } from "@/lib/youtube";
import ShortsRail from "./ShortsRail";
import css from "./VideoShowcase.module.css";

/**
 * The club on video: the vertical Shorts in a swipeable rail up front, the
 * landscape films below. Only posters are loaded until a visitor presses play.
 */
const VideoShowcase = () => {
  const { t } = useTranslation();

  return (
    <section className={css.showcase} aria-labelledby="video-showcase-title">
      <h2 id="video-showcase-title" className={css.title}>
        {t.video.title}
      </h2>
      <p className={css.lead}>{t.video.lead}</p>
      <ShortsRail />
      <div className={css.features}>
        {HOME_VIDEOS.map(({ id, titleKey }) => (
          <YouTubeFacade
            key={id}
            className={css.feature}
            videoId={id}
            title={t.homeP[titleKey]}
            poster={youTubePoster(id)}
          />
        ))}
      </div>
    </section>
  );
};

export default VideoShowcase;
