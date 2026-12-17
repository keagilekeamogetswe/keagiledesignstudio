"use client";
import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import {
  ArrowUpRight,
  ArrowDown,
  ChevronLeft,
  ChevronRight,
  X,
  Mail,
  CheckCircle2,
  Compass,
  Sparkles,
  Tv,
  Layers,
  Ruler,
  Lamp,
} from "lucide-react";
import { instagram, youtube } from "./studio-content";
import { AppearanceSettings } from "../theme";

gsap.registerPlugin(useGSAP);

const ICON_PROPS = {
  action: {
    size: 16,
    strokeWidth: 1.75,
    className: "shrink-0",
    "aria-hidden": true,
  },
  ui: {
    size: 18,
    strokeWidth: 1.5,
    className: "shrink-0",
    "aria-hidden": true,
  },
  item: {
    size: 18,
    strokeWidth: 1.75,
    className: "shrink-0",
    "aria-hidden": true,
  },
};

const WORK_AND_SERVICES = [
  {
    id: "spaces-everyday-life",
    category: "INTERIORS & STYLING",
    title: "Spaces for everyday life",
    tagline: "Room transformations, spatial planning and material-led styling.",
    description:
      "Thoughtful room transformations, spatial layouts, and tactile styling grounded in Tswana heritage and calm, lived-in daily rhythms.",
    icon: Compass,
  },
  {
    id: "kganya-weave",
    category: "LIGHTING & OBJECTS",
    title: "Kganya Weave",
    tagline:
      "A sculptural linear light inspired by the rhythm of Setswana matlhoa.",
    description:
      "A sculptural lighting piece exploring woven rhythm, warm materiality, and craft-led form inspired by Setswana matlhoa.",
    icon: Sparkles,
  },
  {
    id: "homes-with-a-story",
    category: "TELEVISION & TRANSFORMATIONS",
    title: "Homes with a story",
    tagline: "Fast-turnaround renovations and styling for homes on screen.",
    description:
      "High-pace renovations, spatial resets, and cohesive styling crafted for family homes and broadcast transformations.",
    icon: Tv,
  },
  {
    id: "full-interior-design",
    category: "SERVICE",
    title: "Full interior design",
    tagline:
      "From spatial planning and material selection to technical drawings, sourcing and installation coordination.",
    description:
      "End-to-end residential and spatial design covering layout planning, material curation, technical documentation, procurement, and on-site installation coordination.",
    icon: Layers,
  },
  {
    id: "styling-spatial-concepts",
    category: "SERVICE",
    title: "Styling & spatial concepts",
    tagline:
      "Furniture, finishes and layouts for rooms that need a fresh direction or a considered finishing layer.",
    description:
      "Targeted furniture curation, surface finishes, and spatial reconfigurations for rooms needing renewed direction or a grounded finishing layer.",
    icon: Ruler,
  },
  {
    id: "bespoke-lighting-objects",
    category: "SERVICE",
    title: "Bespoke lighting & objects",
    tagline:
      "Lighting and object concepts developed through craft research, material studies and fabrication coordination.",
    description:
      "Custom lighting and functional objects shaped through craft research, material samples, and close fabrication oversight.",
    icon: Lamp,
  },
];

const STUDIO_HIGHLIGHTS = [
  "Tswana heritage & everyday livability",
  "BA in Interior Design (Inscape)",
  "Bespoke lighting & craft research",
  "Television home transformations",
  "Gauteng, South Africa",
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discovery & site audit",
    detail: "Walk the space, talk through how it’s used and agree on scope.",
  },
  {
    step: "02",
    title: "Concept & drawings",
    detail: "Develop the mood, samples, layouts and technical drawings.",
  },
  {
    step: "03",
    title: "Specifications & sourcing",
    detail:
      "Build the bill of quantities and coordinate suppliers and fabrication.",
  },
  {
    step: "04",
    title: "Styling & handover",
    detail: "Bring the finishes, furniture and details together on site.",
  },
];

const STUDIO_IMAGES = [
  {
    src: "/studio-materials.webp",
    alt: "Rattan, timber and clay materials in warm light",
    label: "Material studies",
  },
  {
    src: "/interior-sketch-panorama.webp",
    alt: "Panoramic interior design sketch",
    label: "Spatial concepts",
  },
  {
    src: "/img/interior-sketch-recreated.png",
    alt: "Recreated interior design sketch",
    label: "Design development",
  },
  {
    src: "/img/study-room-sketch.png",
    alt: "Study room interior design sketch",
    label: "Room studies",
  },
];

