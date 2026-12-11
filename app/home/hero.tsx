import Image from "next/image";
import HeroMotion from "./hero-motion";
import PhotoCarousel from "./photo-carousel";

const FEATURED_PROJECT = {
  image:
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85",
  alt: "A pale sofa, a low table and two round jute rugs in a white room",
};

const BENTO_TILES = [
  {
    image:
      "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=900&q=80",
    alt: "A single spindle-back wooden chair on a striped rug in a white room",
  },
  {
    image:
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=900&q=80",
    alt: "A white bed with linen pillows below a window",
  },
  {
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80",
    alt: "A living room seen past an oak shelf divider in soft daylight",
  },
];

function Photo({
  project,
  className,
}: {
  project: { image: string; alt: string };
  className: string;
}) {
  return (
    <div
      className={`relative overflow-hidden bg-[#262018] ${className}`}
    >
      <img
        src={project.image}
        alt={project.alt}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
      />
    </div>
  );
}

export default function HeroSection() {
  return (
    <section className="relative isolate flex min-h-svh items-end overflow-clip bg-[#1a130d] text-[#f6efe2]">
      <HeroMotion>
        <Image
          src="/studio-morning.webp"
          alt=""
          fill
          preload
          sizes="100vw"
          className="object-cover object-[68%_center] lg:object-center"
        />
      </HeroMotion>
      <div className="studio-hero-shade pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="studio-shell relative pb-[clamp(3rem,10svh,8rem)] pt-32">
        <p className="studio-label text-[#f3d29c]">Interior design · Styling · Spatial concepts</p>
        <h1 className="mt-5 font-serif text-[clamp(2.85rem,8.6vw,8.5rem)] leading-[.94] tracking-[-.065em]">
          Rooms that feel<br className="hidden sm:block" /> like morning.
        </h1>
        <p className="mt-6 max-w-md text-base leading-relaxed text-[#f0e4d1] sm:text-lg">
          Interiors and bespoke objects shaped by Tswana heritage and the way we live today.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
          <a href="#book" className="inline-flex min-h-11 items-center bg-[#f6efe2] px-5 py-3 text-sm font-medium text-[#262018] transition hover:bg-[#e8ca8f]">
            Book a Design Consultation
          </a>
          <a href="#rooms" className="studio-link inline-flex min-h-11 items-center gap-2 text-sm font-medium">
            View Work <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export function StudioGallery() {
  return (
    <div className="studio-shell pb-12 text-[#f6efe2]">
      <PhotoCarousel>
        {[FEATURED_PROJECT, ...BENTO_TILES].map((project) => (
          <Photo key={project.image} project={project} className="aspect-[4/3]" />
        ))}
      </PhotoCarousel>
      <div className="hidden aspect-[16/9] grid-cols-[3fr_1fr] gap-3 sm:grid">
        <Photo project={FEATURED_PROJECT} className="w-full" />
        <div className="grid auto-rows-fr gap-3">
          {BENTO_TILES.map((project) => (
            <Photo key={project.image} project={project} className="w-full" />
          ))}
        </div>
      </div>
    </div>
  );
}
