import {HeroHeader} from './components/hero/HeroHeader';
import {EpisodeHero} from './components/hero/EpisodeHero';
import {IntroSection} from './components/intro/IntroSection';
import {ResultsGallery} from './components/results/ResultsGallery';
import {WhyTimeline} from './components/why/WhyTimeline';
import {DiagonalTreatments} from './components/treatments/DiagonalTreatments';
import {StoryStack} from './components/stories/StoryStack';
import {MorphingFaq} from './components/faq/MorphingFaq';
import {Consultation} from './components/contact/Consultation';
import {image} from './animation';
import './components/hero/hero.css';
import './website.css';
export default function App(){return <><a className="skip-link" href="#main">Skip to content</a><HeroHeader/><main id="main"><EpisodeHero/><div className="services-marquee" aria-label="Weight loss, inch loss, body toning and figure correction"><div aria-hidden="true">{Array.from({length:4},(_,i)=><span key={i}>Weight Loss <i>✦</i> Inch Loss <i>✦</i> Body Toning <i>✦</i> Figure Correction <i>✦</i></span>)}</div></div><IntroSection/><ResultsGallery/><WhyTimeline/><DiagonalTreatments/><StoryStack/><MorphingFaq/><Consultation/></main><footer className="site-footer"><div className="container footer-grid"><div><img src={image('kolors-logo-transparent.svg')} alt="Kolors Healthcare" width="145" height="75"/><p>Personalised care.<br/>A thoughtful first step.</p></div><div><h3>Explore</h3><a href="#episode">The episode</a><a href="#why">Our approach</a><a href="#treatments">Programmes</a><a href="#stories">Client stories</a></div><div><h3>Get in touch</h3><a href="tel:+919014496666">+91 90144 96666</a><a href="#contact">Book a consultation</a><a href="https://www.kolorshealthcare.com/">Visit Kolors Healthcare</a></div><div><h3>Information</h3><a href="https://www.kolorshealthcare.com/privacy-policy">Privacy policy</a><a href="https://www.kolorshealthcare.com/terms-of-use">Terms of use</a><a href="https://www.kolorshealthcare.com/disclaimer">Disclaimer</a></div></div><div className="container footer-bottom">© {new Date().getFullYear()} Kolors Healthcare. All rights reserved.</div></footer></>}
