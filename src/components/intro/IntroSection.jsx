import { useRef } from 'react';
import {gsap,ScrollTrigger,useGSAP} from '../../animation';
import './intro.css';



// Original website figures retained. Update only when approved figures change.
const stats = [
  { value: 20, suffix: '+', label: 'Years of expertise' },
  { value: 10, suffix: 'L+', label: 'Happy clients' },
  { value: 1500, suffix: '+', label: 'Certified dietitians' },
  { value: 20, suffix: '', label: 'Branches in AP & Telangana' },
];

export function IntroSection() {
  const section = useRef(null);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const elements = section.current.querySelectorAll('[data-intro-counter]');
      const context = gsap.context(() => {
        gsap.from('.ki-reveal', {
          y: 28, autoAlpha: 0, duration: 0.85, stagger: 0.12,
          ease: 'power3.out', clearProps: 'transform,opacity,visibility',
          scrollTrigger: { trigger: section.current, start: 'top 82%', once: true },
        });
        gsap.from('.ki-photo', {
          y: 30, autoAlpha: 0, duration: 1.05, ease: 'power2.out',
          clearProps: 'transform,opacity,visibility',
          scrollTrigger: { trigger: '.ki-photo', start: 'top 88%', once: true },
        });
        elements.forEach((element, index) => {
          const counter = { value: 0 };
          gsap.to(counter, {
            value: stats[index].value, duration: 1.6, delay: index * 0.12,
            ease: 'power2.out',
            scrollTrigger: { trigger: '.ki-stats', start: 'top 90%', once: true },
            onStart: () => { element.textContent = '0'; },
            onUpdate: () => { element.textContent = String(Math.round(counter.value)); },
            onComplete: () => { element.textContent = String(stats[index].value); },
          });
        });
      }, section);
      return () => {
        context.revert();
        // Keep meaningful final figures when motion is disabled or React remounts.
        elements.forEach((element, index) => { element.textContent = String(stats[index].value); });
      };
    });
    return () => media.revert();
  }, {scope:section});

  return (
    <section ref={section} className="ki-section" id="kolors-intro" aria-labelledby="ki-title">
      <div className="ki-atmosphere" aria-hidden="true" />
      <div className="ki-container">
        <div className="ki-main">
          <div className="ki-copy">
            <p className="ki-eyebrow ki-reveal">The Kolors approach</p>
            <h2 id="ki-title" className="ki-title ki-reveal">Fat to fit,<br /><em>the personal way.</em></h2>
            <p className="ki-description ki-reveal">Every body is different. Your care should be too. We begin by understanding your goals, health and lifestyle, then build a personalised plan around you.</p>
            <a className="ki-link ki-reveal" href="#contact">Meet your care team</a>
          </div>
          <figure className="ki-photo">
            <img src={`${import.meta.env.BASE_URL}img/intro-consultation.png`} alt="Illustrative consultation between a nutrition professional and a client" loading="lazy" width="1122" height="1402" />
            <figcaption>Illustrative photography</figcaption>
          </figure>
        </div>
        <dl className="ki-stats" aria-label="Kolors at a glance">
          {stats.map(stat => (
            <div className="ki-stat" key={stat.label}>
              <dt>{stat.label}</dt>
              <dd>
                <span className="ki-sr-only">{stat.value}{stat.suffix}</span>
                <span aria-hidden="true"><span data-intro-counter>{stat.value}</span><span className="ki-suffix">{stat.suffix}</span></span>
              </dd>
            </div>
          ))}
        </dl>
        <p className="ki-closing">Personalised plans. Expert guidance. Support at every step.</p>
      </div>
    </section>
  );
}
