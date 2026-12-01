'use client';

import { animate, useReducedMotion } from 'motion/react';
import { useEffect } from 'react';

export default function SmoothScroll() {
  const reduced = useReducedMotion();
  useEffect(() => {
    let animation: ReturnType<typeof animate> | undefined;
    const stop = () => { animation?.stop(); animation = undefined; };
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element).closest<HTMLAnchorElement>('a[href]');
      if (!link || link.download || link.target === '_blank') return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== location.origin || url.pathname !== location.pathname || url.search !== location.search || !url.hash) return;
      let id: string;
      try { id = decodeURIComponent(url.hash.slice(1)); } catch { return; }
      const target = document.getElementById(id);
      if (!target) return;
      event.preventDefault();
      stop();
      const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
      const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - margin);
      if (location.hash !== url.hash) history.pushState(null, '', url.hash);
      const focus = () => {
        const temporary = !target.hasAttribute('tabindex');
        if (temporary) target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
        if (temporary) target.removeAttribute('tabindex');
      };
      if (reduced) { window.scrollTo({ top, behavior: 'instant' }); focus(); return; }
      animation = animate(window.scrollY, top, {
        duration: Math.min(0.85, 0.35 + Math.abs(top - window.scrollY) / 7000),
        ease: [0.22, 1, 0.36, 1],
        onUpdate: value => window.scrollTo({ top: value, behavior: 'instant' }),
        onComplete: focus,
      });
    };
    const onKey = (event: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(event.key)) stop();
    };
    document.addEventListener('click', onClick, true);
    window.addEventListener('wheel', stop, { passive: true });
    window.addEventListener('touchstart', stop, { passive: true });
    window.addEventListener('keydown', onKey);
    return () => {
      stop(); document.removeEventListener('click', onClick, true);
      window.removeEventListener('wheel', stop); window.removeEventListener('touchstart', stop); window.removeEventListener('keydown', onKey);
    };
  }, [reduced]);
  return null;
}
