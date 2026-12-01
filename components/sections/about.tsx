'use client';

import { profile, stackData } from '@/lib/data';
import { useSectionInView } from '@/lib/hooks';
import Image from 'next/image';
import { useRef } from 'react';

export default function About() {
  const containerRef = useRef<HTMLElement>(null);
  useSectionInView('About', 0.3, containerRef);

  return (
    <section id="about" ref={containerRef} className="section scroll-mt-14">
      <div className="container-page">
        <div className="grid grid-cols-12 gap-x-6 border-t border-[var(--color-rule-strong)] pt-6">
          <h2 className="t-meta col-span-12 mb-8 md:col-span-2 md:mb-0 md:self-start md:sticky md:top-20">About</h2>

          <div className="col-span-12 md:col-span-10">
            <p className="display t-h2 max-w-[18ch]">A practical path into building software.</p>

            <div className="mt-16 grid grid-cols-12 gap-x-6 gap-y-12">
              <div className="col-span-12 sm:col-span-5 lg:col-span-4">
                <figure>
                  <div className="relative aspect-[4/5] overflow-hidden bg-[var(--color-paper-sunk)]">
                    <Image
                      src="/assets/images/prathibha-headshot.png"
                      alt={profile.name}
                      fill
                      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                      className="object-cover object-top"
                    />
                  </div>
                  <figcaption className="t-meta mt-3">{profile.name}</figcaption>
                </figure>
              </div>

              <div className="col-span-12 sm:col-span-7 lg:col-span-7 lg:col-start-6">
                <div className="space-y-5 text-[var(--color-ink-2)]">
                  <p className="t-body">
                    I&rsquo;m a software engineer and team lead based in Sri Lanka. My strongest
                    hands-on stack is TypeScript, React, Next.js and Node.js, complemented by
                    experience in Go and AWS infrastructure.
                  </p>
                  <p className="t-body">
                    At BotCalm, my work covered full-stack applications, backend architecture,
                    tenant-aware authentication, TypeScript SDKs and deployment workflows.
                    I created reusable project templates adopted across all company teams and
                    projects, directly mentored 10 engineers and provided wider technical
                    guidance to more than 20.
                  </p>
                  <p className="t-body">
                    Before engineering, I worked in healthcare revenue cycle operations at
                    HealthRecon Connect. I hold a BSc (Hons) in Computer Science from the
                    University of Staffordshire and a background in business management.
                  </p>
                </div>

                {/* Stack, without the inventory. Grouped by how often I reach for it. */}
                <dl className="mt-14 divide-y divide-[var(--color-rule)] border-t border-[var(--color-rule)]">
                  {stackData.map((group) => (
                    <div key={group.label} className="grid grid-cols-12 gap-x-6 py-4">
                      <dt className="t-meta col-span-12 sm:col-span-4">{group.label}</dt>
                      <dd className="col-span-12 mt-1 text-[0.9375rem] leading-[1.6] sm:col-span-8 sm:mt-0">
                        {group.items.join(', ')}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
