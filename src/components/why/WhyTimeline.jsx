import {sourceContent} from '../../sourceContent';
'use client';

import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Users, Leaf, ClipboardCheck, MessagesSquare } from 'lucide-react';
import './why-timeline.css';

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger, useGSAP);

const artwork = [
  { title: 'Experience that informs your care', text: 'An established approach to weight management, with your individual goals at the centre.', image: 'intro-consultation.png', alt: 'Illustrative personal consultation', Icon: Users },
  { title: 'A team to guide you', text: 'Discuss nutrition, lifestyle and programme options with the care team.', image: 'nutrition.jpg', alt: 'Illustrative balanced food and nutrition choices', Icon: Leaf },
  { title: 'A plan shaped around you', text: 'Your health history, routine and priorities help inform your personalised plan.', image: 'movement.jpg', alt: 'Illustrative movement and wellbeing session', Icon: ClipboardCheck },
  { title: 'Clarity at every step', text: 'Understand your options, ask questions and review your progress with support.', image: 'consultation.jpg', alt: 'Illustrative healthcare professional', Icon: MessagesSquare },
];

const items=artwork.map((item,i)=>({...item,...sourceContent.why[i]}));

export function WhyTimeline() {
  const section = useRef(null);
  const list = useRef(null);
  const track = useRef(null);
  const fill = useRef(null);
  const rows = useRef([]);
  const copies = useRef([]);
  const photos = useRef([]);
  const markers = useRef([]);

  useGSAP(() => {
    const media = gsap.matchMedia();
    let disposed = false;
    let first = 0;
    let last = 0;
    let centres = [];
    const measure = () => {
      const box = list.current.getBoundingClientRect();
      centres = markers.current.map(marker => {
        const dot = marker.getBoundingClientRect();
        return dot.top + dot.height / 2 - box.top;
      });
      first = centres[0];
      last = centres[centres.length - 1];
      gsap.set(track.current, { top: first, height: last - first });
    };
    measure();

    media.add('(prefers-reduced-motion: no-preference)', () => {
      measure();
      gsap.set(fill.current, { scaleY: 0, transformOrigin: 'center top' });
      gsap.to(fill.current, {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: list.current,
          start: () => `${first}px 50%`,
          end: () => `${last}px 50%`,
          scrub: 0.3,
          invalidateOnRefresh: true,
          onRefreshInit: measure,
        },
        onUpdate: function () {
          const position = first + this.progress() * (last - first);
          let current = 0;
          centres.forEach((centre, index) => { if (position >= centre - 1) current = index; });
          rows.current.forEach((row, index) => {
            row.classList.toggle('kw-current', current === index);
            row.classList.toggle('kw-complete', current > index);
          });
        },
      });
      rows.current.forEach((row, index) => {
        const reveal = gsap.timeline({
          scrollTrigger: {
            trigger: markers.current[index],
            start: 'center 85%',
            end: 'center 50%',
            scrub: true,
          },
          defaults: { duration: 0.8, ease: 'power3.out' },
        });
        reveal.fromTo(copies.current[index], { y: 32, autoAlpha: 0 }, { y: 0, autoAlpha: 1 }, 0);
        reveal.fromTo(photos.current[index], {
          clipPath: index % 2 ? 'inset(0 100% 0 0)' : 'inset(0 0 0 100%)',
          autoAlpha: 0,
        }, { clipPath: 'inset(0 0 0 0)', autoAlpha: 1, duration: 1 }, 0.08);
      });
      return () => rows.current.forEach(row => row?.classList.remove('kw-current', 'kw-complete'));
    });

    media.add('(prefers-reduced-motion: reduce)', () => {
      measure();
      gsap.set(fill.current, { scaleY: 1, transformOrigin: 'center top' });
      const trigger = ScrollTrigger.create({ trigger: list.current, onRefreshInit: measure });
      return () => trigger.kill();
    });

    // Font metrics can change row heights after first paint.
    document.fonts?.ready.then(() => { if (!disposed) ScrollTrigger.refresh(); });
    return () => { disposed = true; media.revert(); };
  }, { scope: section });

  return (
    <section ref={section} className="kw-section" id="why" aria-labelledby="kw-heading">
      <div className="kw-shell">
        <div className="kw-intro">
          <p className="kw-eyebrow">Why choose Kolors</p>
          <h2 id="kw-heading">Why Choose <em>Kolors?</em></h2>
          <p>Personalised guidance, thoughtful planning and ongoing support—built around your needs.</p>
        </div>
        <ol ref={list} className="kw-list">
          <li className="kw-track" ref={track} aria-hidden="true"><span ref={fill} /></li>
          {items.map(({ title, text, image, alt, Icon }, index) => (
            <li key={title} ref={el => { rows.current[index] = el; }} className={`kw-row ${index % 2 ? 'kw-reverse' : ''}`}>
              <div className="kw-marker" ref={el => { markers.current[index] = el; }} aria-hidden="true"><span /></div>
              <div className="kw-copy" ref={el => { copies.current[index] = el; }}>
                <Icon aria-hidden="true" />
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
              <figure className="kw-photo" ref={el => { photos.current[index] = el; }}>
                <img src={`${import.meta.env.BASE_URL}img/${image}`} alt={alt} loading="eager" fetchPriority="high" decoding="async" width="1000" height="750" />
                <figcaption>Illustrative photography</figcaption>
              </figure>
            </li>
          ))}
        </ol>
        <div className="kw-end"><p>Your goals. Your questions. Your next step.</p><a href="#contact">Talk to our team</a></div>
      </div>
    </section>
  );
}
