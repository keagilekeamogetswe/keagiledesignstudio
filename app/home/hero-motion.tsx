"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function HeroMotion({ children }: { children: ReactNode }) {
  const backdrop = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const element = backdrop.current;
    if (!element) return;

    const media = gsap.matchMedia();
    media.add("(min-width: 64rem) and (prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        element.querySelectorAll("img"),
        { scale: 1.1 },
        { scale: 1, duration: 1.7, ease: "power3.out", clearProps: "transform" },
      );

      gsap.to(element, {
        yPercent: 8,
        ease: "none",
        scrollTrigger: {
          trigger: element.closest("section") ?? element,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    });

    return () => media.revert();
  }, { scope: backdrop });

  return (
    <div ref={backdrop} aria-hidden="true" className="pointer-events-none absolute inset-0 lg:inset-y-[-10%]">
      {children}
    </div>
  );
}
