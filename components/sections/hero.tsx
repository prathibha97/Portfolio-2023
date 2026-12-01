'use client';

import { profile } from '@/lib/data';
import { useSectionInView } from '@/lib/hooks';
import { useRef } from 'react';

const capabilities = [
  { title: 'Product delivery.', detail: 'TypeScript, React, Next.js and Node.js across interfaces, APIs and integrations.' },
  { title: 'Backend architecture.', detail: 'Service boundaries, Kafka event flows and Kubernetes deployment planning.' },
  { title: 'Team leadership.', detail: '10 engineers directly mentored, with wider technical guidance for 20+.' },
];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  useSectionInView('Home', 0.4, ref);
  return (
    <section id="home" ref={ref} className="container-page py-16 md:py-24">
      <div className="grid items-center gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-20">
        <div>
          <p className="mb-6 text-sm font-medium text-[var(--color-mark)]">Full-stack engineer &amp; team lead</p>
          <h1 className="display t-display">Full-stack products.<br />Backend systems.<br />Teams that deliver.</h1>
          <p className="t-body mt-8 text-[var(--color-ink-2)]">
            I&rsquo;m {profile.shortName}, a full-stack engineer and team lead. I build with TypeScript,
            React, Next.js and Node.js, with experience designing Go service architectures
            and supporting engineers across teams.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#now" className="inline-flex min-h-11 items-center bg-[var(--color-ink)] px-6 py-3 text-sm text-[var(--color-paper)]">View my experience</a>
            <a href={profile.resume} download={profile.resumeFilename} className="inline-flex min-h-11 items-center border border-[var(--color-rule-strong)] px-6 py-3 text-sm">Download résumé</a>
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
