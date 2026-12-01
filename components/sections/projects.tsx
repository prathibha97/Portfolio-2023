'use client';

import { projectsData, upcomingProjects } from '@/lib/data';
import { useSectionInView } from '@/lib/hooks';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import { useRef } from 'react';

export default function Projects() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  useSectionInView('Work', 0.15, ref);
  return (
    <section id="work" ref={ref} className="section scroll-mt-14 pt-4">
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-6 border-t border-[var(--color-rule-strong)] pt-6">
          <div><p className="mb-4 text-sm text-[var(--color-mark)]">Selected work</p><h2 className="display t-h2">Products, tools.<br />Engineering decisions.</h2></div>
          <p className="max-w-md text-base text-[var(--color-ink-2)]">Selected applications and developer tools, with source code, implementation notes and current limitations. Course work is labeled separately.</p>
        </div>
        <div className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-2">
          {projectsData.map(project => (
            <motion.article key={project.title} initial={false} whileHover={reduced ? undefined : { y: -2 }} transition={{ duration: 0.2, ease: 'easeOut' }} className="min-w-0">
              <Link href={`/projects/${project.title.toLowerCase().replaceAll(' ', '-')}`} className="group block">
                <div className="bg-[var(--color-paper-sunk)] p-4 sm:p-6">
                  <div className="relative aspect-[16/10] overflow-hidden border border-[var(--color-rule)]">
                    <Image src={project.imageUrl} alt={`${project.title} application screenshot`} fill sizes="(min-width: 768px) 45vw, 100vw" placeholder="blur" className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.01] motion-reduce:transition-none" />
                  </div>
                </div>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-sm text-[var(--color-ink-2)]"><span>{project.provenance}</span><span>{project.year}</span></div>
                <h3 className="t-h3 mt-3"><span className="link-rule">{project.title}</span></h3>
                <p className="mt-3 text-base text-[var(--color-ink-2)]">{project.summary}</p>
                <p className="mt-4 text-sm text-[var(--color-ink-2)]">{project.stack.join(' · ')}</p>
                <span className="mt-5 inline-block text-sm font-medium text-[var(--color-mark)]">View project<span className="sr-only">: {project.title}</span></span>
              </Link>
            </motion.article>
          ))}
        </div>
        <div className="mt-20 border-t border-[var(--color-rule-strong)] pt-7">
          <div className="grid gap-5 md:grid-cols-2"><h3 className="t-h3">On my workbench</h3><p className="text-base text-[var(--color-ink-2)]">These projects will join the showcase as they become ready. Detailed case studies will cover the problem, implementation and engineering decisions.</p></div>
          <ul className="mt-7 divide-y divide-[var(--color-rule)]">
            {upcomingProjects.map(project => <li key={project.slug} className="flex flex-wrap items-center justify-between gap-3 py-5"><h4 className="text-lg font-medium">{project.title}</h4><span className="text-sm text-[var(--color-ink-2)]">{project.status}</span></li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
