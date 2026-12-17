import PhotoCarousel from "./photo-carousel";
import HeroMotion from "./hero-motion";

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

const SIDE_PEEK_TILES = [
  {
    image:
      "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=800&q=80",
    alt: "A round white table with gray chairs in a bright corner",
  },
  {
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80",
    alt: "A white oval table and a single chair beside tall windows",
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
    <HeroMotion className={`rounded-2xl bg-neutral-900 ${className}`}>
      <img
        src={project.image}
        alt={project.alt}
        loading="lazy"
        className="h-full w-full object-cover"
      />
    </HeroMotion>
  );
}

const HERO_BACKGROUND_IMAGE = "/interior-sketch-pencil.webp";

export default function HeroSection() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative overflow-hidden border-b border-white/15"
    >
      <div
        aria-hidden="true"
        style={{ backgroundImage: `url("${HERO_BACKGROUND_IMAGE}")` }}
        className="pointer-events-none absolute inset-0 bg-cover bg-center bg-fixed opacity-20"
      />

      <div className="studio-editorial-shell relative z-10 flex min-h-[52svh] flex-col justify-center py-[clamp(3.5rem,10svh,8rem)]">
        <p className="studio-kicker">
          01 <span aria-hidden="true">/</span> Studio profile
        </p>
        <h1
          id="hero-title"
          className="mt-7 max-w-[14ch] text-balance text-[clamp(3rem,8.5vw,8rem)] leading-[.98] tracking-[-.06em]"
        >
          Before we draw
        </h1>
        <p className="mt-7 max-w-[42ch] text-pretty text-lg leading-relaxed text-[#c6bfb6] sm:text-xl">
          We ask what happens in the room on an ordinary day. What needs more
          space? Where does the light fall? The answers guide the layout, the
          finishes and what we make for the room.
        </p>
      </div>
    </section>
  );
}

export function RoomGallery() {
  return (
    <div id="rooms" className="mt-10 scroll-mt-6 sm:mt-14">
      <PhotoCarousel>
        {[FEATURED_PROJECT, ...BENTO_TILES].map((project) => (
          <Photo key={project.image} project={project} className="aspect-[4/3]" />
        ))}
      </PhotoCarousel>
      <div className="hidden aspect-[16/9] grid-cols-[2fr_1fr] gap-3 sm:grid lg:grid-cols-[2fr_1fr_1fr]">
        <Photo project={FEATURED_PROJECT} className="min-h-0" />
        <div className="grid min-h-0 grid-rows-3 gap-3 lg:grid-rows-2">
          {BENTO_TILES.map((project, index) => (
            <Photo
              key={project.image}
              project={project}
              className={index === 2 ? "min-h-0 lg:hidden" : "min-h-0"}
            />
          ))}
        </div>
        <div className="hidden min-h-0 grid-rows-3 gap-3 lg:grid">
          {[...SIDE_PEEK_TILES, BENTO_TILES[2]].map((project) => (
            <Photo key={project.image} project={project} className="min-h-0" />
          ))}
        </div>
      </div>
    </div>
  );
}