"use client";

import { useState } from "react";
import { FaPlay } from "react-icons/fa";

export interface YouTubeProps {
  /** The video id: the part after "v=" in the YouTube address. */
  id: string;
  /** What the video is. Shown on the cover and read by screen readers. */
  title: string;
  /** Set by the post template: the URL of an optional cover image. */
  posterUrl?: string;
}

/**
 * A lite embed. The page shows a cover with a play button and asks YouTube for
 * nothing; the player loads only after the click, from youtube-nocookie.com.
 */
const YouTube = ({ id, title, posterUrl }: YouTubeProps) => {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="post-video">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          className="post-video-cover"
          onClick={() => setPlaying(true)}
          aria-label={`Play video: ${title}`}
          style={posterUrl ? { backgroundImage: `url(${JSON.stringify(posterUrl)})` } : undefined}
        >
          <span className="post-video-play" aria-hidden="true">
            <FaPlay />
          </span>
          <span className="post-video-title">{title}</span>
          <span className="post-video-note">Plays from YouTube</span>
        </button>
      )}
    </div>
  );
};

export default YouTube;
