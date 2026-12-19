"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, X } from "lucide-react";
import gsap from "gsap";
import Brand from "./brand";
import { instagram, youtube } from "./studio-content";

const links = [
  ["Home", "/"],
  ["Selected work", "/work"],
  ["The studio", "/studio"],
  ["Services", "/services"],
  ["Press & film", "/studio#press"],
  ["Enquire", "/enquire"],
];

export default function StudioMenu() {
  const header = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDialogElement>(null);
  const path = usePathname();

  useEffect(() => {
    const node = header.current!;
    const update = () => {
      const length = document.documentElement.scrollHeight - innerHeight;
      node.toggleAttribute("data-scrolled", scrollY > 36);
      node.style.setProperty("--progress", String(length > 0 ? Math.min(1, scrollY / length) : 0));
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("pageshow", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("pageshow", update);
    };
  }, [path]);

  function open() {
    const dialog = menu.current!;
    dialog.showModal();
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.timeline({ defaults: { ease: "power3.out", overwrite: true } })
      .fromTo(dialog, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 0.55 })
      .fromTo(dialog.querySelectorAll("nav a"), { y: 24, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.055, duration: 0.55 }, 0.18);
  }

  const close = () => menu.current?.close();

  return (
    <header ref={header} className="topbar" data-home={path === "/" ? "" : undefined}>
      <Brand />
      <nav aria-label="Primary" className="top-links">
        {links.slice(1, 4).map(([label, href]) => (
          <Link key={href} href={href} aria-current={path === href ? "page" : undefined}>{label}</Link>
        ))}
      </nav>
      <div className="flex items-center gap-5 md:gap-8">
        <Link href="/enquire" className="enquire-link">Enquire <ArrowUpRight size={16} /></Link>
        <button type="button" aria-haspopup="dialog" aria-controls="studio-menu" aria-label="Open menu" className="menu-trigger" onClick={open}>
          <span /><span />
        </button>
      </div>
      <div className="reading-progress" />
      <dialog id="studio-menu" aria-label="Explore the studio" ref={menu}>
        <div className="menu-body">
          <div className="menu-art">
            <Image src="/studio-materials.webp" alt="" fill sizes="40vw" className="object-cover" />
          </div>
          <div className="menu-content">
            <div className="flex items-center justify-between">
              <span className="label">Keagile Design Studio</span>
              <button className="round" onClick={close} aria-label="Close menu"><X size={20} /></button>
            </div>
            <nav aria-label="Site map">
              {links.map(([title, href], i) => (
                <Link key={href} href={href} onClick={close}>
                  <small className="label">0{i+1}</small>{title}<ArrowUpRight strokeWidth={1.2} />
                </Link>
              ))}
            </nav>
            <div className="flex gap-6 text-sm"><a href={instagram}>Instagram ↗</a><a href={youtube}>YouTube ↗</a></div>
          </div>
        </div>
      </dialog>
    </header>
  );
}
