import Image from "next/image";
import Link from "next/link";
import Enquiry from "./home/enquiry";
import HeroSection, { StudioGallery } from "./home/hero";
import { finalistFeature, instagram, process, renoRace, services, work, youtube } from "./home/studio-content";

export default function Home() {
  return (
    <>
      <main id="main-content" className="bg-[#f5efe3] text-[#262018]">
        <HeroSection />
        <aside aria-label="Selected recognition" className="border-y border-white/15 bg-[#1a1510] text-[#e5d3b8]">
          <div className="studio-shell flex flex-wrap items-center gap-x-8 gap-y-3 py-6 text-sm">
            <span className="studio-label text-[#e8ca8f]">Recognition</span>
            <a className="studio-link" href={finalistFeature}>Nando’s Hot Young Designer · 2026 Top 10</a>
            <a className="studio-link" href={renoRace}>Reno Race · SABC</a>
          </div>
        </aside>

        <section id="studio" className="studio-shell grid gap-10 py-16 md:grid-cols-[1.15fr_1fr] md:items-center md:gap-16 md:py-28 lg:gap-24">
          <div>
            <p className="studio-label">The studio</p>
            <h2 className="studio-heading mt-5 max-w-[12ch]">Rooted in heritage. Made for everyday life.</h2>
            <div className="mt-8 max-w-md space-y-4 leading-relaxed text-[#514639]">
              <p>Kulani Keagile founded the studio to bring her Tswana heritage and training in interior design into the same practice, from the way a room is laid out to the materials that make it feel like home.</p>
              <p>Based in Gauteng, Kulani holds a BA in Interior Design from Inscape. Her work spans interiors, bespoke lighting and home transformations for television.</p>
            </div>
          </div>
          <div className="relative aspect-[5/4] overflow-hidden bg-[#34261b] md:aspect-[4/5]">
            <Image src="/studio-materials.webp" alt="Morning light across woven rattan, dark timber and an unfinished clay vessel" fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover" />
          </div>
        </section>

        <div className="bg-[#1a1510] pt-12 lg:hidden"><StudioGallery /></div>

        <section id="rooms" className="bg-[#1a1510] text-[#f6efe2]">
          <div className="studio-shell py-16 md:py-24">
            <h2 className="studio-heading mb-12">Selected work</h2>
            {work.map(({ slug, category, title, summary }) => (
              <Link key={slug} href={`/work/${slug}`} className="grid grid-cols-[1fr_auto] items-center gap-x-5 gap-y-2 border-t border-white/25 py-7 transition-colors hover:text-[#e8ca8f] md:grid-cols-[1fr_2fr_1fr_auto] md:gap-6 md:py-10">
                <p className="studio-label">{category}</p>
                <h3 className="col-start-1 row-start-2 font-serif text-3xl md:col-start-auto md:row-start-auto md:text-4xl">{title}</h3>
                <p className="col-start-1 text-sm leading-relaxed text-[#dccdb6] md:col-start-auto">{summary}</p>
                <span aria-hidden="true" className="col-start-2 row-start-2 text-xl md:col-start-auto md:row-start-auto">↗</span>
              </Link>
            ))}
          </div>
        </section>

        <section id="services" className="studio-shell grid gap-12 py-16 md:grid-cols-2 md:gap-16 md:py-24">
          <div>
            <h2 className="studio-heading mb-8">Services</h2>
            {services.map(([title, detail]) => (
              <details key={title} className="group border-t border-[#bfb29d] py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-serif text-2xl [&::-webkit-details-marker]:hidden">
                  {title}
                  <span aria-hidden="true" className="font-sans text-lg group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 max-w-md leading-relaxed text-[#514639]">{detail}</p>
              </details>
            ))}
          </div>
          <div>
            <h3 className="mb-8 font-serif text-3xl md:mt-3">How we work</h3>
            <ol className="space-y-5">
              {process.map(([title, detail], index) => (
                <li key={title} className="grid grid-cols-[2rem_1fr] gap-3">
                  <span className="text-sm tabular-nums text-[#6d5a40]">{String(index + 1).padStart(2, "0")}</span>
                  <div><h4 className="font-semibold">{title}</h4><p className="mt-1 text-sm leading-relaxed text-[#514639]">{detail}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="press" className="border-y border-[#c8bda8] bg-[#e9ddca]">
          <div className="studio-shell grid gap-8 py-16 md:grid-cols-[1fr_1.3fr] md:py-24">
            <h2 className="studio-heading">Press &amp; film</h2>
            <ul className="divide-y divide-[#bfb29d] border-y border-[#bfb29d]">
              {[
                [finalistFeature, "Kganya Weave and the 2026 finalists", "VISI"],
                [renoRace, "Designing for families on Reno Race", "Kulani Keagile"],
                [youtube, "Behind the scenes with Kulani", "YouTube"],
              ].map(([href, title, label]) => (
                <li key={href}>
                  <a href={href} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 py-4 hover:text-[#624927]">
                    <span className="studio-label">{label}</span>
                    <span className="col-start-1 font-serif text-2xl">{title}</span>
                    <span aria-hidden="true" className="col-start-2 row-start-2">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="book" className="studio-shell grid gap-10 py-16 md:grid-cols-[1fr_1.2fr] md:gap-16 md:py-24">
          <div>
            <h2 className="studio-heading">Let’s talk about your project.</h2>
            <p className="mt-5 max-w-md leading-relaxed text-[#514639]">For a design consultation, a product collaboration or a press enquiry, tell us a little about what you have in mind.</p>
          </div>
          <Enquiry />
        </section>
      </main>
      <footer className="bg-[#262018] text-[#f6efe2]">
        <div className="studio-shell flex flex-wrap items-end justify-between gap-6 py-10">
          <div><p className="font-serif text-3xl">Keagile Design Studio</p><p className="mt-2 text-sm text-[#dccdb6]">Gauteng, South Africa</p></div>
          <div className="flex flex-wrap gap-5 text-sm">
            <a className="studio-link" href={instagram}>Instagram</a>
            <a className="studio-link" href={youtube}>YouTube</a>
            <a className="studio-link" href="#book">Contact</a>
          </div>
        </div>
      </footer>
    </>
  );
}
