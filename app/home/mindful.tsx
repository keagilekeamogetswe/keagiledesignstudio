"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight } from "lucide-react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Keynote from "./minfulOfDetail/keynote";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const studies = [
  { title: "Lighting", description: "A woven shade brings a pool of light down to the table. The rest of the room can fall away." },
  { title: "Contrast", description: "Pale linen catches the light. A dark timber edge gives it definition." },
  { title: "Quality", description: "Your hand finds the seam of a cushion long before your eye does. That’s where the work shows." },
  { title: "Aesthetic", description: "A colour travels from a wall to a vase. Small echoes bring the room together." },
];

type Study = (typeof studies)[number] & { images: string[] };
const number = (value: number) => String(value).padStart(2, "0");

function SlidesParent({ notes }: { notes: Study[] }) {
  const rail = useRef<HTMLElement>(null);
  const trigger = useRef<ScrollTrigger | null>(null);
  const [current, setCurrent] = useState(0);
  const [photo, setPhoto] = useState(0);
  const { title, description, images } = notes[current];
  const active = photo % images.length;

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference) and (min-height: 620px)", () => {
      const stage = rail.current!;
      const intro = stage.previousElementSibling;
      if (intro) {
        gsap.to(intro.children, {
          scale: 0.94, opacity: 0.35, ease: "none",
          scrollTrigger: { trigger: stage, start: "top bottom", end: "top top", scrub: true },
        });
      }
      let previous = -1;
      const sync = ({ progress }: ScrollTrigger) => {
        const index = Math.min(notes.length - 1, Math.floor(progress * notes.length));
        stage.style.setProperty("--study-progress", String(progress * notes.length - index));
        if (previous === index) return;
        previous = index;
        setCurrent(index);
        setPhoto(0);
      };
      trigger.current = ScrollTrigger.create({
        trigger: stage, start: "top top", end: "bottom bottom",
        onUpdate: sync, onRefresh: sync,
      });
      return () => {
        stage.style.removeProperty("--study-progress");
        trigger.current = null;
      };
    });
    return () => media.revert();
  }, { scope: rail, dependencies: [notes.length], revertOnUpdate: true });

  useGSAP(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.from("[data-copy]", { y: 25, opacity: 0, duration: 0.6, stagger: 0.06, ease: "power3.out" });
  }, { scope: rail, dependencies: [current], revertOnUpdate: true });

  function select(index: number) {
    const track = trigger.current;
    if (track && index !== current) {
      const progress = (index + 0.45) / notes.length;
      window.scrollTo({ top: track.start + progress * (track.end - track.start), behavior: "instant" });
    }
    setCurrent(index);
    setPhoto(0);
  }

  return (
    <section id="studies" ref={rail} className="study-rail" aria-label="Design studies">
      <div className="study-stage">
        <div id="bg-key-note">
          {notes.map((note, i) => (
            <Image key={note.title} src={note.images[0]} alt="" fill sizes="100vw"
              className={i === current ? "opacity-100" : "opacity-0"} />
          ))}
        </div>
        <div className="study-grid">
          <div className="study-copy">
            <p className="kicker">Design studies &nbsp; / &nbsp; {number(current + 1)}</p>
            <h2 className="display" data-copy>{title}</h2>
            <p className="copy" data-copy>{description}</p>
          </div>
          <div className="study-frame">
            <Keynote images={images} active={active} title={title} />
            <div className="study-controls">
              <span className="label" aria-live="polite">{title} &nbsp; {number(active + 1)} / {number(images.length)}</span>
              <button className="round invert-link" aria-label="Previous photo" onClick={() => setPhoto((active + images.length - 1) % images.length)}><ArrowLeft size={18} /></button>
              <button className="round invert-link" aria-label="Next photo" onClick={() => setPhoto((active + 1) % images.length)}><ArrowRight size={18} /></button>
            </div>
          </div>
        </div>
        <div className="study-tabs">
          {notes.map((note, i) => (
            <button key={note.title} aria-pressed={i === current} onClick={() => select(i)}>
              <small className="label">{number(i + 1)}</small>{note.title}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Mindful({ files }: { files: string[] }) {
  const notes = studies.map((note) => {
    const slug = note.title.toLowerCase();
    const images = files.filter((file) => file.startsWith(`${slug}/${slug}-`) && /[0-9]+\.jpg$/i.test(file))
      .sort((a,b) => a.localeCompare(b, "en", { numeric: true }))
      .map((file) => `/img/meterial/${file}`);
    return { ...note, images };
  }).filter(({ images }) => images.length);

  return (
    <div className="approach">
      <section className="mindful">
        <div data-reveal>
          <p className="kicker">Our approach</p>
          <h2 className="display">Mindful of<br /><em>every detail.</em></h2>
          <p className="copy">From the way light filters through fluted glass to the feel of wood beneath your hand, each choice shapes how you experience a room.</p>
          {notes.length > 0 && <Link href="#studies" className="action">Explore the details <ArrowDown size={18} /></Link>}
        </div>
        <Image data-photo src="/img/meterial/kitchen.jpg" width={720} height={1280}
          alt="Sunlit wooden worktop with a ceramic vase beneath fluted glass cabinets"
          sizes="(min-width: 768px) 42vw, 92vw" />
      </section>
      {notes.length > 0 && <SlidesParent notes={notes} />}
    </div>
  );
}
