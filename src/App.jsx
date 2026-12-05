import { useEffect, useState } from "react";
import { ArrowRight, Pause, Phone, Play, Plus, Star } from "lucide-react";
import { Reveal } from "@/components/fat2fit/Reveal";
import { LeadForm } from "@/components/fat2fit/LeadForm";
import { SplitHero } from "@/components/fat2fit/SplitHero";
import { PageMotion } from "@/components/fat2fit/PageMotion";
import { careImage, treatmentImages } from "@/components/fat2fit/imagery";
import { Button } from "@/components/ui/button";
import { faqs, logo, reasons, results, testimonials, treatments } from "@/components/fat2fit/data";
const PHONE = "+917669597894";
function Eyebrow({ children, light = false }) {
  return <p className={`mb-4 text-xs font-bold uppercase ${light ? "text-mint" : "text-brand"}`}>{children}</p>;
}
function App() {
  return <div className="overflow-x-clip bg-background text-foreground">
      <PageMotion />
      <Header />
      <SplitHero />
      <Marquee />
      <Intro />
      <Results />
      <Why />
      <Treatments />
      <Stories />
      <Faq />
      <Contact />
      <Footer />
      <a href={`tel:${PHONE}`} aria-label="Call now" className="fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-primary text-primary-foreground shadow-[var(--shadow-soft)] transition hover:scale-105 md:hidden">
        <Phone className="size-5" />
      </a>
    </div>;
}
function Header() {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    let previous = window.scrollY;
    const onScroll = () => {
      const current = window.scrollY;
      setScrolled(current > 70);
      if (Math.abs(current - previous) > 6) {
        setHidden(current > previous && current > 120);
        previous = current;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return <header className={`site-header fixed inset-x-0 top-0 z-30 ${hidden ? "header-hidden" : ""} ${scrolled ? "border-b border-border bg-background/95 backdrop-blur-md" : ""}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 md:px-10">
        <img src={logo} alt="Kolors Hair & Skin" className="h-11 w-auto" />
        <nav className="hidden gap-9 text-xs font-medium uppercase tracking-[0.2em] lg:flex">
          {[["Results", "#results"], ["Why Kolors", "#why"], ["Treatments", "#treatments"], ["Stories", "#stories"], ["FAQ", "#faq"]].map(([l, h]) => <a key={h} href={h} className="relative after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-foreground after:transition-all hover:after:w-full">{l}</a>)}
        </nav>
        <a href={`tel:${PHONE}`} className="flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-xs font-medium uppercase tracking-[0.15em] text-background transition hover:bg-primary">
          <Phone className="size-3.5" /> <span className="hidden sm:inline">Call now</span>
        </a>
      </div>
    </header>;
}
function Marquee() {
  const items = ["Weight loss", "Inch loss", "Body toning", "Figure correction", "Lipo gel", "Cryomatic"];
  return <div className="overflow-hidden border-y border-border bg-primary py-5 text-primary-foreground">
      <div className="flex w-max animate-marquee gap-12 whitespace-nowrap font-display text-3xl">
        {[...items, ...items, ...items, ...items].map((t, i) => <span key={i} className="flex items-center gap-12">{t}<span className="text-accent">✦</span></span>)}
      </div>
    </div>;
}
function Intro() {
  return <section className="chapter mx-auto max-w-5xl px-5 py-24 text-center md:py-28">
      <Reveal>
        <Eyebrow>Hello, we're Kolors</Eyebrow>
        <h2 className="section-heading font-display">Fat to fit,<br /><em className="text-brand">the personal way.</em></h2>
        <p className="mx-auto mt-8 max-w-2xl text-lg font-light leading-relaxed text-muted-foreground">
          Every body is different. That's why every Kolors plan begins with a diagnosis by our experts and is built around your goals, lifestyle and health — for results that last.
        </p>
      </Reveal>
      <div className="mt-16 grid grid-cols-2 gap-6 md:grid-cols-4">
        {[[20, "+", "Years of expertise"], [10, "L+", "Happy clients"], [1500, "+", "Certified dietitians"], [20, "", "Branches in AP & TS"]].map(([n, suffix, label]) => <div key={label} className="rising-stat border-t border-border pt-7">
            <p data-value={n} data-suffix={suffix} className="font-display text-5xl tabular-nums text-primary">{n}{suffix}</p>
            <p className="mt-3 text-xs uppercase text-muted-foreground">{label}</p>
          </div>)}
      </div>
    </section>;
}
function Results() {
  const [paused, setPaused] = useState(false);
  return <section id="results" className="chapter bg-secondary py-24">
      <Reveal className="mx-auto mb-12 flex max-w-7xl flex-wrap items-end justify-between gap-6 px-5 md:px-10">
        <div>
          <Eyebrow>Real results</Eyebrow>
          <h2 className="font-display text-5xl md:text-6xl">Before &amp; after</h2>
        </div>
        <Button variant="outline" size="icon" onClick={() => setPaused((p) => !p)} aria-label={paused ? "Play results slideshow" : "Pause results slideshow"} className="size-12 rounded-full">
          {paused ? <Play className="size-4" /> : <Pause className="size-4" />}
        </Button>
      </Reveal>
      <div className="overflow-hidden">
        <div className={`flex w-max animate-marquee gap-6 ${paused ? "paused" : ""}`} style={{ animationDuration: "60s" }}>
          {[...results, ...results].map((src, i) => <img key={i} src={src} alt="Kolors weight loss result" loading="lazy" className="h-80 w-auto rounded-lg object-cover md:h-96" />)}
        </div>
      </div>
      <p className="mt-8 text-center text-xs text-muted-foreground">*Disclaimer: results may vary from person to person.</p>
    </section>;
}
function Why() {
  return <section id="why" className="mx-auto max-w-7xl px-5 py-28 md:px-10 md:py-36">
      <Reveal className="mb-16 max-w-2xl">
        <Eyebrow>What makes us different</Eyebrow>
        <h2 className="font-display text-5xl leading-tight md:text-6xl">Why choose Kolors?</h2>
      </Reveal>
      <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
        {careImage && <figure className="expertise-photo lg:sticky lg:top-24">
          <img src={careImage} alt="Illustrative personalised nutrition consultation" loading="lazy" className="aspect-[4/5] w-full rounded-lg object-cover" />
          <figcaption className="mt-3 text-xs text-muted-foreground">Illustrative image</figcaption>
        </figure>}
        <div className="expertise-stack">
        {reasons.map((r, i) => <Reveal key={r.t} delay={i * 100} className="expertise-chapter border-t border-border bg-background py-8">
            <p className="font-display text-5xl text-brand">{r.n}</p>
            <h3 className="mt-5 font-display text-3xl leading-tight">{r.t}</h3>
            <p className="mt-4 leading-relaxed text-muted-foreground">{r.d}</p>
          </Reveal>)}
        </div>
      </div>
    </section>;
}
function Treatments() {
  return <section id="treatments" className="expanding-band relative overflow-hidden bg-brand-deep py-24 text-primary-foreground md:py-28">
      <div className="relative mx-auto max-w-7xl px-5 md:px-10">
        <Reveal className="mb-16 flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow light>Our treatments</Eyebrow>
            <h2 className="font-display text-5xl md:text-6xl">Find your treatment</h2>
          </div>
          <a href="#contact" className="group flex items-center gap-2 border-b border-primary-foreground/50 pb-1 text-xs uppercase tracking-[0.2em]">Book consultation <ArrowRight className="size-4 transition group-hover:translate-x-1" /></a>
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {treatments.map((t, i) => <Reveal key={t.t} delay={i % 3 * 120}>
              <article className="treatment-card group h-full overflow-hidden rounded-lg border border-primary-foreground/15 transition duration-500 hover:-translate-y-1">
                {treatmentImages[i] && <div className="overflow-hidden"><img src={treatmentImages[i]?.src} alt={treatmentImages[i]?.alt} loading="lazy" className="treatment-image aspect-[3/2] w-full object-cover transition-transform duration-700 group-hover:scale-105" /></div>}
                <div className="p-6">
                <p className="text-xs text-mint">0{i + 1}</p>
                <h3 className="mt-4 font-display text-3xl">{t.t}</h3>
                <p className="mt-4 leading-relaxed text-primary-foreground/75">{t.d}</p>
                <Button asChild variant="link" className="mt-5 h-auto px-0 text-primary-foreground"><a href="#contact">Enquire <ArrowRight /></a></Button>
                </div>
              </article>
            </Reveal>)}
        </div>
        <p className="mt-8 text-xs text-primary-foreground/60">Treatment images are illustrative.</p>
      </div>
    </section>;
}
function Stories() {
  return <section id="stories" className="mx-auto max-w-7xl px-5 py-28 md:px-10 md:py-36">
      <Reveal className="mb-16 text-center">
        <Eyebrow>Client stories</Eyebrow>
        <h2 className="font-display text-5xl md:text-6xl">What our clients say</h2>
      </Reveal>
      <div className="grid gap-6 md:grid-cols-2">
        {testimonials.map((t, i) => <Reveal key={t.n} delay={i % 2 * 150}>
            <figure className="story-card h-full border-t border-border py-8">
              <div className="flex gap-1 text-accent">{Array.from({ length: 5 }, (_, k) => <Star key={k} className="size-4 fill-current" />)}</div>
              <blockquote className="mt-6 text-lg font-light leading-relaxed">"{t.q}"</blockquote>
              <figcaption className="mt-8 text-sm font-bold">{t.n}</figcaption>
            </figure>
          </Reveal>)}
      </div>
    </section>;
}
function Faq() {
  const [open, setOpen] = useState(0);
  return <section id="faq" className="bg-cream py-28 md:py-36">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-10 lg:grid-cols-[1fr_1.6fr]">
        <Reveal>
          <Eyebrow>Good to know</Eyebrow>
          <h2 className="font-display text-5xl leading-tight md:text-6xl">Frequently asked questions</h2>
        </Reveal>
        <div className="divide-y divide-border border-y border-border">
          {faqs.map((f, i) => <div key={f.q}>
              <Button variant="ghost" onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} className="h-auto w-full justify-between gap-6 whitespace-normal rounded-none px-0 py-6 text-left text-base hover:bg-transparent hover:text-brand">
                <span>{f.q}</span>
                <Plus className={`size-5 shrink-0 transition-transform duration-300 ${open === i ? "rotate-45" : ""}`} />
              </Button>
              <div className={`grid transition-all duration-500 ${open === i ? "grid-rows-[1fr] pb-6" : "grid-rows-[0fr]"}`}>
                <p className="overflow-hidden font-light leading-relaxed text-muted-foreground">{f.a}</p>
              </div>
            </div>)}
        </div>
      </div>
    </section>;
}
function Contact() {
  return <section id="contact" className="bg-primary px-5 py-24 text-primary-foreground md:px-10">
      <Reveal className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <div>
          <Eyebrow light>Talk to our experts</Eyebrow>
          <h2 className="font-display text-5xl leading-tight md:text-6xl">Ready to start? Let's talk.</h2>
          <p className="mt-6 max-w-md font-light text-primary-foreground/80">Share your details and a Kolors weight loss expert will call you back to plan your journey.</p>
          <a href={`tel:${PHONE}`} className="mt-8 inline-flex items-center gap-3 text-2xl"><Phone className="size-5" /> +91 76695 97894</a>
        </div>
        <div className="rounded-lg bg-background p-6 text-foreground md:p-8"><LeadForm /></div>
      </Reveal>
    </section>;
}
function Footer() {
  return <footer className="border-t border-border px-5 py-10 text-sm text-muted-foreground md:px-10">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
        <p>© 2026 Kolors Healthcare. All rights reserved.</p>
        <div className="flex flex-wrap gap-5">
          {[["Disclaimer", "disclaimer"], ["Privacy Policy", "privacy-policy"], ["Terms of Use", "terms-of-use"], ["Refund Policy", "refund-and-cancellation-policy"]].map(([l, p]) => <a key={p} href={`https://www.kolorshealthcare.com/${p}`} className="hover:text-foreground">{l}</a>)}
        </div>
      </div>
    </footer>;
}
export {
  App as default
};
