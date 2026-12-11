"use client";

import { Children, useEffect, useRef, useState, type ReactNode } from "react";

const AUTOPLAY_DELAY = 6000;

export default function PhotoCarousel({ children }: { children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const carousel = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const slides = Children.toArray(children);
  const slideCount = slides.length;

  useEffect(() => {
    if (paused || interacting || slideCount < 2) return;

    const media = window.matchMedia("(width < 40rem) and (prefers-reduced-motion: no-preference)");
    const hover = window.matchMedia("(hover: hover)");
    const timer = window.setInterval(() => {
      const element = track.current;
      const region = carousel.current;
      if (!element || !region || !media.matches || document.hidden) return;
      if (region.matches(":focus-within") || (hover.matches && region.matches(":hover"))) return;

      const bounds = region.getBoundingClientRect();
      if (bounds.bottom <= 0 || bounds.top >= window.innerHeight) return;

      const next = (current + 1) % slideCount;
      element.scrollTo({
        left: next * element.clientWidth,
        behavior: next === 0 ? "instant" : "smooth",
      });
    }, AUTOPLAY_DELAY);

    return () => window.clearInterval(timer);
  }, [current, interacting, paused, slideCount]);

  function move(direction: number) {
    const element = track.current;
    if (!element) return;

    const next = Math.max(0, Math.min(current + direction, slides.length - 1));
    element.scrollTo({ left: next * element.clientWidth });
  }

  return (
    <div ref={carousel} role="region" aria-label="Room photos" className="min-w-0 sm:hidden">
      <div
        ref={track}
        onPointerDown={() => setInteracting(true)}
        onPointerUp={() => setInteracting(false)}
        onPointerCancel={() => setInteracting(false)}
        onPointerLeave={() => setInteracting(false)}
        onScroll={({ currentTarget }) => {
          if (currentTarget.clientWidth) {
            setCurrent(Math.round(currentTarget.scrollLeft / currentTarget.clientWidth));
          }
        }}
        className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] motion-reduce:scroll-auto"
      >
        {slides.map((slide, index) => (
          <div key={index} className="w-full shrink-0 snap-start">
            {slide}
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between border-t border-white/20 pt-1">
        <p aria-live={paused ? "polite" : "off"} className="text-xs tracking-widest text-neutral-300 tabular-nums">
          {String(current + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
        </p>
        <div className="flex">
          <button
            type="button"
            aria-label={paused ? "Play slideshow" : "Pause slideshow"}
            onClick={() => setPaused(!paused)}
            className="px-3 text-xs text-neutral-300 motion-reduce:hidden"
          >
            {paused ? "Play" : "Pause"}
          </button>
          <button
            type="button"
            aria-label="Previous photo"
            disabled={current === 0}
            onClick={() => move(-1)}
            className="size-11 text-xl disabled:opacity-30"
          >
            &larr;
          </button>
          <button
            type="button"
            aria-label="Next photo"
            disabled={current === slides.length - 1}
            onClick={() => move(1)}
            className="size-11 text-xl disabled:opacity-30"
          >
            &rarr;
          </button>
        </div>
      </div>
    </div>
  );
}
