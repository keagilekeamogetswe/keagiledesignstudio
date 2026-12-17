"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { instagram, youtube } from "./studio-content";
import { AppearanceSettings } from "../theme";

gsap.registerPlugin(useGSAP);

const links = [
  ["The Studio", "/#studio"],
  ["Selected Work", "/#selected-work"],
  ["Services", "/#services"],
  ["Press & Film", "/#press"],
  ["Contact", "/#book"],
];

function MenuIcon() {
  return (
    <span aria-hidden="true" className="grid h-4 w-6 shrink-0 place-items-center">
      <span data-menu-bar="top" className="relative -top-[4px] col-start-1 row-start-1 h-px w-full bg-current" />
      <span data-menu-bar="bottom" className="relative top-[4px] col-start-1 row-start-1 h-px w-full bg-current" />
    </span>
  );
}

export default function StudioMenu() {
  const pathname = usePathname();
  const menu = useRef<HTMLDialogElement>(null);
  const animation = useRef<gsap.core.Timeline | null>(null);
  const [menuTab, setMenuTab] = useState<"navigation" | "appearance">("navigation");

  useGSAP(() => {
    const dialog = menu.current;
    if (!dialog) return;

    animation.current = gsap.timeline({
      paused: true,
      onReverseComplete: () => dialog.close(),
    })
      .fromTo(dialog, { clipPath: "inset(0% 0% 100% 0%)" }, {
        clipPath: "inset(0% 0% 0% 0%)",
        duration: 0.48,
        ease: "power3.inOut",
      })
      .to(dialog.querySelector('[data-menu-bar="top"]'), { y: 4, rotation: 45, duration: 0.25 }, 0.12)
      .to(dialog.querySelector('[data-menu-bar="bottom"]'), { y: -4, rotation: -45, duration: 0.25 }, 0.12)
      .fromTo(dialog.querySelectorAll("[data-menu-item]"), { opacity: 0, y: 12 }, {
        opacity: 1,
        y: 0,
        duration: 0.36,
        stagger: 0.075,
        ease: "power1.out",
        immediateRender: true,
      });

    return () => { animation.current = null; };
  }, { scope: menu });

  function openMenu() {
    menu.current?.showModal();
    const timeline = animation.current;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      timeline?.pause().progress(1);
    } else {
      timeline?.play();
    }
  }

  function closeMenu() {
    const timeline = animation.current;
    if (!timeline?.progress() || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      timeline?.pause().progress(0, true);
      menu.current?.close();
    } else {
      timeline.reverse();
    }
  }

  if (pathname === "/" || pathname === "/home") return null;

  return (
    <header className="studio-site-header relative z-20 text-[#f3efea]">
      <div className="studio-editorial-shell">
        <div className="flex items-center justify-between gap-4 border-b border-[#f6efe2]/30 py-5">
          <Link href="/" className="text-sm font-semibold uppercase tracking-[.18em] sm:text-base">
            Keagile Design Studio
          </Link>
          <div className="flex items-center gap-6">
            <button
              type="button"
              aria-haspopup="dialog"
              aria-controls="studio-menu"
              className="flex min-h-11 cursor-pointer items-center gap-3 text-sm"
              onClick={openMenu}
            >
              Menu
              <MenuIcon />
            </button>
          </div>
        </div>
      </div>
      <dialog
        id="studio-menu"
        ref={menu}
        aria-labelledby="studio-menu-title"
        onCancel={(event) => {
          event.preventDefault();
          closeMenu();
        }}
        className="studio-page m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-[#1a1918] backdrop:bg-transparent"
      >
        <div className="studio-editorial-shell flex min-h-full flex-col py-5">
          <div className="flex items-center justify-between gap-4 border-b border-white/25 pb-5">
            <h2 id="studio-menu-title" className="text-sm font-semibold uppercase tracking-[.18em] sm:text-base">Keagile Design Studio</h2>
            <button type="button" className="flex min-h-11 cursor-pointer items-center gap-3 text-sm" onClick={closeMenu}>
              Close
              <MenuIcon />
            </button>
          </div>
          <div role="tablist" aria-label="Menu sections" className="flex gap-6 border-b border-white/25 py-4">
            <button
              type="button"
              role="tab"
              id="studio-navigation-tab"
              aria-selected={menuTab === "navigation"}
              tabIndex={menuTab === "navigation" ? 0 : -1}
              aria-controls="studio-navigation-panel"
              onClick={() => setMenuTab("navigation")}
              onKeyDown={(event) => {
                if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
                event.preventDefault();
                const nextTab = menuTab === "navigation" ? "appearance" : "navigation";
                setMenuTab(nextTab);
                document.getElementById(`studio-${nextTab}-tab`)?.focus();
              }}
              className="cursor-pointer text-sm underline decoration-transparent underline-offset-8 aria-selected:decoration-current"
            >
              Explore
            </button>
            <button
              type="button"
              role="tab"
              id="studio-appearance-tab"
              aria-selected={menuTab === "appearance"}
              tabIndex={menuTab === "appearance" ? 0 : -1}
              aria-controls="studio-navigation-panel"
              onClick={() => setMenuTab("appearance")}
              onKeyDown={(event) => {
                if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
                event.preventDefault();
                const nextTab = menuTab === "navigation" ? "appearance" : "navigation";
                setMenuTab(nextTab);
                document.getElementById(`studio-${nextTab}-tab`)?.focus();
              }}
              className="cursor-pointer text-sm underline decoration-transparent underline-offset-8 aria-selected:decoration-current"
            >
              Appearance
            </button>
          </div>
          <div id="studio-navigation-panel" role="tabpanel" aria-labelledby={menuTab === "navigation" ? "studio-navigation-tab" : "studio-appearance-tab"} className="grid flex-1 items-center gap-10 py-8 md:grid-cols-[2fr_1fr]">
            {menuTab === "navigation" ? (
            <>
            <nav aria-label="Main navigation">
              <ul className="max-w-3xl">
                {links.map(([label, href]) => (
                  <li key={href} data-menu-item className="border-b border-white/25">
                    <Link href={href} onNavigate={closeMenu} className="flex items-baseline justify-between gap-3 py-3 text-4xl tracking-tight hover:text-[#dfbd91] sm:text-6xl">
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
            </>
            ) : (
              <AppearanceSettings />
            )}
          </div>
        </div>
      </dialog>
    </header>
  );
}
