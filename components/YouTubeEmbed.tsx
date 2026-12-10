'use client';
import { useState } from 'react';

// Click-to-play YouTube video. Nothing is requested from YouTube until the visitor presses play,
// and the player uses the privacy-enhanced domain (youtube-nocookie.com).
export default function YouTubeEmbed({
  id,
  title,
  vertical = false,
}: {
  id: string;
  title: string;
  vertical?: boolean; // true for YouTube Shorts (9:16)
}) {
  const [play, setPlay] = useState(false);
  const watchUrl = vertical ? `https://www.youtube.com/shorts/${id}` : `https://www.youtube.com/watch?v=${id}`;
  return (
    <figure className={`video${vertical ? ' video-vertical' : ''}`}>
      <div className="video-frame">
        {play ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <button type="button" className="video-start" onClick={() => setPlay(true)} aria-label={`Play video: ${title}`}>
            <span className="video-play" aria-hidden="true">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
            </span>
            <span className="video-label">Watch the video</span>
            <span className="video-note">Loads from YouTube when you press play</span>
          </button>
        )}
      </div>
      <figcaption>
        {title}. <a href={watchUrl} rel="noopener" target="_blank">Watch on YouTube</a>
      </figcaption>
    </figure>
  );
}
