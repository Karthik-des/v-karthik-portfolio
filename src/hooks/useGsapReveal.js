import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useGsapReveal(options = {}) {
  const ref = useRef(null);
  const { y = 36, duration = 0.65, delay = 0, stagger = 0.07 } = options;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const targets = el.querySelectorAll('[data-reveal]');
    if (!targets.length) return;

    const tweens = [];

    targets.forEach((target, index) => {
      gsap.set(target, { opacity: 0, y });

      const tween = gsap.to(target, {
        opacity: 1,
        y: 0,
        duration,
        delay: delay + index * stagger,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: target,
          start: 'top 94%',
          toggleActions: 'play none none none',
          once: true,
        },
      });
      tweens.push(tween);
    });

    const refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 100);

    return () => {
      clearTimeout(refreshTimer);
      tweens.forEach((t) => t.scrollTrigger?.kill());
    };
  }, [y, duration, delay, stagger]);

  return ref;
}
