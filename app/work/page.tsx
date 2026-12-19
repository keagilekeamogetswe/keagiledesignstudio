import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { work } from "../home/studio-content";
import { WorkCard } from "../home/work-card";

export const metadata = { title: "Selected work" };

export default function WorkPage() {
  return (
    <div className="inner">
      <div className="page-heading">
        <div>
          <p className="kicker">The portfolio</p>
          <h1 className="display">Selected <em>work.</em></h1>
        </div>
        <p className="copy">A sitting room, a single light and a home transformed on camera. Three ways to see the studio at work.</p>
      </div>
      <div className="project-grid">
        {work.map((project, index) => <WorkCard key={project.slug} project={project} index={index} />)}
      </div>
      <Link className="next-page" href="/services"><span className="label">Explore services</span><span>Working together <ArrowUpRight /></span></Link>
    </div>
  );
}
