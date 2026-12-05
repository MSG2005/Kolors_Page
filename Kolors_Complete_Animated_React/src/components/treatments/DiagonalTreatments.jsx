import {useRef,useState} from 'react';
import {gsap,useGSAP,image} from '../../animation';
const treatments=[
 ['Weight Loss','Personalised nutrition and lifestyle guidance.','nutrition.jpg'],
 ['Inch Loss','Discuss targeted body care options with a plan shaped around your concerns.','intro-consultation.png'],
 ['Figure Correction','A plan shaped around your concerns, routine and individual goals.','movement.jpg'],
 ['Body Toning','Movement, guidance and suitable care options.','fitness.jpg'],
 ['Lipo Gel','Understand the programme, suitability and available body care options.','body-care.jpg'],
 ['Cryomatic','Explore the approach with our care team before deciding on a programme.','consultation.jpg'],
];
const pad=n=>String(n).padStart(2,'0');
export function DiagonalTreatments(){const root=useRef(null),pin=useRef(null),cards=useRef([]),copies=useRef([]),number=useRef(null);const [active,setActive]=useState(0);
 useGSAP(()=>{const mm=gsap.matchMedia();mm.add('(min-width: 961px) and (prefers-reduced-motion: no-preference)',()=>{
  const current={left:'22%',top:'18%',width:'43%',height:'58%',autoAlpha:1};
  const previous={left:'0%',top:'0%',width:'20%',height:'23%',autoAlpha:.75};
  const next={left:'76%',top:'68%',width:'23%',height:'27%',autoAlpha:.8};
  cards.current.forEach((card,i)=>gsap.set(card,i===0?current:i===1?next:{...next,top:'110%',autoAlpha:0}));
  copies.current.forEach((copy,i)=>gsap.set(copy,{autoAlpha:i===0?1:0,y:i===0?0:18}));
  const tl=gsap.timeline({scrollTrigger:{trigger:root.current,start:'top 88px',end:()=>`+=${(treatments.length-1)*window.innerHeight*.85}`,pin:pin.current,scrub:.65,invalidateOnRefresh:true,onUpdate:self=>{const idx=Math.min(5,Math.floor(self.progress*5+.45));setActive(idx)}}});
  for(let i=0;i<treatments.length-1;i++){
   const time=i*1.2+.12;
   if(i>0)tl.to(cards.current[i-1],{left:'-25%',top:'-35%',autoAlpha:0,duration:.8,ease:'power2.inOut'},time);
   tl.to(cards.current[i],{...previous,duration:.9,ease:'power2.inOut'},time);
   tl.to(cards.current[i+1],{...current,duration:.9,ease:'power2.inOut'},time);
   if(i+2<treatments.length)tl.fromTo(cards.current[i+2],{...next,top:'110%',autoAlpha:0},{...next,duration:.9,ease:'power2.inOut'},time);
   tl.to(copies.current[i],{autoAlpha:0,y:-20,duration:.3},time);
   tl.to(copies.current[i+1],{autoAlpha:1,y:0,duration:.4},time+.5);
   tl.to(number.current,{yPercent:-(i+1)*100/treatments.length,duration:.9,ease:'power2.inOut'},time);
  }
  return()=>setActive(0);
 });return()=>mm.revert()},{scope:root});
 return <section className="diagonal-section" id="treatments" ref={root}><div className="dg-pin" ref={pin}><div className="container"><div className="section-head horizontal"><div><p className="eyebrow">Our treatments</p><h2>Care for your goals. <em>Made personal.</em></h2></div><a href="#contact" className="button outline">Book a consultation</a></div><div className="dg-desktop"><div className="dg-stage">{treatments.map(([title,description,photo],i)=><div key={title} ref={el=>{cards.current[i]=el}} className="dg-image" aria-hidden="true"><img src={image(photo)} alt="" width="1000" height="750"/><span>{pad(i+1)} / {title}</span></div>)}<div className="dg-copy-slot">{treatments.map(([title,description],i)=><div className="dg-copy" key={title} ref={el=>{copies.current[i]=el}} aria-hidden={active!==i} inert={active!==i}><span className="eyebrow">{pad(i+1)} / 06</span><h3>{title}</h3><p>{description}</p><a href="#contact" className="button green">Enquire about this programme</a></div>)}</div></div><div className="dg-bottom"><div className="dg-counter"><span className="dg-counter-window"><span ref={number}>{treatments.map((_,i)=><span key={i}>{pad(i+1)}</span>)}</span></span><span>/ 06</span></div><div className="gallery-hint"><p>Scroll to explore treatments</p><div className="segments" aria-hidden="true">{treatments.map((_,i)=><span key={i} className={i===active?'active':''}/>)}</div></div><a href="#stories" className="text-link">Skip gallery</a></div></div><div className="dg-static">{treatments.map(([title,description,photo])=><article key={title}><img src={image(photo)} alt={`Illustrative ${title.toLowerCase()} imagery`} loading="lazy" width="1000" height="750"/><div><h3>{title}</h3><p>{description}</p><a href="#contact" className="text-link">Enquire about this programme</a></div></article>)}</div><p className="small-note">Supporting photography is illustrative. Programme suitability is assessed individually.</p></div></div></section>
}
