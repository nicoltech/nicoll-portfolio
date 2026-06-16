import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ABOUT, PROFILE } from '../../data/content';
gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const ref = useRef<HTMLElement>(null);
  useEffect(()=>{
    const ctx=gsap.context(()=>{
      gsap.fromTo('.ab-r',{opacity:0,y:50},{opacity:1,y:0,duration:.9,stagger:.15,ease:'power3.out',scrollTrigger:{trigger:ref.current,start:'top 75%'}});
    },ref);
    return ()=>ctx.revert();
  },[]);

  return (
    <section className="section" id="about" ref={ref}>
      <div className="grid-bg"/>
      <div className="orb orb-p" style={{width:500,height:500,top:'-10%',right:'-8%'}}/>
      <div style={{position:'relative',zIndex:2,maxWidth:1320,margin:'0 auto'}}>
        <div className="ab-r"><span className="eyebrow">About Me</span></div>
        <div className="ab-r"><h2 className="section-title">Who I Am</h2></div>

        <div style={{display:'grid',gridTemplateColumns:'1.5fr 1fr',gap:64,marginTop:40,alignItems:'start'}}>
          <div>
            {ABOUT.map((p,i)=>(
              <p className="ab-r" key={i} style={{fontSize:'1.05rem',lineHeight:1.85,color:'var(--text-2)',marginBottom:'1.4rem'}}>{p}</p>
            ))}
            {/* Languages */}
            <div className="ab-r" style={{display:'flex',gap:12,marginTop:8}}>
              {[['🇬🇧','English','C2'],['🇵🇪','Español','Nativo']].map(([f,l,l2])=>(
                <div key={l} style={{display:'flex',alignItems:'center',gap:8,background:'var(--surface)',border:'1px solid var(--border)',borderRadius:999,padding:'8px 18px'}}>
                  <span>{f}</span>
                  <span style={{fontFamily:'var(--f-mono)',fontSize:'.8rem',color:'var(--text-2)'}}>{l}</span>
                  <span style={{fontFamily:'var(--f-mono)',fontSize:'.72rem',color:'var(--cyan)',fontWeight:700}}>{l2}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Card */}
          <div className="ab-r glass" style={{padding:32,position:'sticky',top:120}}>
            {[
              {label:'Current Role',val:'Specialized Security Services Analyst',sub:'SecureSoft Corporation',col:'var(--purple)'},
              {label:'Education',val:'Técnico en Ciberseguridad',sub:'SENATI · 2022 – 2025',col:'var(--cyan)'},
              {label:'Building',val:'AegisOne',sub:'AI Security Intelligence OS',col:'var(--green)'},
              {label:'Location',val:PROFILE.location,sub:'',col:'var(--amber)'},
            ].map((item,i,arr)=>(
              <div key={item.label} style={{paddingBottom:i<arr.length-1?20:0,marginBottom:i<arr.length-1?20:0,borderBottom:i<arr.length-1?'1px solid var(--border)':'none'}}>
                <div style={{fontFamily:'var(--f-mono)',fontSize:'.65rem',letterSpacing:'.2em',color:'var(--text-3)',textTransform:'uppercase',marginBottom:6}}>{item.label}</div>
                <div style={{fontFamily:'var(--f-display)',fontSize:'1rem',fontWeight:700,color:'var(--text-1)',marginBottom:2}}>{item.val}</div>
                {item.sub&&<div style={{fontSize:'.82rem',color:'var(--text-3)'}}>{item.sub}</div>}
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{`@media(max-width:900px){#about .ab-grid{grid-template-columns:1fr!important}}`}</style>
    </section>
  );
}
