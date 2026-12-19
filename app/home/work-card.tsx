import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { work } from "./studio-content";

export function WorkCard({ project, index }: { project: (typeof work)[number]; index: number }) {
  return (
    <Link href={`/work/${project.slug}`} className="work-card">
      <div className="work-cover">
        <Image src={project.cover} alt={project.alt} fill sizes="(min-width: 768px) 53vw, 88vw" />
        <span className="round"><ArrowUpRight size={23} strokeWidth={1.35} /></span>
      </div>
      <div className="work-caption">
        <span className="label">0{index+1} &nbsp; / &nbsp; {project.category}</span>
        <h3>{project.title}</h3>
      </div>
    </Link>
  );
}
