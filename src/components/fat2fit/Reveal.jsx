import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
export function Reveal({children, className = '', delay = 0}) {
  const ref = useRef(null);
  useEffect(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(ref.current, {autoAlpha: 0, y: 42}, {
        autoAlpha: 1, y: 0, duration: .85, delay: delay / 1000, ease: 'power3.out',
        scrollTrigger: {trigger: ref.current, start: 'top 94%', once: true}
      });
    });
    return () => media.revert();
  }, [delay]);
  return <div ref={ref} className={`gsap-reveal ${className}`}>{children}</div>;
}