export default function KeagileDesignStudioPage() {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [selectedItem, setSelectedItem] = useState<
    (typeof WORK_AND_SERVICES)[number] | null
  >(null);
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [menuTab, setMenuTab] = useState<"navigation" | "appearance">("navigation");
  const menu = useRef<HTMLDialogElement>(null);
  const menuToggle = useRef<HTMLButtonElement>(null);
  const dialogMenuToggle = useRef<HTMLButtonElement>(null);
  const menuAnimation = useRef<gsap.core.Timeline | null>(null);
  const onMenuClosed = useRef<(() => void) | null>(null);
  const [formState, setFormState] = useState({
    enquiryType: "Private client",
    name: "",
    email: "",
    spaceType: "",
    location: "",
    timeline: "",
    budgetRange: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const finishMenuClose = () => {
    menu.current?.close();
    const callback = onMenuClosed.current;
    onMenuClosed.current = null;
    callback?.();
  };

  useGSAP(() => {
    const dialog = menu.current;
    const header = dialog?.parentElement;
    const menuBars = [
      menuToggle.current,
      dialogMenuToggle.current,
    ].flatMap((button) =>
      button
        ? Array.from(button.querySelectorAll<HTMLElement>("[data-menu-bar]"))
        : [],
    );
    const enquireButtons = header
      ? Array.from(
          header.querySelectorAll<HTMLElement>("[data-menu-enquire]"),
        )
      : [];
    const closeButtons = header
      ? Array.from(header.querySelectorAll<HTMLElement>("[data-menu-close]"))
      : [];
    if (
      !dialog ||
      menuBars.length !== 4 ||
      enquireButtons.length !== 2 ||
      closeButtons.length !== 2
    ) return;

    gsap.set(enquireButtons, { autoAlpha: 1, x: 0 });
    gsap.set(closeButtons, { autoAlpha: 0, x: -16 });
    menuAnimation.current = gsap.timeline({
      paused: true,
      onReverseComplete: finishMenuClose,
    })
      .fromTo(dialog, { clipPath: "inset(0% 0% 100% 0%)" }, {
        clipPath: "inset(0% 0% 0% 0%)",
        duration: 0.48,
        ease: "power3.inOut",
      })
      .fromTo(dialog.querySelectorAll("[data-menu-item]"), { opacity: 0, y: 12 }, {
        opacity: 1,
        y: 0,
        duration: 0.36,
        stagger: 0.075,
        ease: "power1.out",
        immediateRender: true,
      }, 0.12)
      .to([menuBars[0], menuBars[2]], {
        y: 4,
        rotation: 45,
        duration: 0.25,
      }, 0.12)
      .to([menuBars[1], menuBars[3]], {
        y: -4,
        rotation: -45,
        duration: 0.25,
      }, 0.12);
    menuAnimation.current
      .to(enquireButtons, {
        autoAlpha: 0,
        x: 24,
        duration: 0.28,
        ease: "power2.in",
      }, 0.1)
      .to(closeButtons, {
        autoAlpha: 1,
        x: 0,
        duration: 0.28,
        ease: "power2.out",
      }, 0.18);

    return () => { menuAnimation.current = null; };
  }, { scope: menu });

  const openMenu = () => {
    menu.current?.showModal();
    setIsNavOpen(true);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      menuAnimation.current?.pause().progress(1);
    } else {
      menuAnimation.current?.play();
    }
  };

  const closeMenu = () => {
    setIsNavOpen(false);
    if (
      !menuAnimation.current?.progress() ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      menuAnimation.current?.pause().progress(0, true);
      finishMenuClose();
    } else {
      menuAnimation.current.reverse();
    }
  };

  const openEnquiryFromMenu = () => {
    onMenuClosed.current = () => setIsEnquiryOpen(true);
    closeMenu();
  };

  const nextStep = () => {
    setActiveStepIndex((prev) => (prev + 1) % PROCESS_STEPS.length);
  };

  const prevStep = () => {
    setActiveStepIndex(
      (prev) => (prev - 1 + PROCESS_STEPS.length) % PROCESS_STEPS.length,
    );
  };

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setIsEnquiryOpen(false);
      setFormState({
        enquiryType: "Private client",
        name: "",
        email: "",
        spaceType: "",
        location: "",
        timeline: "",
        budgetRange: "",
        message: "",
      });
    }, 1800);
  };

  const currentStep = PROCESS_STEPS[activeStepIndex];

  return (
    <div className="studio-home min-h-screen bg-[#111111] text-[#F5F4F0] font-sans antialiased selection:bg-[#C6BEA8] selection:text-[#111111]">
      {/* Navigation */}
      <header className="sticky top-0 z-40 bg-[#111111]/90 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto flex h-20 items-center justify-between gap-4 px-4 sm:px-6 md:px-12">
          <Link
            href="/"
            className="min-w-0 flex-1 truncate text-sm font-normal uppercase tracking-[0.18em] text-white sm:flex-none sm:text-base"
          >
            KEAGILE DESIGN STUDIO
          </Link>

          <div className="flex items-center gap-3">
            <div className="relative h-10 w-[5.5rem] shrink-0">
              <button
                type="button"
                data-menu-enquire
                aria-hidden={isNavOpen}
                tabIndex={isNavOpen ? -1 : 0}
                onClick={() => setIsEnquiryOpen(true)}
                className="absolute inset-0 flex h-full w-full cursor-pointer items-center justify-center rounded-full bg-gradient-to-r from-[#D5CEC0] to-[#B0A899] text-sm font-medium text-[#111111] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6BEA8]"
              >
                Enquire
              </button>
              <button
                type="button"
                data-menu-close
                aria-hidden={!isNavOpen}
                tabIndex={isNavOpen ? 0 : -1}
                onClick={closeMenu}
                className="absolute inset-0 flex h-full w-full cursor-pointer items-center justify-center rounded-full text-sm font-medium text-neutral-200 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6BEA8]"
              >
                Close
              </button>
            </div>
            <button
              ref={menuToggle}
              type="button"
              onClick={() => (isNavOpen ? closeMenu() : openMenu())}
              aria-label={isNavOpen ? "Close menu" : "Open menu"}
              aria-expanded={isNavOpen}
              aria-controls="home-navigation"
              className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-neutral-200 hover:border-white hover:text-white transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6BEA8]"
            >
              <span aria-hidden="true" className="grid h-4 w-5 place-items-center">
                <span
                  data-menu-bar="top"
                  className="relative -top-[3px] col-start-1 row-start-1 h-px w-full bg-current"
                />
                <span
                  data-menu-bar="bottom"
                  className="relative top-[3px] col-start-1 row-start-1 h-px w-full bg-current"
                />
              </span>
            </button>
          </div>
        </div>

        <dialog
          id="home-navigation"
          ref={menu}
          aria-labelledby="home-navigation-title"
          onCancel={(event) => {
            event.preventDefault();
            closeMenu();
          }}
          className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden border-0 bg-[#111111] p-0 text-[#F5F4F0] backdrop:bg-transparent"
        >
          <div className="mx-auto flex h-full w-full max-w-7xl flex-col px-4 sm:px-6 md:px-12">
            <div className="flex h-20 items-center justify-between gap-4 border-b border-white/25">
              <Link
                href="/"
                className="min-w-0 flex-1 truncate text-sm font-normal uppercase tracking-[0.18em] text-white sm:flex-none sm:text-base"
              >
                KEAGILE DESIGN STUDIO
              </Link>
              <div className="flex items-center gap-3">
                <div className="relative h-10 w-[5.5rem] shrink-0">
                  <button
                    type="button"
                    data-menu-enquire
                    aria-hidden={isNavOpen}
                    tabIndex={isNavOpen ? -1 : 0}
                    onClick={openEnquiryFromMenu}
                    className="absolute inset-0 flex h-full w-full cursor-pointer items-center justify-center rounded-full bg-gradient-to-r from-[#D5CEC0] to-[#B0A899] text-sm font-medium text-[#111111] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6BEA8]"
                  >
                    Enquire
                  </button>
                  <button
                    type="button"
                    data-menu-close
                    aria-hidden={!isNavOpen}
                    tabIndex={isNavOpen ? 0 : -1}
                    onClick={closeMenu}
                    className="absolute inset-0 flex h-full w-full cursor-pointer items-center justify-center rounded-full text-sm font-medium text-neutral-200 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6BEA8]"
                  >
                    Close
                  </button>
                </div>
                <button
                  ref={dialogMenuToggle}
                  type="button"
                  onClick={closeMenu}
                  aria-label="Close menu"
                  aria-expanded={isNavOpen}
                  aria-controls="home-navigation"
                  className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/15 text-neutral-200 transition-colors hover:border-white hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6BEA8]"
                >
                  <span
                    aria-hidden="true"
                    className="grid h-4 w-5 place-items-center"
                  >
                    <span
                      data-menu-bar="top"
                      className="relative -top-[3px] col-start-1 row-start-1 h-px w-full bg-current"
                    />
                    <span
                      data-menu-bar="bottom"
                      className="relative top-[3px] col-start-1 row-start-1 h-px w-full bg-current"
                    />
                  </span>
                </button>
              </div>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto">
              <div role="tablist" aria-label="Menu sections" className="flex gap-6 border-b border-white/25 py-4">
                <button
                  type="button"
                  role="tab"
                  id="home-navigation-tab"
                  aria-selected={menuTab === "navigation"}
                  tabIndex={menuTab === "navigation" ? 0 : -1}
                  aria-controls="home-navigation-panel"
                  onClick={() => setMenuTab("navigation")}
                  onKeyDown={(event) => {
                    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
                    event.preventDefault();
                    const nextTab = menuTab === "navigation" ? "appearance" : "navigation";
                    setMenuTab(nextTab);
                    document.getElementById(`home-${nextTab}-tab`)?.focus();
                  }}
                  className="cursor-pointer text-sm underline decoration-transparent underline-offset-8 aria-selected:decoration-current"
                >
                  Explore
                </button>
                <button
                  type="button"
                  role="tab"
                  id="home-appearance-tab"
                  aria-selected={menuTab === "appearance"}
                  tabIndex={menuTab === "appearance" ? 0 : -1}
                  aria-controls="home-navigation-panel"
                  onClick={() => setMenuTab("appearance")}
                  onKeyDown={(event) => {
                    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
                    event.preventDefault();
                    const nextTab = menuTab === "navigation" ? "appearance" : "navigation";
                    setMenuTab(nextTab);
                    document.getElementById(`home-${nextTab}-tab`)?.focus();
                  }}
                  className="cursor-pointer text-sm underline decoration-transparent underline-offset-8 aria-selected:decoration-current"
                >
                  Appearance
                </button>
              </div>
              <div id="home-navigation-panel" role="tabpanel" aria-labelledby={menuTab === "navigation" ? "home-navigation-tab" : "home-appearance-tab"} className="py-8">
              {menuTab === "navigation" ? (
              <div className="grid min-h-full items-center gap-10 md:grid-cols-[2fr_1fr]">
                <nav aria-label="Main navigation" className="max-w-3xl">
                  <ul>
                    {[
                      ["The studio", "#studio"],
                      ["Selected work & services", "#work"],
                      ["How we work", "#process"],
                      ["Press & film", "#press"],
                      ["Contact", "#book"],
                    ].map(([label, href]) => (
                      <li
                        key={href}
                        data-menu-item
                        className="border-b border-white/25"
                      >
                        <a
                          href={href}
                          onClick={closeMenu}
                          className="flex min-h-16 items-baseline justify-between gap-3 py-3 text-4xl tracking-tight hover:text-[#C6BEA8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6BEA8] sm:text-6xl"
                        >
                          {label}
                          <span aria-hidden="true" className="font-sans text-xl">
                            ↗
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
                <div className="text-sm leading-relaxed text-neutral-300 md:justify-self-end">
                  <p>Gauteng, South Africa</p>
                  <div className="mt-4 flex gap-5">
                    <a
                      className="underline underline-offset-4 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6BEA8]"
                      href={instagram}
                    >
                      Instagram
                    </a>
                    <a
                      className="underline underline-offset-4 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6BEA8]"
                      href={youtube}
                    >
                      YouTube
                    </a>
                  </div>
                </div>
                </div>
                ) : (
                  <AppearanceSettings />
                )}
                </div>
              </div>
            </div>
        </dialog>
      </header>

      {/* Hero Section */}
      <section
        id="main-content"
        className="relative isolate flex min-h-[78svh] items-center overflow-hidden border-b border-white/10"
      >
        <Image
          src="/studio-morning.webp"
          alt=""
          fill
          preload
          sizes="100vw"
          className="object-cover object-center opacity-55"
        />
        <div className="studio-home-hero-shade-main absolute inset-0 bg-gradient-to-r from-[#111111] via-[#111111]/80 to-[#111111]/25" aria-hidden="true" />
        <div className="studio-home-hero-shade-bottom absolute inset-0 bg-gradient-to-t from-[#111111]/75 via-transparent to-[#111111]/35" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto w-full px-6 md:px-12 py-24 md:py-36">
          <p className="text-xs md:text-sm uppercase tracking-[0.25em] text-[#C6BEA8] mb-6">
            INTERIOR DESIGN · STYLING · SPATIAL CONCEPTS
          </p>
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light tracking-tight text-white max-w-4xl leading-[1.05]">
            Rooms that feel like morning.
          </h1>
          <p className="mt-6 text-lg md:text-xl text-neutral-300 font-light max-w-2xl leading-relaxed">
            Interiors and bespoke objects shaped by Tswana heritage and the way
            we live today.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-6">
            <button
              onClick={() => setIsEnquiryOpen(true)}
              className="px-7 py-3.5 rounded-full bg-gradient-to-r from-[#D5CEC0] to-[#B0A899] text-[#111111] font-medium text-sm flex items-center gap-2 hover:opacity-90 transition-opacity cursor-pointer"
            >
              Book a Design Consultation
              <ArrowUpRight {...ICON_PROPS.action} />
            </button>
            <a
              href="#work"
              className="text-sm text-neutral-300 hover:text-white inline-flex items-center gap-1.5 underline underline-offset-4 transition-colors"
            >
              <span>View Work</span>
              <ArrowDown {...ICON_PROPS.action} />
            </a>
          </div>

          <div className="mt-14 pt-8 border-t border-white/10 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs">
            <span className="uppercase tracking-[0.2em] text-neutral-400">
              RECOGNITION
            </span>
            <a
              href="https://visi.co.za/nandos-hot-young-designer-2026-finalists/"
              className="text-neutral-200 hover:text-[#C6BEA8] inline-flex items-center gap-1 transition-colors"
            >
              <span>Nando’s Hot Young Designer · 2026 Top 10</span>
              <ArrowUpRight {...ICON_PROPS.action} />
            </a>
            <a
              href="https://www.linkedin.com/posts/kulani-keagile-076a85147_im-m-beyond-thrilled-to-share-that-reno-activity-7237395594527309824-uQk1"
              className="text-neutral-200 hover:text-[#C6BEA8] inline-flex items-center gap-1 transition-colors"
            >
              <span>Reno Race · SABC</span>
              <ArrowUpRight {...ICON_PROPS.action} />
            </a>
          </div>
        </div>
      </section>

      {/* The Studio & Highlights */}
      <section id="studio" className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-28 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-7">
            <span className="text-xs uppercase tracking-[0.2em] text-neutral-400 block mb-4">
              THE STUDIO
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-light leading-snug text-white mb-6">
              Rooted in heritage. Made for everyday life.
            </h2>
            <p className="text-base md:text-lg text-neutral-300 font-light leading-relaxed mb-5">
              Kulani Keagile founded the studio to bring her Tswana heritage and
              training in interior design into the same practice, from the way a
              room is laid out to the materials that make it feel like home.
            </p>
            <p className="text-base md:text-lg text-neutral-400 font-light leading-relaxed">
              Based in Gauteng, Kulani holds a BA in Interior Design from
              Inscape. Her work spans interiors, bespoke lighting and home
              transformations for television.
            </p>
          </div>

          <div className="lg:col-span-5 bg-[#181818] border border-white/10 rounded-2xl p-8">
            <span className="text-xs uppercase tracking-[0.2em] text-[#C6BEA8] block mb-6">
              Practice notes
            </span>
            <ul className="space-y-4">
              {STUDIO_HIGHLIGHTS.map((item) => (
                <li
                  key={item}
                  className="flex items-center justify-between text-base text-neutral-200 border-b border-white/5 pb-3 last:border-none last:pb-0"
                >
                  <span>{item}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C6BEA8]" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-label="Studio imagery" className="border-b border-white/10 bg-[#151515]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-20">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] text-neutral-400 block mb-3">
                Material, light & layout
              </span>
              <h2 className="text-2xl md:text-3xl font-light text-white">
                Ideas taking shape
              </h2>
            </div>
            <p className="max-w-md text-sm text-neutral-400">
              A glimpse into the materials and studies behind the studio’s work.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
            {STUDIO_IMAGES.map((image) => (
              <figure key={image.src}>
                <div className="relative aspect-[4/5] overflow-hidden bg-[#222222]">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(min-width: 768px) 25vw, 50vw"
                    className="object-cover transition-transform duration-500 hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="mt-3 text-xs uppercase tracking-[0.16em] text-neutral-400">
                  {image.label}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Selected Work & Services */}
      <section id="work" className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-28">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] text-neutral-400 block mb-3">
                Selected work & Services
              </span>
              <h2 className="text-3xl md:text-4xl font-light text-white">
                Spaces, lighting & studio services
              </h2>
            </div>
            <p className="text-sm text-neutral-400 max-w-md">
              Select an item to read the brief or start a project enquiry
              tailored to that scope.
            </p>
          </div>

          <div className="divide-y divide-white/10 border-t border-b border-white/10">
            {WORK_AND_SERVICES.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setSelectedItem(item)}
                  className="w-full py-7 flex items-center justify-between text-left group hover:bg-white/[0.02] px-4 -mx-4 rounded-lg transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-5">
                    <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#C6BEA8] group-hover:bg-[#C6BEA8] group-hover:text-[#111111] transition-colors">
                      <Icon {...ICON_PROPS.item} />
                    </div>
                    <div>
                      <span className="text-[11px] uppercase tracking-[0.18em] text-[#C6BEA8] block mb-0.5">
                        {item.category}
                      </span>
                      <h3 className="text-xl md:text-2xl font-light text-white group-hover:text-[#C6BEA8] transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-sm text-neutral-400 mt-1 hidden sm:block">
                        {item.tagline}
                      </p>
                    </div>
                  </div>
                  <div className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-neutral-400 group-hover:border-white group-hover:text-white transition-colors">
                    <ArrowUpRight {...ICON_PROPS.action} />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* How We Work Stepper */}
      <section id="process" className="border-b border-white/10 bg-[#151515]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-28">
          <div className="flex items-center justify-between mb-12">
            <span className="text-xs uppercase tracking-[0.2em] text-neutral-400">
              How we work
            </span>
            <span className="text-sm font-mono text-neutral-400">
              {currentStep.step} /{" "}
              {String(PROCESS_STEPS.length).padStart(2, "0")}
            </span>
          </div>

          <div className="min-h-[200px] flex flex-col justify-between">
            <div>
              <blockquote className="text-2xl sm:text-3xl md:text-4xl font-light text-white leading-snug max-w-4xl mb-6">
                {currentStep.title}
              </blockquote>
              <p className="text-base md:text-lg text-neutral-400 font-light max-w-3xl leading-relaxed">
                {currentStep.detail}
              </p>
            </div>

            <div className="flex items-center gap-3 mt-10">
              <button
                onClick={prevStep}
                aria-label="Previous step"
                className="w-11 h-11 rounded-full border border-white/15 flex items-center justify-center text-neutral-300 hover:border-white hover:text-white transition-colors cursor-pointer"
              >
                <ChevronLeft {...ICON_PROPS.ui} />
              </button>
              <button
                onClick={nextStep}
                aria-label="Next step"
                className="w-11 h-11 rounded-full border border-white/15 flex items-center justify-center text-neutral-300 hover:border-white hover:text-white transition-colors cursor-pointer"
              >
                <ChevronRight {...ICON_PROPS.ui} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer & Press */}
      <footer id="press" className="bg-[#111111]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pb-16 border-b border-white/10">
            <div id="book">
              <span className="text-xs text-neutral-400 block mb-3">
                Let’s talk about your project.
              </span>
              <h2 className="text-3xl md:text-4xl font-light text-white mb-4">
                Rooms that feel like morning.
              </h2>
              <p className="text-sm text-neutral-400 max-w-md mb-7 leading-relaxed">
                For a design consultation, a product collaboration or a press
                enquiry, tell us a little about what you have in mind.
              </p>
              <button
                onClick={() => setIsEnquiryOpen(true)}
                className="px-7 py-3 rounded-full bg-gradient-to-r from-[#D5CEC0] to-[#B0A899] text-[#111111] text-sm font-medium hover:opacity-90 transition-opacity cursor-pointer"
              >
                Prepare enquiry
              </button>
            </div>

            <div className="md:pl-16">
              <span className="text-xs uppercase tracking-[0.2em] text-neutral-400 block mb-4">
                Press & film
              </span>
              <ul className="space-y-3.5 text-base font-light text-neutral-200">
                <li>
                  <a
                    href="https://visi.co.za/nandos-hot-young-designer-2026-finalists/"
                    className="hover:text-white inline-flex items-center gap-1.5 transition-colors"
                  >
                    <span className="relative block h-7 w-16 shrink-0">
                      <Image
                        src="/img/visi.webp"
                        alt=""
                        fill
                        sizes="64px"
                        className="object-contain"
                      />
                    </span>
                    <span>VISI Kganya Weave and the 2026 finalists</span>
                    <ArrowUpRight {...ICON_PROPS.action} />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/posts/kulani-keagile-076a85147_im-m-beyond-thrilled-to-share-that-reno-activity-7237395594527309824-uQk1"
                    className="hover:text-white inline-flex items-center gap-1.5 transition-colors"
                  >
                    <span className="relative block h-7 w-16 shrink-0">
                      <Image
                        src="/img/reno.logo.png"
                        alt=""
                        fill
                        sizes="64px"
                        className="object-contain"
                      />
                    </span>
                    <span>
                      KULANI KEAGILE Designing for families on Reno Race
                    </span>
                    <ArrowUpRight {...ICON_PROPS.action} />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.youtube.com/@KulaniKeagile229"
                    className="hover:text-white inline-flex items-center gap-1.5 transition-colors"
                  >
                    <span>YOUTUBE Behind the scenes with Kulani</span>
                    <ArrowUpRight {...ICON_PROPS.action} />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-xs text-neutral-400">
            <div>
              <p className="text-neutral-200 font-medium">
                Keagile Design Studio
              </p>
              <p className="mt-1">Gauteng, South Africa</p>
            </div>

            <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
              <a
                href="https://www.instagram.com/keagiledesignstudio/"
                className="hover:text-white inline-flex items-center gap-1 transition-colors"
              >
                <span>Instagram</span>
                <ArrowUpRight {...ICON_PROPS.action} />
              </a>
              <a
                href="https://www.youtube.com/@KulaniKeagile229"
                className="hover:text-white inline-flex items-center gap-1 transition-colors"
              >
                <span>YouTube</span>
                <ArrowUpRight {...ICON_PROPS.action} />
              </a>
              <a
                href="#book"
                onClick={(e) => {
                  e.preventDefault();
                  setIsEnquiryOpen(true);
                }}
                className="hover:text-white transition-colors"
              >
                Contact
              </a>
              <span>© 2026 Keagile Design Studio</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Work & Service Detail Modal */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#1A1A1A] border border-white/15 rounded-2xl max-w-lg w-full p-8 relative">
            <button
              onClick={() => setSelectedItem(null)}
              className="absolute top-6 right-6 text-neutral-400 hover:text-white cursor-pointer"
              aria-label="Close modal"
            >
              <X {...ICON_PROPS.ui} />
            </button>
            <span className="text-xs uppercase tracking-[0.2em] text-[#C6BEA8]">
              {selectedItem.category}
            </span>
            <h3 className="text-2xl font-light text-white mt-2 mb-4">
              {selectedItem.title}
            </h3>
            <p className="text-neutral-300 text-sm leading-relaxed mb-8">
              {selectedItem.description}
            </p>
            <div className="flex items-center justify-between pt-4 border-t border-white/10">
              <a
                href="#book"
                onClick={(e) => {
                  e.preventDefault();
                  setSelectedItem(null);
                  setIsEnquiryOpen(true);
                }}
                className="text-sm text-neutral-400 hover:text-white flex items-center gap-2"
              >
                <Mail {...ICON_PROPS.ui} />
                Contact studio
              </a>
              <button
                onClick={() => {
                  const title = selectedItem.title;
                  setSelectedItem(null);
                  setFormState((prev) => ({
                    ...prev,
                    message: `Interested in: ${title}`,
                  }));
                  setIsEnquiryOpen(true);
                }}
                className="px-5 py-2.5 rounded-full bg-[#C6BEA8] text-[#111111] text-sm font-medium hover:opacity-90 cursor-pointer"
              >
                Prepare enquiry
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Enquiry Modal */}
      {isEnquiryOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#181818] border border-white/15 rounded-2xl max-w-lg w-full p-8 relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setIsEnquiryOpen(false)}
              className="absolute top-6 right-6 text-neutral-400 hover:text-white cursor-pointer"
              aria-label="Close enquiry form"
            >
              <X {...ICON_PROPS.ui} />
            </button>

            <h3 className="text-2xl font-light text-white mb-1">
              Let’s talk about your project.
            </h3>
            <p className="text-sm text-neutral-400 mb-6">
              For a design consultation, a product collaboration or a press
              enquiry, tell us a little about what you have in mind.
            </p>

            {submitted ? (
              <div className="py-12 text-center">
                <CheckCircle2
                  size={40}
                  strokeWidth={1.5}
                  className="text-[#C6BEA8] mx-auto mb-3 shrink-0"
                  aria-hidden="true"
                />
                <p className="text-lg text-white font-light">
                  Enquiry prepared.
                </p>
                <p className="text-sm text-neutral-400 mt-1">
                  Keagile Design Studio will review your project details
                  shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs text-neutral-400 mb-1">
                    Enquiry type
                  </label>
                  <select
                    value={formState.enquiryType}
                    onChange={(e) =>
                      setFormState({
                        ...formState,
                        enquiryType: e.target.value,
                      })
                    }
                    className="w-full bg-[#181818] border-b border-white/25 py-2 text-sm text-white focus:outline-none focus:border-[#C6BEA8]"
                  >
                    <option value="Private client">Private client</option>
                    <option value="Brand, press or collaboration">
                      Brand, press or collaboration
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-neutral-400 mb-1">
                    Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) =>
                      setFormState({ ...formState, name: e.target.value })
                    }
                    className="w-full bg-transparent border-b border-white/25 py-2 text-sm text-white focus:outline-none focus:border-[#C6BEA8]"
                  />
                </div>

                <div>
                  <label className="block text-xs text-neutral-400 mb-1">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) =>
                      setFormState({ ...formState, email: e.target.value })
                    }
                    className="w-full bg-transparent border-b border-white/25 py-2 text-sm text-white focus:outline-none focus:border-[#C6BEA8]"
                  />
                </div>

                <div>
                  <label className="block text-xs text-neutral-400 mb-1">
                    Space type *
                  </label>
                  <select
                    required
                    value={formState.spaceType}
                    onChange={(e) =>
                      setFormState({ ...formState, spaceType: e.target.value })
                    }
                    className="w-full bg-[#181818] border-b border-white/25 py-2 text-sm text-white focus:outline-none focus:border-[#C6BEA8]"
                  >
                    <option value="">Select a type</option>
                    <option value="Home">Home</option>
                    <option value="Commercial space">Commercial space</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-neutral-400 mb-1">
                      Location
                    </label>
                    <input
                      type="text"
                      value={formState.location}
                      onChange={(e) =>
                        setFormState({ ...formState, location: e.target.value })
                      }
                      className="w-full bg-transparent border-b border-white/25 py-2 text-sm text-white focus:outline-none focus:border-[#C6BEA8]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-neutral-400 mb-1">
                      Timeline
                    </label>
                    <input
                      type="text"
                      value={formState.timeline}
                      onChange={(e) =>
                        setFormState({ ...formState, timeline: e.target.value })
                      }
                      className="w-full bg-transparent border-b border-white/25 py-2 text-sm text-white focus:outline-none focus:border-[#C6BEA8]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-neutral-400 mb-1">
                    Budget range
                  </label>
                  <input
                    type="text"
                    value={formState.budgetRange}
                    onChange={(e) =>
                      setFormState({
                        ...formState,
                        budgetRange: e.target.value,
                      })
                    }
                    className="w-full bg-transparent border-b border-white/25 py-2 text-sm text-white focus:outline-none focus:border-[#C6BEA8]"
                  />
                </div>

                <div>
                  <label className="block text-xs text-neutral-400 mb-1">
                    Tell us about it *
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={formState.message}
                    onChange={(e) =>
                      setFormState({ ...formState, message: e.target.value })
                    }
                    className="w-full bg-transparent border-b border-white/25 py-2 text-sm text-white focus:outline-none focus:border-[#C6BEA8] resize-none"
                  />
                </div>

                <div className="pt-4">
                  <button
                    type="submit"
                    className="w-full py-3 rounded-full bg-gradient-to-r from-[#D5CEC0] to-[#B0A899] text-[#111111] text-sm font-medium hover:opacity-90 transition-opacity cursor-pointer"
                  >
                    Prepare enquiry
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
