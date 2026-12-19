"use client";

import { useEffect, useRef, useState } from "react";

type FilmProps = { src: string; poster: string; title: string };

export default function ProjectFilm({ src, poster, title }: FilmProps) {
  const film = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const pausedByUser = useRef(false);

  useEffect(() => {
    const video = film.current!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    function sync() {
      if (visible && !motion.matches && !pausedByUser.current) {
        video.play().catch(() => { /* A tap can start playback if autoplay is blocked. */ });
      } else {
        video.pause();
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= 0.15;
      sync();
    }, { threshold: 0.15 });
    observer.observe(video);
    motion.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", sync);
      video.pause();
    };
  }, []);

  function toggle() {
    const video = film.current!;
    pausedByUser.current = !video.paused;
    if (video.paused) void video.play().catch(() => setPlaying(false));
    else video.pause();
  }

  return (
    <button type="button" className="project-film" aria-label={`${playing ? "Pause" : "Play"} ${title} film`} onClick={toggle}>
      <video ref={film} muted loop playsInline preload="metadata" src={src} poster={poster}
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
    </button>
  );
}
