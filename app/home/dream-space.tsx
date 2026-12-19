"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function DreamSpace() {
  const section = useRef<HTMLElement>(null);
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: section.current, start: "top 115%", end: "clamp(top 14%)",
          scrub: 0.35, invalidateOnRefresh: true,
        },
      })
        .from(".dream-image", {
          y: (_: number, photo: HTMLElement) => -photo.offsetTop - innerHeight * 0.14,
          ease: "power1.in", duration: 1,
        }, 0)
        .from(".dream-image img", { scale: 1.12, duration: 1 }, 0)
        .from(".dream-panel", { y: 95, duration: 0.8 }, 0.15);
    });
    return () => media.revert();
  }, { scope: section });

  return (
    <section ref={section} id="book" aria-labelledby="dream-title" className="dream">
      <div className="dream-image">
        <Image src="/img/meterial/step-in-to-you-dream-space.jpg"
          alt="Brown boots on a sunlit wooden floor beside a patterned rug"
          width={690} height={690} sizes="(min-width: 768px) 48vw, 88vw" />
      </div>
      <div className="dream-panel" data-reveal>
        <p className="kicker">Your turn</p>
        <h2 id="dream-title" className="display">Step into your<br /><em>dream space.</em></h2>
        <p className="copy">Tell us about a room in your home. What do you love about it, and what would you like to change?</p>
        <Link href="/enquire" className="action">Start a project <ArrowUpRight size={20} /></Link>
      </div>
    </section>
  );
}
