import { trackEvent } from './analytics';

let activeVideo: HTMLVideoElement | null = null;
let wired = false;
let headingObserver: IntersectionObserver | null = null;
let revealObserver: IntersectionObserver | null = null;

/**
 * Ensures only one <video> element plays at a time across the entire site.
 * Also wires scroll-depth tracking, reveal animations, and stroke-to-fill headings.
 */
export function initGlobalInteractions(): void {
  if (typeof window === 'undefined') return;

  if (!wired) {
    wired = true;

    // Single-active-video lock across the entire site
    document.addEventListener(
      'play',
      (event) => {
        const target = event.target;
        if (!(target instanceof HTMLVideoElement)) return;
        if (activeVideo && activeVideo !== target) {
          activeVideo.pause();
        }
        activeVideo = target;
        trackEvent('video_play', { title: target.dataset.videoTitle || 'video' });
      },
      true
    );

    // Delegated analytics clicks
    document.addEventListener('click', (event) => {
      const el = (event.target as HTMLElement | null)?.closest<HTMLElement>('[data-track]');
      if (!el) return;
      const eventName = el.dataset.track as Parameters<typeof trackEvent>[0] | undefined;
      if (!eventName) return;
      const label = el.dataset.trackLabel || '';
      trackEvent(eventName, label ? { label } : undefined);
    });

    // Scroll-depth milestones
    const firedDepths = new Set<number>();
    let ticking = false;
    window.addEventListener(
      'scroll',
      () => {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(() => {
          const docHeight = document.documentElement.scrollHeight - window.innerHeight;
          if (docHeight > 0) {
            const pct = Math.round((window.scrollY / docHeight) * 100);
            for (const milestone of [25, 50, 75, 90]) {
              if (pct >= milestone && !firedDepths.has(milestone)) {
                firedDepths.add(milestone);
                trackEvent('scroll_depth', { percent: milestone });
              }
            }
          }
          ticking = false;
        });
      },
      { passive: true }
    );
  }

  const prefersReduced =
    !('IntersectionObserver' in window) ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Reveal items softly
  if (revealObserver) revealObserver.disconnect();
  const revealEls = document.querySelectorAll<HTMLElement>('.reveal-item:not(.is-visible)');
  if (prefersReduced) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  } else if (revealEls.length) {
    revealObserver = new IntersectionObserver(
      (entries, obs) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => revealObserver?.observe(el));
  }

  // Scroll-activated Stroke -> Fill giant display headings
  if (headingObserver) headingObserver.disconnect();
  const strokeHeadings = document.querySelectorAll<HTMLElement>('.stroke-heading');
  if (prefersReduced) {
    strokeHeadings.forEach((el) => el.classList.add('is-filled'));
  } else if (strokeHeadings.length) {
    headingObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          entry.target.classList.toggle('is-filled', entry.isIntersecting);
        }
      },
      { threshold: 0.3 }
    );
    strokeHeadings.forEach((el) => headingObserver?.observe(el));
  }
}
