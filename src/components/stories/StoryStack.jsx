import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { sourceContent } from '../../sourceContent';
import { gsap, useGSAP } from '../../animation';

const stories = sourceContent.stories;

export function StoryStack() {
  const root = useRef(null);
  const rail = useRef(null);
  const group = useRef(null);
  const groupWidth = useRef(0);

  const navigating = useRef(false);
  const holdUntil = useRef(0);
  const hovered = useRef(false);
  const focused = useRef(false);
  const pointer = useRef(false);

  const isMobile = () =>
    window.matchMedia('(max-width: 640px)').matches;

  const reduced = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const wrap = () => {
    const el = rail.current;
    const width = groupWidth.current;

    if (!el || !width) return;

    // Keep scrolling within the middle copies.
    if (el.scrollLeft < width * 0.25) {
      el.scrollLeft += width;
    } else if (el.scrollLeft >= width * 2) {
      el.scrollLeft -= width;
    }
  };

  const { contextSafe } = useGSAP(
    (context, safe) => {
      const el = rail.current;
      const currentGroup = group.current;

      if (!el || !currentGroup) return;

      let previousWidth = -1;
      let previousMobile = null;
      let resizeFrame = 0;
      let disposed = false;

      const measure = safe(() => {
        const width = el.clientWidth;
        const mobile = isMobile();

        if (
          width === previousWidth &&
          mobile === previousMobile
        ) {
          return;
        }

        previousWidth = width;
        previousMobile = mobile;

        gsap.killTweensOf(el);
        navigating.current = false;

        el.style.setProperty(
          '--story-card-width',
          `${width}px`
        );

        // Read after setting the responsive card width.
        groupWidth.current =
          currentGroup.getBoundingClientRect().width;

        el.scrollLeft = groupWidth.current;
      });

      const scheduleMeasure = () => {
        cancelAnimationFrame(resizeFrame);
        resizeFrame = requestAnimationFrame(measure);
      };

      measure();

      const observer = new ResizeObserver(scheduleMeasure);
      observer.observe(el);

      window.addEventListener('resize', scheduleMeasure);

      document.fonts?.ready.then(() => {
        if (!disposed) scheduleMeasure();
      });

      const tick = (time, delta) => {
        // Mobile stays on complete cards instead of drifting.
        if (
          isMobile() ||
          reduced() ||
          navigating.current ||
          hovered.current ||
          focused.current ||
          pointer.current ||
          document.hidden ||
          performance.now() < holdUntil.current
        ) {
          return;
        }

        el.scrollLeft +=
          (28 * Math.min(delta, 50)) / 1000;

        wrap();
      };

      gsap.ticker.add(tick);

      const release = () => {
        pointer.current = false;
        holdUntil.current = performance.now() + 1200;
      };

      window.addEventListener('pointerup', release);
      window.addEventListener('pointercancel', release);

      return () => {
        disposed = true;

        cancelAnimationFrame(resizeFrame);
        observer.disconnect();
        gsap.ticker.remove(tick);

        window.removeEventListener('resize', scheduleMeasure);
        window.removeEventListener('pointerup', release);
        window.removeEventListener('pointercancel', release);
      };
    },
    { scope: root }
  );

  const move = contextSafe(direction => {
    const el = rail.current;
    const currentGroup = group.current;

    if (!el || !currentGroup || !groupWidth.current) return;

    gsap.killTweensOf(el);
    wrap();

    const card = currentGroup.firstElementChild;
    if (!card) return;

    const gap =
      parseFloat(getComputedStyle(currentGroup).columnGap) || 0;

    const distance =
      card.getBoundingClientRect().width + gap;

    let target;

    if (isMobile()) {
      const position =
        (el.scrollLeft - groupWidth.current) / distance;

      // Move to the next boundary, including after a partial swipe.
      const nextIndex =
        direction > 0
          ? Math.floor(position + 0.01) + 1
          : Math.ceil(position - 0.01) - 1;

      target =
        groupWidth.current + nextIndex * distance;
    } else {
      target = el.scrollLeft + direction * distance;
    }

    navigating.current = true;
    holdUntil.current = performance.now() + 1600;

    gsap.to(el, {
      scrollLeft: target,
      duration: reduced() ? 0 : 0.45,
      ease: 'power2.out',
      overwrite: true,

      onComplete: () => {
        navigating.current = false;
        wrap();
      },

      onInterrupt: () => {
        navigating.current = false;
      }
    });
  });

  const interact = () => {
    holdUntil.current = performance.now() + 1600;
    gsap.killTweensOf(rail.current);
    navigating.current = false;
  };

  return (
    <section
      className="stories-section section-pad"
      id="stories"
      ref={root}
    >
      <div className="container">
        <div className="section-head horizontal">
          <div>
            <p className="eyebrow">Client stories</p>

            <h2>
              Customer <em>Testimonials</em>
            </h2>

            <p>
              Personal perspectives on the Kolors care journey.
            </p>
          </div>

          <div className="round-controls">
            <button
              type="button"
              onClick={() => move(-1)}
              aria-label="Previous client story"
            >
              <ChevronLeft />
            </button>

            <button
              type="button"
              onClick={() => move(1)}
              aria-label="Next client story"
            >
              <ChevronRight />
            </button>
          </div>
        </div>

        <div
          className="story-scroll"
          ref={rail}
          tabIndex={0}
          role="region"
          aria-label="Client testimonials. Scroll horizontally or use the previous and next buttons."
          onMouseEnter={() => {
            hovered.current = true;
          }}
          onMouseLeave={() => {
            hovered.current = false;
          }}
          onFocus={() => {
            focused.current = true;
          }}
          onBlur={event => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              focused.current = false;
            }
          }}
          onPointerDown={() => {
            pointer.current = true;
            interact();
          }}
          onWheel={interact}
          onKeyDown={event => {
            if (
              event.key === 'ArrowLeft' ||
              event.key === 'ArrowRight'
            ) {
              event.preventDefault();
              move(event.key === 'ArrowLeft' ? -1 : 1);
            }
          }}
          onScroll={() => {
            if (!navigating.current) wrap();
          }}
        >
          {[0, 1, 2, 3].map(copy => (
            <div
              key={copy}
              className="story-scroll-group"
              ref={copy === 1 ? group : undefined}
              aria-hidden={copy !== 1}
            >
              {stories.map(story => (
                <article
                  className="story-scroll-card"
                  key={story.name}
                >
                  <div className="review-rating">
                    <img
                      src={`${import.meta.env.BASE_URL}img/google.webp`}
                      alt="Google"
                      width="24"
                      height="24"
                    />

                    <span aria-label="5 out of 5 stars">
                      ★★★★★
                    </span>
                  </div>

                  <blockquote>{story.quote}</blockquote>

                  <div>
                    <strong>{story.name}</strong>
                    <span>{story.label}</span>
                  </div>
                </article>
              ))}
            </div>
          ))}
        </div>

        <p className="story-scroll-hint">Swipe to explore</p>

        <div className="story-disclaimer">
          <p>
            Experiences and outcomes vary from person to person.
          </p>

          <a href="#contact" className="button outline">
            Talk to our team
          </a>
        </div>
      </div>
    </section>
  );
}
