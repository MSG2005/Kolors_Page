import { useEffect } from "react";
import {gsap} from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
function PageMotion() {
  useEffect(() => {
    let disposed = false;
    let cleanup;
    async function setup() {

      if (disposed) return;
      gsap.registerPlugin(ScrollTrigger);
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo('.episode-hero img', {autoAlpha: 0, y: 18}, {autoAlpha: 1, y: 0, duration: 1, ease: 'power2.out'});
        gsap.utils.toArray('.treatment-image').forEach(image => {
          gsap.fromTo(image, {scale: 1.08}, {scale: 1, ease: 'none', scrollTrigger: {trigger: image, start: 'top bottom', end: 'bottom top', scrub: .8}});
        });
        gsap.utils.toArray(".rising-stat").forEach((card, index) => {
          gsap.from(card, {
            y: 75,
            rotation: index % 2 ? 5 : -5,
            opacity: 0,
            scrollTrigger: { trigger: card, start: "top 95%", end: "top 65%", scrub: 0.6 }
          });
          const number = card.querySelector("[data-value]");
          if (!number) return;
          const target = Number(number.dataset["value"]);
          const suffix = number.dataset["suffix"] ?? "";
          const counter = { value: 0 };
          gsap.to(counter, {
            value: target,
            duration: 1.4,
            ease: "power2.out",
            scrollTrigger: { trigger: card, start: "top 90%", toggleActions: "play none none reverse" },
            onUpdate: () => {
              number.textContent = `${Math.round(counter.value)}${suffix}`;
            }
          });
        });
        gsap.fromTo(".expanding-band", { clipPath: "inset(0 5% round 8px)" }, {
          clipPath: "inset(0 0% round 0px)",
          ease: "none",
          scrollTrigger: { trigger: ".expanding-band", start: "top 95%", end: "top 30%", scrub: 0.6 }
        });
      });
      media.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray(".chapter").forEach((chapter) => {
          const next = chapter.nextElementSibling;
          if (!next) return;
          gsap.to(chapter, {
            scale: 0.97,
            opacity: 0.75,
            transformOrigin: "center bottom",
            scrollTrigger: { trigger: next, start: "top 90%", end: "top 30%", scrub: 0.5 }
          });
        });
      });
      media.add('(hover: hover) and (prefers-reduced-motion: no-preference)', () => {
        const listeners = [];
        gsap.utils.toArray('.treatment-card, .story-card').forEach(card => {
          const enter = () => gsap.to(card, {y: -8, duration: .3, ease: 'power2.out', overwrite: 'auto'});
          const leave = () => gsap.to(card, {y: 0, duration: .4, ease: 'power2.out', overwrite: 'auto'});
          card.addEventListener('mouseenter', enter);
          card.addEventListener('mouseleave', leave);
          listeners.push(() => {card.removeEventListener('mouseenter', enter); card.removeEventListener('mouseleave', leave); gsap.killTweensOf(card); gsap.set(card, {clearProps: 'transform'});});
        });
        return () => listeners.forEach(remove => remove());
      });
      cleanup = () => media.revert();
    }
    void setup();
    return () => {
      disposed = true;
      cleanup?.();
    };
  }, []);
  return null;
}
export {
  PageMotion
};
