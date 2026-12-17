"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function HeroMotion({ children, className }: { children: ReactNode; className: string }) {
  const frame = useRef<HTMLDivElement>(null);
  const picture = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const viewport = frame.current;
      const element = picture.current;
      if (!viewport || !element) return;

      const media = gsap.matchMedia();
      media.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          const reveal = gsap.fromTo(
            element.querySelectorAll("img"),
            { scale: 1.08 },
            {
              scale: 1,
              duration: 0.9,
              ease: "power3.out",
              paused: true,
            },
          );

          const observer = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting || entry.intersectionRatio < 0.15) return;
            reveal.play();
            observer.disconnect();
          }, { threshold: 0.15 });
          observer.observe(viewport);

          gsap.fromTo(element, { yPercent: -6 }, {
            yPercent: 6,
            ease: "none",
            scrollTrigger: {
              trigger: viewport,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          });

          return () => observer.disconnect();
        },
      );

      return () => media.revert();
    },
    { scope: frame },
  );

  return (
    <div ref={frame} className={`relative overflow-hidden ${className}`}>
      <div ref={picture} className="absolute -inset-x-[4%] -inset-y-[12%] motion-reduce:inset-0">
        {children}
      </div>
    </div>
  );
}
