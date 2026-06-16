import { useEffect, useRef } from 'react';
import { gsap } from 'gsap'; import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SKILLS } from '../../data/content';
gsap.registerPlugin(ScrollTrigger);

export default function Skills() {
  const ref = useRef<HTMLElement>(null);
  useEffect(()=>{
    const ctx=gsap.context(()=>{
      gsap.fromTo('.sk-g',{opacity:0,y:50,scale:.95},{opacity:1,y:0,scale:1,duration:.7,stagger:.1,ease:'back.out(1.5)',scrollTrigger:{trigger:ref.current,start:'top 72%'}});
      gsap.utils.toArray<HTMLElement>('.sk-pill').forEach((el,i)=>{
        gsap.to(el,{y:i%2===0?-7:7,duration:1.8+(i%4)*.3,repeat:-1,yoyo:true,ease:'sine.inOut',delay:i*.05});
      });
    },ref);
    return ()=>ctx.revert();
  },[]);
  return (
    <section className="section" id="skills" ref={ref}>
      <div className="grid-bg"/>
      <div className="orb orb-c" style={{width:400,height:400,top:'5%',right:'-5%'}}/>
      <div style={{position:'relative',zIndex:2,maxWidth:1320,margin:'0 auto'}}>
        <span className="eyebrow">Arsenal</span>
        <h2 className="section-title">Skills & Tech Stack</h2>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(290px,1fr))',gap:20,marginTop:40}}>
          {SKILLS.map(g=>(
            <div className="sk-g glass" key={g.cat} style={{padding:26}}>
              <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:14}}>
                <span style={{fontSize:'1.3rem'}}>{g.icon}</span>
                <h4 style={{fontFamily:'var(--f-display)',fontSize:'.92rem',color:'var(--cyan)'}}>{g.cat}</h4>
              </div>
              <div style={{display:'flex',flexWrap:'wrap',gap:8}}>
                {g.items.map(s=>(
                  <span className="sk-pill" key={s} style={{
                    display:'inline-block',fontFamily:'var(--f-mono)',fontSize:'.7rem',letterSpacing:'.06em',
                    padding:'5px 12px',borderRadius:999,border:'1px solid var(--border)',
                    color:'var(--text-2)',background:'var(--surface)',transition:'all .25s',cursor:'default',
                  }}
                  onMouseOver={e=>{const el=e.currentTarget;el.style.borderColor='var(--purple)';el.style.color='var(--purple)';el.style.boxShadow='0 0 14px rgba(139,92,246,.3)';}}
                  onMouseOut={e=>{const el=e.currentTarget;el.style.borderColor='var(--border)';el.style.color='var(--text-2)';el.style.boxShadow='none';}}
                  >{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
