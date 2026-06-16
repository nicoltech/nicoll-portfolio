import { useEffect, useRef } from 'react';
import { gsap } from 'gsap'; import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AEGISONE, PROFILE } from '../../data/content';
gsap.registerPlugin(ScrollTrigger);

export default function AegisOne() {
  const ref = useRef<HTMLElement>(null);
  useEffect(()=>{
    const ctx=gsap.context(()=>{
      gsap.fromTo('.ag-r',{opacity:0,y:40},{opacity:1,y:0,duration:.85,stagger:.12,ease:'power3.out',scrollTrigger:{trigger:ref.current,start:'top 72%'}});
    },ref);
    return ()=>ctx.revert();
  },[]);

  return (
    <section className="section" id="aegisone" ref={ref} style={{background:'radial-gradient(ellipse at 20% 50%,rgba(139,92,246,.07),transparent 60%)'}}>
      <div className="grid-bg"/>
      <div className="orb orb-p" style={{width:700,height:700,top:'-25%',left:'-12%',opacity:.6}}/>
      <div className="orb orb-c" style={{width:400,height:400,bottom:'-10%',right:'-5%'}}/>
      <div style={{position:'relative',zIndex:2,maxWidth:1320,margin:'0 auto'}}>
        <div className="ag-r"><span className="eyebrow">What I'm Building</span></div>
        <div className="ag-r" style={{marginBottom:8}}><h2 className="section-title">AegisOne</h2></div>
        <div className="ag-r" style={{fontFamily:'var(--f-mono)',fontSize:'.9rem',color:'var(--cyan)',marginBottom:40}}>{AEGISONE.tagline}</div>

        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:56,alignItems:'start'}}>
          <div>
            <div className="ag-r glass" style={{padding:28,marginBottom:20,borderLeft:'2px solid var(--purple)'}}>
              <h4 style={{fontFamily:'var(--f-display)',fontSize:'1rem',color:'var(--purple)',marginBottom:8}}>Vision</h4>
              <p style={{fontSize:'.92rem',color:'var(--text-2)',lineHeight:1.8}}>{AEGISONE.vision}</p>
            </div>
            <div className="ag-r glass" style={{padding:28,marginBottom:24,borderLeft:'2px solid var(--cyan)'}}>
              <h4 style={{fontFamily:'var(--f-display)',fontSize:'1rem',color:'var(--cyan)',marginBottom:8}}>The Problem</h4>
              <p style={{fontSize:'.92rem',color:'var(--text-2)',lineHeight:1.8}}>{AEGISONE.problem}</p>
            </div>
            <div className="ag-r">
              <div style={{fontFamily:'var(--f-mono)',fontSize:'.65rem',letterSpacing:'.2em',color:'var(--text-3)',textTransform:'uppercase',marginBottom:12}}>Built With</div>
              <div style={{display:'flex',flexWrap:'wrap',gap:8}}>
                {AEGISONE.stack.map(s=><span className="tag" key={s}>{s}</span>)}
              </div>
            </div>
          </div>

          <div>
            <h3 className="ag-r" style={{fontFamily:'var(--f-display)',fontSize:'1.2rem',fontWeight:700,color:'var(--text-1)',marginBottom:16}}>Architecture</h3>
            {AEGISONE.modules.map((m,i)=>(
              <div className="ag-r glass" key={i} style={{display:'flex',gap:16,padding:'20px 22px',marginBottom:12,alignItems:'flex-start',transition:'border-color .3s'}}
              onMouseOver={e=>e.currentTarget.style.borderColor='rgba(139,92,246,.4)'}
              onMouseOut={e=>e.currentTarget.style.borderColor='var(--border)'}
              >
                <span style={{fontFamily:'var(--f-display)',fontWeight:900,fontSize:'1.2rem',background:'var(--gp)',WebkitBackgroundClip:'text',backgroundClip:'text',WebkitTextFillColor:'transparent',flexShrink:0}}>{m.n}</span>
                <div>
                  <div style={{fontFamily:'var(--f-display)',fontSize:'.92rem',fontWeight:700,color:'var(--text-1)',marginBottom:4}}>{m.name}</div>
                  <div style={{fontSize:'.83rem',color:'var(--text-3)',lineHeight:1.6}}>{m.desc}</div>
                </div>
              </div>
            ))}
            <div className="ag-r" style={{marginTop:20}}>
              <a href={PROFILE.github} target="_blank" rel="noreferrer" className="btn btn-grad" data-cur>
                View on GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
      <style>{`@media(max-width:900px){#aegisone>div>div:last-child{grid-template-columns:1fr!important}}`}</style>
    </section>
  );
}
