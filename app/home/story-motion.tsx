"use client";

import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Locate the live panels on each key press, including after a projector resize.
function chapterPositions(main: HTMLElement) {
  const panel = (selector: string) => main.querySelector<HTMLElement>(selector)!;
  const top = (node: HTMLElement) => node.getBoundingClientRect().top + window.scrollY;
  const drawing = panel(".drawing");
  const gallery = main.querySelector<HTMLElement>(".study-rail");
  const designer = panel(".designer");
  const stops = [0, top(drawing)];
  if (getComputedStyle(panel(".drawing-stage")).position === "sticky") {
    const travel = drawing.offsetHeight - innerHeight;
    stops.push(top(drawing) + travel / 2, top(drawing) + travel);
  }
  stops.push(top(panel(".approach")));
  if (gallery) {
    const count = gallery.querySelectorAll(".study-tabs button").length;
    const distance = Math.max(0, gallery.offsetHeight - innerHeight);
    for (let index = 0; index < count; index++) {
      stops.push(top(gallery) + (index + 0.22) * distance / count);
    }
  }
  stops.push(top(designer) + Math.max(0, designer.offsetHeight - innerHeight) / 2);
  const shelf = panel(".work-scroll");
  const distance = shelf.offsetHeight - innerHeight * 2;
  if (getComputedStyle(panel(".work-window")).position === "sticky") {
    stops.push(top(shelf), top(shelf) + distance / 2, top(shelf) + distance);
  } else {
    for (const card of shelf.querySelectorAll<HTMLElement>(".work-card")) stops.push(top(card) - 110);
  }
  stops.push(top(panel(".dream")) - 40);
  return stops;
}

export default function StoryMotion() {
  const marker = useRef<HTMLSpanElement>(null);
  useGSAP(() => {
    const main = marker.current!.parentElement!;
    const select = gsap.utils.selector(main);
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.defaultPrevented ||
          document.querySelector("dialog[open]") || !main.offsetHeight) return;
      if (event.target instanceof Element && event.target.closest("input, textarea, select, video, [contenteditable]")) return;
      const stops = chapterPositions(main);
      const next = event.key === "ArrowRight"
        ? stops.find(y => y > scrollY + 12)
        : stops.reverse().find(y => y < scrollY - 12);
      if (next === undefined) return;
      event.preventDefault();
      window.scrollTo({ top: next, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    };
    window.addEventListener("keydown", onKey);
    const resize = new ResizeObserver(() => ScrollTrigger.refresh(true));
    resize.observe(main);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const opening = select(".opening")[0];
      gsap.timeline({ defaults: { ease: "power3.out" } })
        .from(select(".opening h1 > span > *"), { yPercent: 108, duration: 1.15, stagger: 0.13 })
        .from(select(".opening-copy p, .opening-foot"), { opacity: 0, y: 12, stagger: 0.12, duration: 0.7 }, 0.34);
      gsap.timeline({
        scrollTrigger: { trigger: main, start: "top top", end: () => "+=" + opening.offsetHeight, scrub: true },
      })
        .to(select(".opening-image"), { scale: 1.14, ease: "none" }, 0)
        .to(select(".opening-copy, .opening-foot"), { yPercent: -22, opacity: 0, ease: "power1.out" }, 0);

      for (const element of select("[data-reveal]")) {
        gsap.from(element.children, {
          y: 36, opacity: 0, duration: 0.85, stagger: 0.09, ease: "power3.out",
          scrollTrigger: { trigger: element, start: "clamp(top 88%)", once: true },
        });
      }
      gsap.fromTo(select(".designer-inset"), { yPercent: 26, rotate: 5 }, {
        yPercent: -24, rotate: -4, ease: "none",
        scrollTrigger: { trigger: select(".designer")[0], start: "top bottom", end: "bottom top", scrub: 0.4 },
      });
      gsap.from(select(".designer .thread path"), {
        strokeDasharray: 1100, strokeDashoffset: 1100, ease: "none",
        scrollTrigger: { trigger: select(".designer")[0], start: "top 90%", end: "center 38%", scrub: true },
      });
    });
    media.add("(prefers-reduced-motion: no-preference) and (min-height: 620px)", () => {
      // Hold the material drawing between the two passes of the reveal line.
      gsap.timeline({
        defaults: { duration: 0.42, ease: "none" },
        scrollTrigger: { trigger: select(".drawing")[0], start: "top top", end: "bottom bottom", scrub: 0.25 },
      })
        .to(select("[data-ink]"), { clipPath: "inset(0% 0% 0% 0%)" }, 0.04)
        .to(select(".pencil-edge"), { left: "100%" }, 0.04)
        .to(select("[data-room]"), { clipPath: "inset(0% 0% 0% 0%)" }, 0.54)
        .to(select(".pencil-edge"), { left: "0%" }, 0.54)
        .set(select(".pencil-edge"), { opacity: 0 }, 1);

      const track = main.querySelector<HTMLElement>(".work-track")!;
      const section = track.closest<HTMLElement>(".work-scroll")!;
      const distance = () => track.scrollWidth - section.clientWidth;
      const slide = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: section, start: "top top", end: "bottom 200%", scrub: 0.28, invalidateOnRefresh: true },
      });
      slide.to(track, { x: () => -distance() }, 0).fromTo(select(".work-ruler span"), { scaleX: 0.08 }, { scaleX: 1 }, 0);

      // Keyboard focus should bring each link into view, including the last one.
      const showCard = (event: FocusEvent) => {
        const card = event.target as HTMLElement;
        if (!card.matches(".work-card:focus-visible")) return;
        const trigger = slide.scrollTrigger!;
        const progress = Math.min(1, (card.offsetLeft - (track.firstElementChild as HTMLElement).offsetLeft) / Math.max(1, distance()));
        window.scrollTo({ top: trigger.start + progress * (trigger.end - trigger.start), behavior: "instant" });
      };
      track.addEventListener("focusin", showCard);
      return () => track.removeEventListener("focusin", showCard);
    });
    return () => {
      window.removeEventListener("keydown", onKey);
      resize.disconnect();
      media.revert();
    };
  }, []);
  return <span hidden ref={marker} />;
}
