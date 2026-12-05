import {sourceContent} from '../../sourceContent';
import {useId,useRef,useState} from 'react';
import {gsap,useGSAP} from '../../animation';
import {Plus,MessageCircle} from 'lucide-react';
const faqs=sourceContent.faqs;
export function MorphingFaq(){
 const root=useRef(null),panels=useRef([]),answers=useRef([]),icons=useRef([]),transitions=useRef([]);
 const [open,setOpen]=useState(0);const id=useId();const opened=useRef(0);
 const {contextSafe}=useGSAP((context,safe)=>{
  panels.current.forEach((panel,i)=>gsap.set(panel,{height:i===0?'auto':0}));
  gsap.set(icons.current[0],{rotation:45});
  const resize=safe(()=>{
   // Only resync after a viewport-width change, not during panel height animation.
   transitions.current.forEach(tween=>tween?.kill());
   panels.current.forEach((panel,i)=>gsap.set(panel,{height:i===opened.current?'auto':0}));
  });
  let width=root.current.clientWidth;
  const observer=new ResizeObserver(()=>{const next=root.current.clientWidth;if(next!==width){width=next;resize();}});
  observer.observe(root.current);
  return()=>observer.disconnect();
 },{scope:root});
 const toggle=contextSafe(index=>{
  const previous=opened.current,next=previous===index?-1:index;
  const duration=window.matchMedia('(prefers-reduced-motion: reduce)').matches?0:.3;
  // Read the opening height before changing classes or writing animated styles.
  const targetHeight=next>=0?answers.current[next].getBoundingClientRect().height:0;
  opened.current=next;setOpen(next);
  [...new Set([previous,next])].filter(i=>i>=0).forEach(i=>{
   const panel=panels.current[i];transitions.current[i]?.kill();
   const opening=i===next;
   // One tween per affected panel; rapid clicks interrupt from the current height.
   transitions.current[i]=gsap.to(panel,{height:opening?targetHeight:0,duration,ease:'power2.out',overwrite:true,
    onComplete:()=>{if(opened.current===i)gsap.set(panel,{height:'auto'});}
   });
   gsap.to(icons.current[i],{rotation:opening?45:0,duration:Math.min(duration,.22),ease:'power2.out',overwrite:true});
  });
 });
 return <section className="faq-section section-pad" id="faq" ref={root}><div className="container faq-layout"><div className="section-head"><p className="eyebrow">Frequently asked questions</p><h2>Frequently Asked <em>Questions</em></h2><p>Questions about getting started? Here are a few things to know before your consultation.</p><a href="#contact" className="button outline"><MessageCircle size={18}/>Talk to our team</a></div><div className="faq-list">{faqs.map(([question,answer],i)=><article className={`faq-item ${open===i?'is-open':''}`} key={question}><h3><button type="button" id={`${id}-q${i}`} aria-expanded={open===i} aria-controls={`${id}-a${i}`} onClick={()=>toggle(i)}>{question}<span ref={el=>{icons.current[i]=el}}><Plus size={20}/></span></button></h3><div className="faq-panel" ref={el=>{panels.current[i]=el}} id={`${id}-a${i}`} role="region" aria-labelledby={`${id}-q${i}`} aria-hidden={open!==i} inert={open!==i}><div className="faq-answer" ref={el=>{answers.current[i]=el}}><p>{answer}</p></div></div></article>)}</div></div><p className="container faq-footnote">Personalised advice begins with an individual assessment.</p></section>
}
