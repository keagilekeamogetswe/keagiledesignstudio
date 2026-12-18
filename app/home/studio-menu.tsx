"use client";

import Link from "next/link";
import { useRef, useState, type RefObject } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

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

function HeaderActions({
  isOpen,
  closeMenu,
  openMenu,
  menuToggle,
  dialog = false,
}: {
  isOpen: boolean;
  closeMenu: () => void;
  openMenu?: () => void;
  menuToggle: RefObject<HTMLButtonElement | null>;
  dialog?: boolean;
}) {
  return (
    <div className="flex items-center gap-3">
      <div className="relative h-10 w-[5.5rem] shrink-0">
        <Link
          href="/#book"
          data-menu-enquire
          aria-hidden={isOpen}
          tabIndex={isOpen ? -1 : 0}
          onNavigate={dialog ? closeMenu : undefined}
          className="absolute inset-0 flex items-center justify-center rounded-full bg-gradient-to-r from-[#D5CEC0] to-[#B0A899] text-sm font-medium text-[#111111] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6BEA8]"
        >
          Enquire
        </Link>
        <button
          type="button"
          data-menu-close
          aria-hidden={!isOpen}
          tabIndex={isOpen ? 0 : -1}
          onClick={closeMenu}
          className="absolute inset-0 flex cursor-pointer items-center justify-center rounded-full text-sm font-medium text-foreground hover:text-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          Close
        </button>
      </div>
      <button
        ref={menuToggle}
        type="button"
        onClick={isOpen ? closeMenu : openMenu}
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        aria-controls="studio-menu"
        className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--line)] text-foreground transition-colors hover:border-[var(--foreground)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        <MenuIcon />
      </button>
    </div>
  );
}

export default function StudioMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);
  const header = useRef<HTMLElement>(null);
  const menuToggle = useRef<HTMLButtonElement>(null);
  const dialogMenuToggle = useRef<HTMLButtonElement>(null);
  const animation = useRef<gsap.core.Timeline | null>(null);

  useGSAP(() => {
    const dialog = menu.current;
    const root = header.current;
    if (!dialog || !root) return;

    const bars = Array.from(root.querySelectorAll<HTMLElement>("[data-menu-bar]"));
    const enquireButtons = Array.from(root.querySelectorAll<HTMLElement>("[data-menu-enquire]"));
    const closeButtons = Array.from(root.querySelectorAll<HTMLElement>("[data-menu-close]"));
    if (bars.length !== 4 || enquireButtons.length !== 2 || closeButtons.length !== 2) {
      throw new Error("Studio navigation controls could not be initialized.");
    }

    gsap.set(enquireButtons, { autoAlpha: 1, x: 0 });
    gsap.set(closeButtons, { autoAlpha: 0, x: -16 });

    animation.current = gsap.timeline({
      paused: true,
      onReverseComplete: () => {
        dialog.close();
        setIsOpen(false);
      },
    })
      .fromTo(dialog, { clipPath: "inset(0% 0% 100% 0%)" }, {
        clipPath: "inset(0% 0% 0% 0%)",
        duration: 0.48,
        ease: "power3.inOut",
      })
      .to([bars[0], bars[2]], { y: 4, rotation: 45, duration: 0.25 }, 0.12)
      .to([bars[1], bars[3]], { y: -4, rotation: -45, duration: 0.25 }, 0.12)
      .fromTo(dialog.querySelectorAll("[data-menu-item]"), { opacity: 0, y: 12 }, {
        opacity: 1,
        y: 0,
        duration: 0.36,
        stagger: 0.075,
        ease: "power1.out",
        immediateRender: true,
      }, 0.12)
      .to(enquireButtons, { autoAlpha: 0, x: 24, duration: 0.28, ease: "power2.in" }, 0.1)
      .to(closeButtons, { autoAlpha: 1, x: 0, duration: 0.28, ease: "power2.out" }, 0.18);

    return () => { animation.current = null; };
  }, { scope: header });

  function openMenu() {
    menu.current?.showModal();
    setIsOpen(true);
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
      setIsOpen(false);
    } else {
      timeline.reverse();
    }
  }

  return (
    <header ref={header} className="studio-site-header sticky top-0 z-40 bg-background/90 text-foreground backdrop-blur-md">
      <div className="studio-editorial-shell flex h-20 items-center justify-between gap-4 border-b border-[var(--line)]">
        <Link href="/" className="min-w-0 flex-1 truncate text-sm font-normal uppercase tracking-[0.18em] sm:flex-none sm:text-base">
          KEAGILE DESIGN STUDIO
        </Link>
        <HeaderActions
          isOpen={isOpen}
          openMenu={openMenu}
          closeMenu={closeMenu}
          menuToggle={menuToggle}
        />
      </div>
      <dialog
        id="studio-menu"
        ref={menu}
        aria-labelledby="studio-menu-title"
        onCancel={(event) => {
          event.preventDefault();
          closeMenu();
        }}
        className="studio-page fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto border-0 p-0 backdrop:bg-transparent"
      >
        <div className="studio-editorial-shell flex min-h-dvh flex-col">
          <div className="flex h-20 shrink-0 items-center justify-between gap-4 border-b border-[var(--line)]">
            <h2 id="studio-menu-title" className="min-w-0 flex-1 truncate text-sm font-normal uppercase tracking-[0.18em] sm:flex-none sm:text-base">
              KEAGILE DESIGN STUDIO
            </h2>
            <HeaderActions
              isOpen={isOpen}
              closeMenu={closeMenu}
              menuToggle={dialogMenuToggle}
              dialog
            />
          </div>
          <div className="flex flex-1 items-center py-8">
            <nav aria-label="Main navigation" className="w-full">
              <ul className="mx-auto w-full max-w-3xl">
                {links.map(([label, href]) => (
                  <li key={href} data-menu-item className="border-b border-[var(--line)]">
                    <Link
                      href={href}
                      onNavigate={closeMenu}
                      className="flex min-h-14 items-baseline justify-between gap-3 py-2 text-[clamp(1.75rem,5vw,3.75rem)] tracking-tight hover:text-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
                    >
                      {label}<span aria-hidden="true" className="font-sans text-xl">↗</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </dialog>
    </header>
  );
}
