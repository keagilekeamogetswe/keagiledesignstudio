import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { finalistFeature, renoRace, youtube } from "../home/studio-content";

export const metadata = { title: "The studio" };

const press = [
  ["VISI", "Nando’s Hot Young Designer finalists", finalistFeature],
  ["Reno Race", "Kulani on renovating for television", renoRace],
  ["Studio films", "Watch Kulani on YouTube", youtube],
];

export default function StudioPage() {
  return (
    <div className="inner">
      <section className="project-lead">
        <div>
          <p className="kicker">Gauteng, South Africa</p>
          <h1 className="display">Meet <em>Kulani.</em></h1>
          <p className="copy">Kulani Keagile is the founder of Keagile Design Studio, a Gauteng practice rooted in South African craft.</p>
          <p className="copy">Her practice moves between interiors, styling and lighting. On Reno Race she takes that same work on screen, planning and furnishing spaces with the people who call them home.</p>
          <Link href="/work" className="action">See the work <ArrowUpRight size={19} /></Link>
        </div>
        <div className="page-image portrait">
          <Image src="/studio/smile.jpg" alt="Kulani Keagile" fill sizes="(min-width: 761px) 44vw, 92vw" loading="eager" />
        </div>
      </section>
      <section className="project-pair">
        <figure><Image src="/studio/woven.jpg" alt="Woven samples on the studio table" width={1290} height={1612} sizes="(min-width: 761px) 36vw, 90vw" /></figure>
        <div>
          <h2 className="kicker">Where ideas begin</h2>
          <p className="pull">What happens when the rhythm of a woven mat becomes a line of light?</p>
          <p className="copy">In Kganya Weave, the repeating patterns of Setswana matlhoa take on a new scale. The pendant was a Top 10 finalist in Nando’s Hot Young Designer 2026.</p>
          <Link href="/work/kganya-weave" className="action">See Kganya Weave <ArrowUpRight size={19} /></Link>
        </div>
      </section>
      <section className="press" id="press">
        <h2 className="display">Press <em>&amp; film.</em></h2>
        {press.map(([publication, label, href]) => (
          <a key={publication} className="press-row" href={href}>
            <span className="label">{publication}</span><span>{label}</span><ArrowUpRight strokeWidth={1.4} />
          </a>
        ))}
      </section>
      <Link className="next-page" href="/services"><span className="label">Services</span><span>Working together <ArrowUpRight /></span></Link>
    </div>
  );
}
