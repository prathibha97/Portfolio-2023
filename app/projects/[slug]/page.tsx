import { projectsData } from '@/lib/data';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

const slugFor = (title: string) => title.toLowerCase().replaceAll(' ', '-');
export function generateStaticParams() {
  return projectsData.map(project => ({ slug: slugFor(project.title) }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projectsData.find(item => slugFor(item.title) === slug);
  return project ? { title: project.title, description: project.summary } : {};
}
export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projectsData.find(item => slugFor(item.title) === slug);
  if (!project) notFound();
  return (
    <main id="main" className="container-page py-14 md:py-20">
      <Link href="/#work" className="link-rule text-sm text-[var(--color-mark)]">Back to selected work</Link>
      <header className="my-10 max-w-3xl">
        <p className="mb-4 text-sm text-[var(--color-ink-2)]">{project.provenance} · {project.year}</p>
        <h1 className="display t-display">{project.title}</h1>
        <p className="t-body-lg mt-6 text-[var(--color-ink-2)]">{project.summary}</p>
      </header>
      <div className="relative aspect-[16/10] overflow-hidden border border-[var(--color-rule)] bg-[var(--color-paper-sunk)]">
        <Image src={project.imageUrl} alt={`${project.title} application screenshot`} fill priority sizes="(min-width: 1280px) 1100px, 100vw" placeholder="blur" className="object-cover object-top" />
      </div>
      <div className="my-12 grid gap-10 md:grid-cols-[2fr_1fr]">
        <section><h2 className="t-h3">Project overview</h2><p className="t-body mt-5 text-[var(--color-ink-2)]">{project.description}</p>{project.provenance === 'Course / tutorial project' && <p className="t-body mt-5 text-[var(--color-ink-2)]">Built as course or tutorial practice. This project demonstrates learning and implementation experience; it is presented separately from professional work.</p>}</section>
        <aside>
          <h2 className="text-sm font-medium">Built with</h2>
          <p className="mt-3 text-base text-[var(--color-ink-2)]">{project.stack.join(', ')}</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a className="inline-flex min-h-11 items-center bg-[var(--color-ink)] px-6 py-3 text-sm text-[var(--color-paper)]" href={project.link} target="_blank" rel="noreferrer">
              {'linkLabel' in project ? project.linkLabel : 'Visit live project'}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            {'sourceLink' in project && (
              <a className="inline-flex min-h-11 items-center text-sm font-medium text-[var(--color-mark)] underline underline-offset-4" href={project.sourceLink} target="_blank" rel="noreferrer">
                View source on GitHub
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
          </div>
        </aside>
      </div>
      {'caseStudy' in project && <section aria-label="Engineering case study" className="mb-12 border-t border-[var(--color-rule-strong)] pt-10"><p className="mb-10 text-sm text-[var(--color-mark)]">Engineering notes</p><div className="space-y-10">{project.caseStudy.map(section => <article key={section.title} className="grid gap-4 md:grid-cols-[1fr_2fr]"><h2 className="t-h3">{section.title}</h2><p className="t-body max-w-3xl text-[var(--color-ink-2)]">{section.body}</p></article>)}</div></section>}
    </main>
  );
}
