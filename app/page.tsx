import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowDownRight, ArrowUpRight } from "lucide-react";
import { readdir } from "node:fs/promises";
import path from "node:path";
import { cacheLife } from "next/cache";
import DreamSpace from "./home/dream-space";
import Mindful from "./home/mindful";
import StoryMotion from "./home/story-motion";
import { WorkCard } from "./home/work-card";
import { work } from "./home/studio-content";
import { Weave } from "./home/brand";

async function getGalleryFiles() {
  "use cache";
  cacheLife("minutes");
  const root = path.join(process.cwd(), "public", "img", "meterial");
  const files = await readdir(root, { recursive: true });
  return files.map((file) => file.split(path.sep).join("/"));
}

function Opening() {
  return (
    <section className="opening" aria-label="Welcome">
      <div className="absolute inset-0 -z-10">
        <Image src="/studio-morning.webp" alt="" fill sizes="100vw" loading="eager" fetchPriority="high" className="opening-image" />
      </div>
      <div className="opening-copy">
        <p className="label">Interior design studio <span /> Gauteng, South Africa</p>
        <h1>
          <span><span>The art of</span></span>
          <span><em>feeling at home.</em></span>
        </h1>
        <p className="opening-summary">Interiors, styling and bespoke lighting<br />by Kulani Keagile.</p>
      </div>
      <div className="opening-foot">
        <Link href="#drawing" className="label scroll-cue">
          <span className="round invert-link"><ArrowDown size={19} strokeWidth={1.4} /></span>
          Scroll to explore
        </Link>
        <Link href="#selected-work" className="label opening-work">Selected work <ArrowDownRight size={18} /></Link>
      </div>
    </section>
  );
}

function Drawing() {
  return (
    <section id="drawing" className="drawing">
      <div className="drawing-stage">
        <div className="drawing-heading">
          <p className="kicker">The first line</p>
          <h2 className="display">How do you want to <em>live here?</em></h2>
        </div>
        <div className="drawing-image">
          <Image src="/interior-sketch-pencil.webp" alt="A pencil drawing of a living room with a window seat" width={2172} height={724} sizes="100vw" />
          <Image data-ink src="/interior-sketch-charcoal.webp" alt="The same drawing filled with warm colours and woven textures" width={2172} height={724} sizes="100vw" loading="eager" />
          <Image data-room src="/studio-morning.webp" alt="Morning light across a furnished room with a linen sofa and timber table" width={1672} height={941} sizes="100vw" loading="eager" />
          <div className="pencil-edge" />
        </div>
        <div className="drawing-legend label">
          <span>01 / Pencil</span>
          <span>02 / Material</span>
          <span>03 / Room</span>
        </div>
      </div>
    </section>
  );
}

function Designer() {
  return (
    <section id="studio" className="designer">
      <div className="designer-photo">
        <Weave className="thread" />
        <Image src="/studio/portrait.jpg" alt="Kulani Keagile, founder of Keagile Design Studio" width={900} height={1200} sizes="(min-width: 760px) 38vw, 74vw" />
        <Image className="designer-inset" src="/studio/swatches.jpg" alt="Hands laying out upholstery samples" width={682} height={454} sizes="(min-width: 760px) 21vw, 45vw" />
      </div>
      <div data-reveal>
        <p className="kicker">Meet the designer</p>
        <h2 className="display">Kulani<br /><em>Keagile</em></h2>
        <p className="copy">A woven mat, a favourite chair, a place at the table. Kulani draws on South African craft and the objects people carry from one home to the next.</p>
        <Link href="/studio" className="action">Inside the studio <ArrowUpRight size={20} /></Link>
      </div>
    </section>
  );
}

function Portfolio() {
  return (
    <section id="selected-work" className="work-scroll">
      <div className="work-window">
        <div className="work-header">
          <h2 className="display">Selected <em>work.</em></h2>
          <Link href="/work" className="action">View all <ArrowUpRight size={17} /></Link>
        </div>
        <div className="work-track">
          {work.map((project, index) => <WorkCard key={project.slug} project={project} index={index} />)}
        </div>
        <div className="work-ruler"><span /></div>
      </div>
    </section>
  );
}

export default async function HomePage() {
  return (
    <div className="story">
      <StoryMotion />
      <Opening />
      <Drawing />
      <Mindful files={await getGalleryFiles()} />
      <Designer />
      <Portfolio />
      <DreamSpace />
    </div>
  );
}
