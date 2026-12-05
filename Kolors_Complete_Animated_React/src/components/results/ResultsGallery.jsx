import {useRef,useState} from 'react';
import {ChevronLeft,ChevronRight,ChevronsLeftRight} from 'lucide-react';
import {gsap,useGSAP,image} from '../../animation';
const photos=[3,4,5];
function Comparison({number}) {
 const [position,setPosition]=useState(50);
 // Source photos are existing side-by-side result artwork; CSS displays each half.
 const sprite={backgroundImage:`url("${image(`result-${number}.webp`)}")`};
 return <article className="result-card"><div className="comparison" style={{'--split':`${position}%`}}>
  <div className="comparison-layer comparison-after" style={sprite}/>
  <div className="comparison-layer comparison-before" style={{...sprite,clipPath:`inset(0 ${100-position}% 0 0)`}}/>
  <span className="comparison-label before">Before</span><span className="comparison-label after">After</span>
  <div className="comparison-divider" aria-hidden="true"><span><ChevronsLeftRight size={20}/></span></div>
  <input type="range" min="0" max="100" value={position} onChange={e=>setPosition(Number(e.target.value))} aria-label={`Before and after comparison ${number}`} aria-valuetext={`${position}% before image visible`}/>
 </div><div className="result-caption"><h3>Client journey</h3><p>Individual experience</p></div></article>
}
export function ResultsGallery(){const root=useRef(null),rail=useRef(null);const [page,setPage]=useState(0);
 useGSAP(()=>{const media=gsap.matchMedia();media.add('(prefers-reduced-motion: no-preference)',()=>{gsap.from(root.current.querySelector('.section-head'),{y:24,opacity:0,duration:.8,scrollTrigger:{trigger:root.current,start:'top 85%',once:true}})});return()=>media.revert()},{scope:root});
 const move=d=>{const el=rail.current;el.scrollBy({left:d*(el.firstElementChild.getBoundingClientRect().width+24),behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})};
 return <section className="results-section section-pad" id="results" ref={root}><div className="container"><div className="section-head horizontal"><div><p className="eyebrow">Real results</p><h2>Every journey,<br/><em>a personal story.</em></h2><p>Explore individual client journeys. Experiences and results vary.</p></div><div className="round-controls"><button onClick={()=>move(-1)} aria-label="Previous client journey"><ChevronLeft/></button><button onClick={()=>move(1)} aria-label="Next client journey"><ChevronRight/></button></div></div><div className="results-rail" ref={rail} onScroll={()=>{const el=rail.current;setPage(Math.round(el.scrollLeft/(el.firstElementChild.getBoundingClientRect().width+24)))}}>{photos.map(n=><Comparison key={n} number={n}/>)}</div><div className="gallery-hint"><p>Swipe to explore</p><div className="segments" aria-hidden="true">{photos.map((n,i)=><span key={n} className={i===page?'active':''}/>)}</div></div><p className="small-note">Results vary from person to person. Photographs do not predict individual outcomes.</p></div></section>
}
