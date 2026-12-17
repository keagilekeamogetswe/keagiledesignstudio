import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { work } from "../../home/studio-content";

type WorkPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return work.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: WorkPageProps): Promise<Metadata> {
  const { slug } = await params;
  const entry = work.find((item) => item.slug === slug);
  return entry ? { title: entry.title, description: entry.summary } : {};
}

export default async function WorkPage({ params }: WorkPageProps) {
  const { slug } = await params;
  const entry = work.find((item) => item.slug === slug);
  if (!entry) notFound();

  return (
    <main id="main-content" className="studio-page flex-1">
      <header className="border-b border-white/15">
        <div className="studio-editorial-shell py-14 md:py-24">
          <Link href="/#selected-work" className="studio-link text-sm">← Selected work</Link>
          <p className="studio-kicker mt-8">{entry.category}</p>
          <h1 className="mt-4 text-4xl tracking-tight sm:text-6xl">{entry.title}</h1>
          <p className="mt-5 max-w-2xl text-lg text-[#c6bfb6]">{entry.summary}</p>
        </div>
      </header>
      <article className="studio-editorial-shell grid gap-10 py-14 md:grid-cols-[1.6fr_1fr] md:py-24">
        <div className="max-w-2xl">
          <h2 className="mb-5 text-3xl tracking-tight">The work</h2>
          <p className="text-lg leading-relaxed">{entry.detail}</p>
          <a href={entry.source} className="studio-link mt-7 inline-block">{entry.sourceLabel} <span aria-hidden="true">↗</span></a>
        </div>
        <div className="border-t border-white/15 pt-5">
          <h2 className="studio-label">Scope</h2>
          <p className="mt-3 leading-relaxed">{entry.scope}</p>
          <Link href="/#book" className="studio-link mt-6 inline-block">Discuss a project <span aria-hidden="true">↗</span></Link>
        </div>
      </article>
    </main>
  );
}
