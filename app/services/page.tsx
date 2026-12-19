import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import { process as stages, services } from "../home/studio-content";

export const metadata = { title: "Services" };
const introductions = [
  "For a home that needs a new layout or a room you’re starting from scratch.",
  "For a room with the right bones that still needs colour, texture or the right pieces.",
  "For a table, entrance or quiet corner that calls for a piece made especially for it.",
];

export default function ServicesPage() {
  return (
    <div className="inner">
      <div className="page-heading">
        <div><p className="kicker">Services</p><h1 className="display">Working <em>together.</em></h1></div>
      </div>
      <section className="services" aria-label="Choose a service">
        <div className="page-image"><Image src="/studio-materials.webp" alt="Natural materials, woven cane and terracotta in sunlight" width={1122} height={1402} className="h-full w-full" sizes="(min-width: 761px) 40vw, 90vw" loading="eager" /></div>
        <div>
          {services.map(([name, description], i) => (
            <details key={name} name="service" open={i === 0}>
              <summary><span className="label">0{i + 1}</span>{name}<Plus strokeWidth={1.3} /></summary>
              <p className="copy">{introductions[i]}</p>
              <p className="copy">{description}</p>
              <Link href={`/enquire?service=${i}`} className="action">Enquire about this service <ArrowUpRight size={18} /></Link>
            </details>
          ))}
        </div>
      </section>
      <section className="process">
        <h2 className="display">The <em>process.</em></h2>
        <ol>{stages.map(([name, description], i) => (
          <li key={name}>
            <span className="label">0{i+1}</span>
            <h3>{name}</h3>
            <p className="copy">{description}</p>
          </li>
        ))}</ol>
      </section>
      <Link className="next-page" href="/enquire"><span className="label">Enquire</span><span>Start a project <ArrowUpRight /></span></Link>
    </div>
  );
}
