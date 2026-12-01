'use client';

import SendButton, { LAUNCH_DURATION_MS } from '@/components/primitives/send-button';
import { motion, useReducedMotion } from 'motion/react';
import { sendEmail } from '@/actions/sendEmail';
import { profile } from '@/lib/data';
import { useSectionInView } from '@/lib/hooks';
import { useRef, useState, useTransition } from 'react';
import { toast } from 'react-hot-toast';

const field =
  'w-full border border-[var(--color-ink-3)] bg-transparent px-3.5 py-3 text-base placeholder:text-[var(--color-ink-3)] outline-none transition-colors focus:border-[var(--color-ink)]';

export default function Contact() {
  const containerRef = useRef<HTMLElement>(null);
  useSectionInView('Contact', 0.4, containerRef);

  const reduced = useReducedMotion();
  const [pending, startTransition] = useTransition();
  const [sent, setSent] = useState(false);
  const [launch, setLaunch] = useState(0);
  const submitting = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = (formData: FormData) => {
    if (submitting.current) return;
    submitting.current = true;
    setLaunch(value => value + 1);
    startTransition(async () => {
      try {
        // Run delivery and the short launch together; a fast response must not cut the rocket off.
        const [result] = await Promise.all([
          sendEmail(formData),
          new Promise<void>(resolve => window.setTimeout(resolve, reduced ? 0 : LAUNCH_DURATION_MS)),
        ]);
        if (!result.ok) { toast.error(result.error); return; }
        setSent(true);
        formRef.current?.reset();
      } catch {
        toast.error('Unable to send right now. Please try again or email me directly.');
      } finally {
        submitting.current = false;
      }
    });
  };

  return (
    <section id="contact" ref={containerRef} className="section scroll-mt-14">
      <div className="container-page">
        <div className="grid grid-cols-12 gap-x-6 border-t border-[var(--color-rule-strong)] pt-6">
          <h2 className="t-meta col-span-12 mb-8 md:col-span-2 md:mb-0 md:self-start md:sticky md:top-20">Contact</h2>

          <div className="col-span-12 md:col-span-10">
            <p className="display t-h2 max-w-[16ch]">Let&rsquo;s talk about your team.</p>

            <div className="mt-16 grid grid-cols-12 gap-x-6 gap-y-14">
              <div className="col-span-12 min-w-0 lg:col-span-5">
                <p className="t-body text-[var(--color-ink-2)]">
                  I&rsquo;m available for Senior Full-Stack Engineer roles and freelance projects.
                  My strongest hands-on stack is TypeScript, React, Next.js and Node.js,
                  alongside experience in Go and backend architecture. Tell me about the role
                  or project, your team and the timeframe.
                </p>

                <p className="mt-8 text-[clamp(1rem,1.7vw,1.5rem)] font-medium leading-relaxed">
                  <a className="link-rule [overflow-wrap:anywhere]" href={`mailto:${profile.email}`}>
                    {profile.email}
                  </a>
                </p>

                {/* Rows, not columns — this sits in a 5-of-12 well, which is
                    too narrow to set three labelled values side by side. */}
                <dl className="mt-10 divide-y divide-[var(--color-rule)] border-y border-[var(--color-rule)]">
                  {[
                    { term: 'Working style', value: profile.workingStyle },
                    { term: 'Relocation', value: 'Open to it' },
                    { term: 'Timezone', value: profile.timezone, tabular: true },
                  ].map((row) => (
                    <div key={row.term} className="grid grid-cols-12 gap-x-4 py-3">
                      <dt className="t-meta col-span-5">{row.term}</dt>
                      <dd className={`col-span-7 text-[0.9375rem]${row.tabular ? ' tabular' : ''}`}>
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="col-span-12 min-w-0 lg:col-span-6 lg:col-start-7">
                {sent ? (
                  <motion.div initial={{ opacity: 0, y: reduced ? 0 : 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }} role="status" className="border-t border-[var(--color-ink)] pt-6">
                    <p className="display t-h3">Sent.</p>
                    <p className="t-body mt-2 text-[var(--color-ink-2)]">
                      I read everything and reply within a day or two.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSent(false)}
                      className="link-rule mt-6 text-[0.9375rem] text-[var(--color-mark)]"
                    >
                      Send another
                    </button>
                  </motion.div>
                ) : (
                  <form ref={formRef} action={handleSubmit} className="flex flex-col gap-5">
                    <div>
                      <label htmlFor="senderEmail" className="t-meta mb-2 block">
                        Your email
                      </label>
                      <input
                        id="senderEmail"
                        name="senderEmail"
                        type="email"
                        required
                        maxLength={500}
                        placeholder="you@company.com"
                        className={field}
                      />
                    </div>

                    <div>
                      <label htmlFor="message" className="t-meta mb-2 block">
                        About the role or project
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        maxLength={5000}
                        rows={8}
                        placeholder="The role or project, your stack, and when you would like to start."
                        className={`${field} min-h-40 resize-y`}
                      />
                    </div>

                    <SendButton pending={pending} launch={launch} />
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
