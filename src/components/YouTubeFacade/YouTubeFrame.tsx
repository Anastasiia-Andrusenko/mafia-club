import { forwardRef } from "react";
import { youTubeEmbedSrc } from "@/lib/youtube";

type YouTubeFrameProps = {
  videoId: string;
  title: string;
  className?: string;
  tabIndex?: number;
};

/** The autoplaying player iframe. Mount it only once the visitor asks. */
const YouTubeFrame = forwardRef<HTMLIFrameElement, YouTubeFrameProps>(
  function YouTubeFrame({ videoId, title, className, tabIndex }, ref) {
    return (
      <iframe
        ref={ref}
        className={className}
        tabIndex={tabIndex}
        src={youTubeEmbedSrc(videoId)}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    );
  },
);

export default YouTubeFrame;
