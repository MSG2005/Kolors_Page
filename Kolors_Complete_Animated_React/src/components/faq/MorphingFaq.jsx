import {useId,useRef,useState} from 'react';
import {gsap,useGSAP} from '../../animation';
import {Plus,MessageCircle} from 'lucide-react';
const faqs=[
 ['Which programme is right for me?','Your consultation is the starting point. The team reviews your goals, health history and lifestyle before discussing suitable options.'],
 ['How soon can I expect to see changes?','Timing differs by individual and programme. Ask the team what progress is reasonable for your circumstances and how it will be monitored.'],
 ['How can I maintain my progress?','Nutrition, movement and consistent lifestyle habits can support weight management. Discuss a follow-up plan that fits your routine.'],
 ['What if I have an existing medical condition?','Tell the team about your health conditions, medicines and previous treatments. Suitability needs an individual assessment before starting.'],
 ['What happens at the first consultation?','You can discuss your concerns, ask about available programmes and understand the recommended next steps, costs and follow-up.'],
 ['How do I book an appointment?','Complete the form below to prepare a WhatsApp enquiry, or call +91 90144 96666 to speak with the team.'],
];
export function MorphingFaq(){const root=useRef(null),panels=useRef([]),answers=useRef([]),buttons=useRef([]),icons=useRef([]),bridges=useRef([]);const [open,setOpen]=useState(0);const id=useId();const opened=useRef(0);
 const {contextSafe}=useGSAP(()=>{
  panels.current.forEach((panel,i)=>gsap.set(panel,{height:i===0?'auto':0,autoAlpha:i===0?1:0}));
  gsap.set(bridges.current,{scaleY:0,autoAlpha:0,transformOrigin:'top center'});
  gsap.set(icons.current[0],{rotation:45});
 },{scope:root});
 const toggle=contextSafe(index=>{
  const next=opened.current===index?-1:index;const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;opened.current=next;setOpen(next);
  panels.current.forEach((panel,i)=>{
   gsap.killTweensOf([panel,answers.current[i],icons.current[i],bridges.current[i],buttons.current[i]]);
   const on=i===next;
   const timeline=gsap.timeline({defaults:{overwrite:'auto'}});
   if(on){
    // A soft connector stretches out of the pill as the answer expands, then recedes.
    timeline.set(panel,{autoAlpha:1})
     .fromTo(bridges.current[i],{scaleY:0,autoAlpha:0},{scaleY:1.7,autoAlpha:1,duration:reduced?0:.22,ease:'power2.out'},0)
     .to(panel,{height:'auto',duration:reduced?0:.6,ease:'power3.inOut'},0)
     .fromTo(answers.current[i],{y:-12,opacity:0,borderRadius:'38px 38px 28px 28px'},{y:0,opacity:1,borderRadius:'18px',duration:reduced?0:.5,ease:'power2.out'},reduced?0:.12)
     .to(bridges.current[i],{scaleY:0,autoAlpha:0,duration:reduced?0:.3},reduced?0:.3);
   }else{
    timeline.to(panel,{height:0,autoAlpha:0,duration:reduced?0:.35,ease:'power2.inOut'},0).set(bridges.current[i],{autoAlpha:0,scaleY:0});
   }
   timeline.to(icons.current[i],{rotation:on?45:0,duration:reduced?0:.3},0);
  });
 });
 return <section className="faq-section section-pad" id="faq" ref={root}><div className="container faq-layout"><div className="section-head"><p className="eyebrow">Frequently asked questions</p><h2>A little clarity.<br/><em>A confident start.</em></h2><p>Questions about getting started? Here are a few things to know before your consultation.</p><a href="#contact" className="button outline"><MessageCircle size={18}/>Talk to our team</a></div><div className="faq-list">{faqs.map(([question,answer],i)=><article className={`faq-item ${open===i?'is-open':''}`} key={question}><h3><button type="button" id={`${id}-q${i}`} ref={el=>{buttons.current[i]=el}} aria-expanded={open===i} aria-controls={`${id}-a${i}`} onClick={()=>toggle(i)}>{question}<span ref={el=>{icons.current[i]=el}}><Plus size={20}/></span></button></h3><span className="faq-bridge" ref={el=>{bridges.current[i]=el}} aria-hidden="true"/><div className="faq-panel" ref={el=>{panels.current[i]=el}} id={`${id}-a${i}`} role="region" aria-labelledby={`${id}-q${i}`} aria-hidden={open!==i} inert={open!==i}><div className="faq-answer" ref={el=>{answers.current[i]=el}}><p>{answer}</p></div></div></article>)}</div></div><p className="container faq-footnote">Personalised advice begins with an individual assessment.</p></section>
}
