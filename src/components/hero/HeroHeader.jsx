import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import {gsap,ScrollTrigger,useGSAP} from '../../animation';
const links = [['The episode', '#episode'], ['Our approach', '#why'], ['Programmes', '#treatments']];

export function HeroHeader() {
  const ref = useRef(null);
  const [open, setOpen] = useState(false);
  useGSAP(() => {
    const header = ref.current;
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const tween = gsap.to(header, {
        backgroundColor: 'rgba(25, 24, 61, 0.94)',
        boxShadow: '0 8px 35px rgba(10, 14, 35, 0.18)',
        backdropFilter: 'blur(18px)',
        '--header-space': '14px',
        ease: 'none',
        scrollTrigger: { start: 0, end: 140, scrub: 0.35 },
      });
      return () => { tween.scrollTrigger?.kill(); tween.revert(); };
    });
    media.add('(prefers-reduced-motion: reduce)', () => {
      const trigger = ScrollTrigger.create({ start: 45, end: 'max', onToggle: self => header.classList.toggle('moh-header-solid', self.isActive) });
      return () => { trigger.kill(); header.classList.remove('moh-header-solid'); };
    });
    return () => media.revert();
  }, {scope:ref});
  useEffect(() => {
    if (!open) return;
    const onKey = e => { if (e.key === 'Escape') { setOpen(false); ref.current.querySelector('.moh-menu-toggle')?.focus(); } };
    const onResize = () => { if (window.innerWidth > 900) setOpen(false); };
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => { document.removeEventListener('keydown', onKey); window.removeEventListener('resize', onResize); };
  }, [open]);
  return (
    <header ref={ref} className={`moh-header ${open ? 'moh-menu-open' : ''}`}>
      <div className="moh-header-inner">
        <a href="#episode" className="moh-logo" aria-label="Kolors Healthcare home" onClick={() => setOpen(false)}>
          <img src={`${import.meta.env.BASE_URL}img/kolors-logo-light.svg`} alt="Kolors Healthcare" width="150" height="82" />
        </a>
        <nav className="moh-nav" id="moh-navigation" aria-label="Main navigation">
          {links.map(([label, href], i) => <a href={href} key={href} className={i === 0 ? 'moh-nav-featured' : ''} onClick={() => setOpen(false)}>{label}</a>)}
        </nav>
        <a className="header-phone" href="tel:+918144415555">+91 8144415555</a>
        <a className="moh-book" href="#contact" onClick={() => setOpen(false)}>Book an appointment</a>
        <button className="moh-menu-toggle" type="button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="moh-navigation" onClick={() => setOpen(v => !v)}>{open ? <X /> : <Menu />}</button>
      </div>
    </header>
  );
}
