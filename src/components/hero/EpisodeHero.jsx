import { useRef } from 'react';
import { CalendarDays, Captions, Ticket } from 'lucide-react';
import { gsap, useGSAP } from '../../animation';

export function EpisodeHero() {
  const root = useRef(null);
  const ribbons = useRef([]);

  useGSAP(() => {
    const media = gsap.matchMedia();

    media.add(
      {
        mobile: '(max-width: 900px)',
        desktop: '(min-width: 901px)',
        reduced: '(prefers-reduced-motion: reduce)'
      },
      context => {
        const { mobile, reduced } = context.conditions;

        // Keep a static background for reduced-motion visitors.
        if (reduced) return;

        const layers = ribbons.current.filter(Boolean);
        const amount = mobile ? 0.5 : 1;

        const settings = [
          {
            x: 36,
            y: -24,
            rotation: 2,
            duration: 22,
            opacity: 0.16
          },
          {
            x: -32,
            y: 20,
            rotation: -2,
            duration: 26,
            opacity: 0.13
          },
          {
            x: 24,
            y: -18,
            rotation: 1.5,
            duration: 19,
            opacity: 0.1
          }
        ];

        const animations = layers
          .filter((layer, index) => !mobile || index < 2)
          .map((layer, index) => {
            const setting = settings[index];

            return gsap.fromTo(
              layer,
              {
                x: -setting.x * amount,
                y: -setting.y * amount,
                rotation: -setting.rotation,
                opacity: setting.opacity * 0.65
              },
              {
                x: setting.x * amount,
                y: setting.y * amount,
                rotation: setting.rotation,
                opacity: setting.opacity,
                duration: setting.duration,
                ease: 'sine.inOut',
                repeat: -1,
                yoyo: true,
                paused: true
              }
            );
          });

        let visible = false;

        const updatePlayback = () => {
          const shouldPlay = visible && !document.hidden;

          animations.forEach(animation => {
            if (shouldPlay) {
              animation.play();
            } else {
              animation.pause();
            }
          });
        };

        const observer = new IntersectionObserver(
          entries => {
            visible = entries[0].isIntersecting;
            updatePlayback();
          },
          { threshold: 0 }
        );

        observer.observe(root.current);

        document.addEventListener(
          'visibilitychange',
          updatePlayback
        );

        return () => {
          observer.disconnect();

          document.removeEventListener(
            'visibilitychange',
            updatePlayback
          );

          animations.forEach(animation => animation.kill());
        };
      }
    );

    return () => media.revert();
  }, { scope: root });

  return (
    <section
      ref={root}
      id="episode"
      className="moh-hero"
      aria-labelledby="moh-title"
    >
      {/* Decorative background only */}
      <div className="moh-motion-bg" aria-hidden="true">
        <div className="moh-motion-glow" />

        {[0, 1, 2].map(index => (
          <div
            key={index}
            className={`moh-ribbon moh-ribbon-${index + 1}`}
            ref={element => {
              ribbons.current[index] = element;
            }}
          />
        ))}
      </div>

      <div className="moh-shell">
        <div className="moh-stage">
          <div className="moh-copy">
            <p className="moh-eyebrow">
              Molecules of Hope <span>·</span> Featuring Kolors
            </p>

            <h1 id="moh-title">
              The power
              <br />
              to <em>transform.</em>
            </h1>

            <p className="moh-description">
              Blending science with personalised programs to help
              people take charge of their health and well-being.
            </p>

            <div className="moh-actions">
              <span className="moh-release">
                Coming 11 December
              </span>

              <span className="moh-platform">
                On JioHotstar
              </span>
            </div>

            <p className="moh-time">
              Release time to be announced.
            </p>
          </div>

          <div className="moh-portrait" aria-hidden="true">
            <img
              src={`${import.meta.env.BASE_URL}img/hero-woman-cutout.png`}
              alt=""
              fetchPriority="high"
              width="1144"
              height="1375"
            />
          </div>
        </div>

        <div
          className="moh-meta"
          aria-label="Episode viewing information"
        >
          <div>
            <CalendarDays aria-hidden="true" />
            <span>11 December 2026</span>
          </div>

          <div>
            <Captions aria-hidden="true" />
            <span>English audio</span>
          </div>

          <div>
            <Ticket aria-hidden="true" />
            <span>No subscription required</span>
          </div>
        </div>

        <p className="moh-scroll-caption">
          Scroll to discover
        </p>
      </div>
    </section>
  );
}
