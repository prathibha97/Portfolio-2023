'use client';

import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { Rocket } from 'lucide-react';

export const LAUNCH_DURATION_MS = 1050;

export default function SendButton({ pending, launch }: { pending: boolean; launch: number }) {
  const reduced = useReducedMotion();
  const [completedLaunch, setCompletedLaunch] = useState(0);
  const flying = launch > completedLaunch && !reduced;
  return (
    <motion.button type="submit" disabled={pending} aria-busy={pending}
      whileHover={reduced || pending ? undefined : { y: -2 }}
      whileTap={reduced || pending ? undefined : { scale: 0.98 }}
      transition={{ duration: 0.18 }}
      className="relative inline-flex min-h-12 self-start items-center gap-3 bg-[var(--color-ink)] px-6 py-3 text-base text-[var(--color-paper)] transition-colors hover:bg-[var(--color-mark)] disabled:opacity-70">
      <span role="status">{pending ? 'Sending…' : 'Send message'}</span>
      <span aria-hidden="true" className="relative block h-5 w-5 shrink-0">
        <motion.span key={launch} className="absolute inset-0 block"
          initial={{ x: 0, y: 0, rotate: 0, opacity: 1, color: 'var(--color-paper)' }}
          onAnimationComplete={() => { if (flying) setCompletedLaunch(launch); }}
          animate={flying ? { x: [0, -2, 12, 38, 0], y: [0, 1, -15, -48, 0], rotate: [0, -10, 0, 8, 0], opacity: [1, 1, 1, 0, 0], color: ['var(--color-paper)', 'var(--color-paper)', 'var(--color-mark)', 'var(--color-mark)', 'var(--color-mark)'] } : { x: 0, y: 0, rotate: 0, opacity: 1, color: 'var(--color-paper)' }}
          transition={{ duration: LAUNCH_DURATION_MS / 1000, times: [0, 0.15, 0.45, 0.85, 1], ease: 'easeInOut' }}>
          <Rocket className="h-5 w-5" strokeWidth={1.5} />
        </motion.span>
        {flying && <motion.svg key={`trail-${launch}`} viewBox="0 0 48 60" className="pointer-events-none absolute -top-9 left-0 h-14 w-11 text-[var(--color-mark)]" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
          <motion.path d="M5 51 Q19 46 14 39 Q7 32 23 27 Q36 23 38 9 M6 30 L3 26 M31 42 L35 39"
            initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: [0, 0.75, 0] }} transition={{ duration: 0.8, delay: 0.12 }} />
        </motion.svg>}
      </span>
    </motion.button>
  );
}
