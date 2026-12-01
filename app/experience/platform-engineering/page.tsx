import type { Metadata } from 'next';
import Link from 'next/link';
import { profile } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Professional work — architecture, delivery and leadership',
  description: 'My contributions at BotCalm: Go platform architecture, full-stack implementation, shared project foundations and engineering mentorship.',
};

const contributions = [
  {
    title: 'Platform architecture',
    scope: 'Architecture design',
    body: 'I designed the architecture of a Go-based financial compliance platform spanning 17 services. My work covered service boundaries, Kafka event flows and Kubernetes deployment topology, alongside technical planning and coordination across teams.',
    detail: 'The 17-service figure describes the architecture I designed. My implementation contributions are listed separately below.',
  },
  {
    title: 'Hands-on implementation',
    scope: 'Full-stack and backend development',
    body: 'I developed tenant-aware authentication and permissions, TypeScript SDK functionality and NestJS backend features. Earlier work included Next.js token-request interfaces, developer dashboards, wallet and swap functionality, and Redis-backed caching.',
    detail: 'I also configured standalone builds and Docker packaging, maintained Jenkins pipelines and deployment workflows, and contributed Terraform configurations for AWS infrastructure.',
  },
  {
    title: 'Shared engineering foundations',
    scope: 'Reusable tooling and standards',
    body: 'I created reusable React, Next.js and NestJS project templates adopted across company teams and projects. I established Go testing and code review standards as part of the team’s engineering practice.',
    detail: 'This work connected architecture and delivery: shared starting points for applications, consistent review expectations and practical support for the engineers using them.',
  },
  {
    title: 'Technical leadership',
    scope: 'Mentoring and delivery coordination',
    body: 'I directly mentored 10 engineers and provided wider technical guidance to more than 20. My responsibilities included technical planning, code reviews and cross-functional delivery coordination alongside implementation work.',
    detail: 'Before BotCalm, I led three engineers at Sphiria Digital Studio building a customer portal for ticket management, task assignment and client communication.',
  },
] as const;

export default function ProfessionalWork() {
  return (
    <main id="main" className="container-page py-14 md:py-20">
      <Link href="/#now" className="link-rule text-sm text-[var(--color-mark)]">Back to experience</Link>
      <header className="my-10 max-w-4xl">
        <p className="mb-5 text-sm text-[var(--color-mark)]">Professional work · BotCalm · July 2024 – November 2026</p>
        <h1 className="display t-display">Architecture, delivery and the team behind them.</h1>
        <p className="t-body-lg mt-8 text-[var(--color-ink-2)]">
          I joined BotCalm as a full-stack software engineer and moved into a team lead
          role in January 2025. My work combined product implementation, backend
          architecture and the shared foundations used by engineering teams.
        </p>
      </header>
      <dl className="my-14 grid gap-8 border-y border-[var(--color-rule)] py-8 sm:grid-cols-3">
        {[
          ['17', 'services in the platform architecture I designed'],
          ['10', 'engineers directly mentored'],
          ['20+', 'engineers supported through wider technical guidance'],
        ].map(([value, label]) => (
          <div key={value}>
            <dt className="display text-5xl tabular">{value}</dt>
            <dd className="mt-3 max-w-[26ch] text-base text-[var(--color-ink-2)]">{label}</dd>
          </div>
        ))}
      </dl>
      <section aria-label="My professional contributions" className="space-y-12">
        {contributions.map(item => (
          <article key={item.title} className="grid gap-5 border-t border-[var(--color-rule)] pt-7 md:grid-cols-[1fr_2fr] md:gap-12">
            <div>
              <p className="mb-3 text-sm text-[var(--color-mark)]">{item.scope}</p>
              <h2 className="t-h3">{item.title}</h2>
            </div>
            <div className="space-y-5 text-[var(--color-ink-2)]">
              <p className="t-body">{item.body}</p>
              <p className="t-body">{item.detail}</p>
            </div>
          </article>
        ))}
      </section>
      <aside className="mt-16 border-t border-[var(--color-rule-strong)] pt-8">
        <h2 className="t-h3">Explore the implementation work</h2>
        <p className="t-body mt-5 text-[var(--color-ink-2)]">My independent projects include public source code and engineering notes. For a fuller employment history, download my résumé.</p>
        <div className="mt-7 flex flex-wrap gap-x-8 gap-y-4 text-base text-[var(--color-mark)]">
          <Link href="/#work" className="underline underline-offset-4">Selected projects</Link>
          <a href={profile.resume} download={profile.resumeFilename} className="underline underline-offset-4">Download résumé</a>
          <a href={`mailto:${profile.email}`} className="underline underline-offset-4">Discuss an engineering role</a>
        </div>
      </aside>
    </main>
  );
}
