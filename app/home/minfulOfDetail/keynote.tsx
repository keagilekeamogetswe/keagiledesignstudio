"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Image from "next/image";
import { useRef } from "react";

gsap.registerPlugin(useGSAP);

interface KeyNoteProps {
  images: string[];
  active: number;
  title: string;
}

export default function Keynote({ images, active, title }: KeyNoteProps) {
  const frame = useRef<HTMLDivElement>(null);
  const previous = useRef<HTMLImageElement | null>(null);
  const src = images[active];

  useGSAP(() => {
    const incoming = frame.current?.querySelector<HTMLImageElement>('[data-active="true"]');
    const outgoing = previous.current;
    previous.current = incoming ?? null;
    if (!incoming || !outgoing || incoming === outgoing) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const transition = gsap.timeline();
    transition.fromTo(incoming,
      { z: -100, opacity: 0.5 },
      { z: 0, opacity: 1, duration: 0.9, ease: "power3.out" },
    );
    if (outgoing.isConnected) {
      transition.fromTo(outgoing,
        { z: 0, opacity: 1, zIndex: 2 },
        { z: 260, opacity: 0, duration: 0.75, ease: "power2.inOut" },
        0,
      );
    }
  }, { scope: frame, dependencies: [src], revertOnUpdate: true });

  return (
    <div ref={frame} className="relative aspect-[4/5] max-h-[52svh] w-full overflow-hidden bg-stone-800 [perspective:800px]">
      {images.map((image, index) => (
        <Image
          key={image}
          src={image}
          data-active={index === active}
          alt={index === active ? `${title} study, photo ${index + 1}` : ""}
          fill
          sizes="(min-width: 768px) 33vw, 65vw"
          className={`pointer-events-none object-cover ${index === active ? "opacity-100" : "opacity-0"}`}
        />
      ))}
    </div>
  );
}
