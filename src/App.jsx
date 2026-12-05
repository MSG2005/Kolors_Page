import {
  VideoTestimonials,
  SourceFooter
} from './components/SourceSections';
import {HeroHeader} from './components/hero/HeroHeader';
import {EpisodeHero} from './components/hero/EpisodeHero';
import {IntroSection} from './components/intro/IntroSection';
import {ResultsGallery} from './components/results/ResultsGallery';
import {WhyTimeline} from './components/why/WhyTimeline';
import {DiagonalTreatments} from './components/treatments/DiagonalTreatments';
import {StoryStack} from './components/stories/StoryStack';
import {MorphingFaq} from './components/faq/MorphingFaq';
import {image} from './animation';
import './components/hero/hero.css';
import './website.css';
export default function App(){return <><a className="skip-link" href="#main">Skip to content</a><HeroHeader/><main id="main"><EpisodeHero/><div className="services-marquee" aria-label="Weight loss, inch loss, body toning and figure correction"><div aria-hidden="true">{Array.from({length:4},(_,i)=><span key={i}>Weight Loss <i>✦</i> Inch Loss <i>✦</i> Body Toning <i>✦</i> Figure Correction <i>✦</i></span>)}</div></div><IntroSection/><ResultsGallery/><WhyTimeline/><DiagonalTreatments/><VideoTestimonials/><StoryStack/><MorphingFaq/></main><SourceFooter/></>}
