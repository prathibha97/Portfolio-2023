'use client';

import { profile } from '@/lib/data';
import { useSectionInView } from '@/lib/hooks';
import { useRef } from 'react';

const capabilities = [
  { title: 'Product thinking.', detail: 'React, Next.js and TypeScript for the interfaces people use.' },
  { title: 'Systems experience.', detail: 'Node.js, Go and cloud infrastructure behind the product.' },
  { title: 'Team leadership.', detail: 'Mentoring, shared foundations and practical engineering standards.' },
];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  useSectionInView('Home', 0.4, ref);
  return (
    <section id="home" ref={ref} className="container-page py-16 md:py-24">
      <div className="grid items-center gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-20">
        <div>
          <p className="mb-6 text-sm font-medium text-[var(--color-mark)]">Full-stack engineer &amp; team lead</p>
          <h1 className="display t-display">Good products.<br />Solid engineering.</h1>
          <p className="t-body mt-8 text-[var(--color-ink-2)]">
            I&rsquo;m {profile.shortName}. I build interfaces, APIs and the foundations that help teams deliver
            &mdash; with TypeScript, React, Next.js and Node.js at the core.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#work" className="inline-flex min-h-11 items-center bg-[var(--color-ink)] px-6 py-3 text-sm text-[var(--color-paper)]">Explore my work</a>
            <a href={`mailto:${profile.email}`} className="inline-flex min-h-11 items-center border border-[var(--color-rule-strong)] px-6 py-3 text-sm">Get in touch</a>
          </div>
        </div>
        <aside aria-label="What I bring" className="border-l-2 border-[var(--color-mark)] bg-[var(--color-paper-sunk)] p-7 sm:p-9">
          <p className="mb-8 text-sm text-[var(--color-mark)]">Across the stack</p>
          <div className="space-y-7">
            {capabilities.map(item => <div key={item.title}><h2 className="t-h3">{item.title}</h2><p className="mt-2 text-base text-[var(--color-ink-2)]">{item.detail}</p></div>)}
          </div>
        </aside>
      </div>
      <div className="mt-14 flex flex-wrap justify-between gap-5 border-y border-[var(--color-rule)] py-5 text-sm text-[var(--color-ink-2)]">
        <p>{profile.availability}</p>
        <p>Sri Lanka · UTC+5:30 · {profile.relocation}</p>
        <a href={profile.resume} className="link-rule" download={profile.resumeFilename}>Download résumé</a>
      </div>
    </section>
  );
}
