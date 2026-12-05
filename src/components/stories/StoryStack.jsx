import {sourceContent} from '../../sourceContent';
import {useRef} from 'react';
import {ChevronLeft,ChevronRight} from 'lucide-react';
import {gsap,useGSAP} from '../../animation';
const stories=sourceContent.stories;
// The exported name stays the same so existing imports do not need changing.
export function StoryStack(){
 const root=useRef(null),rail=useRef(null),group=useRef(null),groupWidth=useRef(0);
 const navigating=useRef(false),holdUntil=useRef(0),hovered=useRef(false),focused=useRef(false),pointer=useRef(false);
 const reduced=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const wrap=()=>{
  const el=rail.current,width=groupWidth.current;if(!el||!width)return;
  if(el.scrollLeft<width*.25)el.scrollLeft+=width;
  else if(el.scrollLeft>=width*2)el.scrollLeft-=width;
 };
 const {contextSafe}=useGSAP((context,safe)=>{
  const measure=safe(()=>{
   gsap.killTweensOf(rail.current);navigating.current=false;
   groupWidth.current=group.current.getBoundingClientRect().width;
   rail.current.scrollLeft=groupWidth.current;
  });
  measure();
  const observer=new ResizeObserver(measure);observer.observe(group.current);
  const tick=(time,delta)=>{
   if(reduced()||navigating.current||hovered.current||focused.current||pointer.current||document.hidden||performance.now()<holdUntil.current)return;
   rail.current.scrollLeft+=28*Math.min(delta,50)/1000;
   wrap();
  };
  gsap.ticker.add(tick);
  const release=()=>{pointer.current=false;holdUntil.current=performance.now()+1200};
  window.addEventListener('pointerup',release);window.addEventListener('pointercancel',release);
  return()=>{observer.disconnect();gsap.ticker.remove(tick);window.removeEventListener('pointerup',release);window.removeEventListener('pointercancel',release);};
 },{scope:root});
 const move=contextSafe(direction=>{
  const el=rail.current;gsap.killTweensOf(el);wrap();
  const card=group.current.firstElementChild;
  const distance=card.getBoundingClientRect().width+24;
  navigating.current=true;holdUntil.current=performance.now()+1600;
  gsap.to(el,{scrollLeft:el.scrollLeft+direction*distance,duration:reduced()?0:.45,ease:'power2.out',overwrite:true,
   onComplete:()=>{navigating.current=false;wrap()},onInterrupt:()=>{navigating.current=false}
  });
 });
 const interact=()=>{holdUntil.current=performance.now()+1600;gsap.killTweensOf(rail.current);navigating.current=false};
 return <section className="stories-section section-pad" id="stories" ref={root}><div className="container"><div className="section-head horizontal"><div><p className="eyebrow">Client stories</p><h2>Customer <em>Testimonials</em></h2><p>Personal perspectives on the Kolors care journey.</p></div><div className="round-controls"><button type="button" onClick={()=>move(-1)} aria-label="Previous client story"><ChevronLeft/></button><button type="button" onClick={()=>move(1)} aria-label="Next client story"><ChevronRight/></button></div></div><div className="story-scroll" ref={rail} tabIndex={0} role="region" aria-label="Client testimonials. Scroll horizontally or use the previous and next buttons." onMouseEnter={()=>{hovered.current=true}} onMouseLeave={()=>{hovered.current=false}} onFocus={()=>{focused.current=true}} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))focused.current=false}} onPointerDown={()=>{pointer.current=true;interact()}} onWheel={interact} onKeyDown={e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowLeft'?-1:1)}}} onScroll={()=>{if(!navigating.current)wrap()}}>{[0,1,2,3].map(copy=><div key={copy} className="story-scroll-group" ref={copy===1?group:undefined} aria-hidden={copy!==1}>{stories.map(story=><article className="story-scroll-card" key={story.name}><div className="review-rating"><img src={`${import.meta.env.BASE_URL}img/google.webp`} alt="Google" width="24" height="24"/><span aria-label="5 out of 5 stars">★★★★★</span></div><blockquote>{story.quote}</blockquote><div><strong>{story.name}</strong><span>{story.label}</span></div></article>)}</div>)}</div><p className="story-scroll-hint">Swipe to explore</p><div className="story-disclaimer"><p>Experiences and outcomes vary from person to person.</p><a href="#contact" className="button outline">Talk to our team</a></div></div></section>
}
