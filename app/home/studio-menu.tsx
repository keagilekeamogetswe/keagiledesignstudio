"use client";

import Link from "next/link";
import { useRef } from "react";
import { usePathname } from "next/navigation";
import { instagram, youtube } from "./studio-content";

const links = [
  ["The Studio", "/#studio"],
  ["Selected Work", "/#rooms"],
  ["Services", "/#services"],
  ["Press & Film", "/#press"],
  ["Contact", "/#book"],
];

export default function StudioMenu() {
  const pathname = usePathname();
  const menu = useRef<HTMLDialogElement>(null);

  if (pathname === "/" || pathname === "/home") return null;

  return (
    <header className="absolute inset-x-0 top-0 z-20 text-[#f6efe2]">
      <div className="studio-shell">
        <div className="flex items-center justify-between gap-4 border-b border-[#f6efe2]/30 py-5">
          <Link href="/" className="text-sm font-semibold uppercase tracking-[.18em] sm:text-base">
            Keagile Design Studio
          </Link>
          <div className="flex items-center gap-6">
            <Link href="/#book" className="hidden text-sm underline decoration-white/40 underline-offset-4 sm:inline">Enquire</Link>
            <button
              type="button"
              aria-haspopup="dialog"
              aria-controls="studio-menu"
              className="flex min-h-11 cursor-pointer items-center gap-3 text-sm"
              onClick={() => menu.current?.showModal()}
            >
              Menu
              <span aria-hidden="true" className="h-2.5 w-6 border-y border-current" />
            </button>
          </div>
        </div>
      </div>
      <dialog
        id="studio-menu"
        ref={menu}
        aria-labelledby="studio-menu-title"
        className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-[#262018] text-[#f6efe2]"
      >
        <div className="mx-auto flex min-h-full max-w-[1440px] flex-col px-5 py-5 sm:px-8 md:px-12">
          <div className="flex items-center justify-between border-b border-white/25 pb-5">
            <h2 id="studio-menu-title" className="text-sm font-semibold uppercase tracking-[.18em]">Keagile Design Studio</h2>
            <button type="button" className="min-h-11 cursor-pointer px-3 text-sm" onClick={() => menu.current?.close()}>Close <span aria-hidden="true">×</span></button>
          </div>
          <div className="grid flex-1 items-center gap-10 py-12 md:grid-cols-[2fr_1fr]">
            <nav aria-label="Main navigation">
              <ul className="max-w-3xl">
                {links.map(([label, href]) => (
                  <li key={href} className="border-b border-white/25">
                    <Link href={href} onClick={() => menu.current?.close()} className="flex items-baseline justify-between gap-3 py-3 font-serif text-4xl hover:text-[#e8ca8f] sm:text-6xl">
                      {label}<span aria-hidden="true" className="font-sans text-xl">↗</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="text-sm leading-relaxed text-[#e1cfb2] md:justify-self-end">
              <p>Gauteng, South Africa</p>
              <div className="mt-4 flex gap-5">
                <a className="underline underline-offset-4" href={instagram}>Instagram</a>
                <a className="underline underline-offset-4" href={youtube}>YouTube</a>
              </div>
            </div>
          </div>
        </div>
      </dialog>
    </header>
  );
}
