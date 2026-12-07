import { useRef } from 'react';
import { CalendarDays, Captions, Ticket } from 'lucide-react';
import {gsap,ScrollTrigger,useGSAP} from '../../animation';

export function EpisodeHero() {
  const root = useRef(null);
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const context = gsap.context(() => {
        gsap.from('.moh-reveal', { y: 26, autoAlpha: 0, duration: .9, stagger: .11, ease: 'power3.out', clearProps: 'transform,opacity,visibility' });
        gsap.from('.moh-portrait', { y: 35, autoAlpha: 0, duration: 1.25, delay: .2, ease: 'power2.out', clearProps: 'transform,opacity,visibility' });
        gsap.to('.moh-aura', { yPercent: 8, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: 1 } });
      }, root);
      return () => context.revert();
    });
    return () => media.revert();
  }, {scope:root});
  return (
    <section ref={root} id="episode" className="moh-hero" aria-labelledby="moh-title">
      <div className="moh-aura" aria-hidden="true"><span /><span /><span /></div>
      <div className="moh-shell">
        <div className="moh-stage">
          <div className="moh-copy">
            <p className="moh-eyebrow moh-reveal">Molecules of Hope <span>·</span> Featuring Kolors</p>
            <h1 id="moh-title" className="moh-reveal">The power<br />to <em>transform.</em></h1>
            <p className="moh-description moh-reveal">Blending science with personalised programs to help people take charge of their health and well-being.</p>
            <div className="moh-actions moh-reveal">
              <span className="moh-release">Coming 11 December</span>
              <span className="moh-platform">On JioHotstar</span>
            </div>
            <p className="moh-time moh-reveal">Release time to be announced.</p>
          </div>
          <div className="moh-portrait" aria-hidden="true">
            <img src={`${import.meta.env.BASE_URL}img/hero-woman-cutout.png`} alt="" fetchPriority="high" width="1144" height="1375" />
          </div>
        </div>
        <div className="moh-meta moh-reveal" aria-label="Episode viewing information">
          <div><CalendarDays aria-hidden="true"/><span>11 December 2026</span></div>
          <div><Captions aria-hidden="true"/><span>English audio</span></div>
          <div><Ticket aria-hidden="true"/><span>No subscription required</span></div>
        </div>
        <p className="moh-scroll-caption">Scroll to discover</p>
      </div>
    </section>
  );
}
