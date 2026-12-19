import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "../../link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { work } from "../../home/studio-content";
import ProjectFilm from "../project-film";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return work.map(({ slug }) => ({ slug }));
}

async function getProject(params: Props["params"]) {
  const { slug } = await params;
  const project = work.find((item) => item.slug === slug);
  if (!project) notFound();
  return project;
}

export async function generateMetadata({ params }: Props) {
  const project = await getProject(params);
  return { title: project.title, description: project.summary };
}

export default async function Project({ params }: Props) {
  const project = await getProject(params);
  const index = work.indexOf(project);
  const next = work[(index + 1) % work.length];

  return (
    <div className="inner">
      <article>
        <div className="project-lead">
          <div>
            <Link href="/work" className="back label"><ArrowLeft size={15} /> All work</Link>
            <p className="kicker">0{index+1} / {project.category}</p>
            <h1 className="display">{project.title}</h1>
            <p className="copy">{project.detail}</p>
          </div>
          <div className="page-image">
            <Image src={project.cover} alt={project.alt} fill sizes="(min-width: 761px) 44vw, 90vw" loading="eager" />
          </div>
        </div>
        <div className="project-pair">
          <figure>
            {project.video ? (
              <ProjectFilm title={project.title}
                src={project.video} poster={project.slug === "television" ? "/studio/table.jpg" : project.images[0][0]} />
            ) : (
              <Image width={720} height={960} src={project.images[0][0]} alt={project.images[0][1]} sizes="(min-width: 761px) 35vw, 88vw" />
            )}
            <figcaption className="label">{project.video ? "Short film" : "Detail"} &nbsp; / &nbsp; {project.title}</figcaption>
          </figure>
          <div>
            <h2 className="kicker">A closer look</h2>
            <p className="pull">{project.note}</p>
            <p className="copy">{project.scope}.</p>
            <a className="action" href={project.source}>{project.sourceLabel} <ArrowUpRight size={18} /></a>
          </div>
        </div>
        <div className="image-pair">
          {project.images.slice(1).map(([src, alt]) => (
            <div key={src} className="page-image"><Image fill src={src} alt={alt} sizes="(min-width: 761px) 44vw, 88vw" /></div>
          ))}
        </div>
        <div className="project-links">
          <Link className="action" href="/enquire">Discuss a project <ArrowUpRight size={18} /></Link>
          <Link href="/work" className="back label"><ArrowLeft size={15} /> All work</Link>
        </div>
      </article>
      <Link className="next-page" href={`/work/${next.slug}`}>
        <span className="label">Next story</span><span>{next.title} <ArrowUpRight /></span>
      </Link>
    </div>
  );
}
