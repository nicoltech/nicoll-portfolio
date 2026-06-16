import { useEffect, useRef } from 'react';
import { gsap } from 'gsap'; import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiArrowUpRight } from 'react-icons/fi';
import { PROJECTS } from '../../data/content';
gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
  const ref = useRef<HTMLElement>(null);
  useEffect(()=>{
    const ctx=gsap.context(()=>{
      gsap.fromTo('.pj-c',{opacity:0,y:60},{opacity:1,y:0,duration:.85,stagger:.14,ease:'power3.out',scrollTrigger:{trigger:ref.current,start:'top 72%'}});
    },ref);
    return ()=>ctx.revert();
  },[]);

  return (
    <section className="section" id="projects" ref={ref}>
      <div className="orb orb-p" style={{width:500,height:500,top:'5%',right:'-5%'}}/>
      <div style={{position:'relative',zIndex:2,maxWidth:1320,margin:'0 auto'}}>
        <span className="eyebrow">Selected Work</span>
        <h2 className="section-title">Projects</h2>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(300px,1fr))',gap:24,marginTop:40}}>
          {PROJECTS.map(p=>(
            <a href={p.link} target="_blank" rel="noreferrer" key={p.id} className="pj-c glass" data-cur style={{
              display:'flex',flexDirection:'column',padding:32,position:'relative',overflow:'hidden',
              transition:'transform .35s var(--ease-out),border-color .3s',textDecoration:'none',
            }}
            onMouseOver={e=>{const el=e.currentTarget;el.style.transform='translateY(-8px)';el.style.borderColor='rgba(139,92,246,.4)';}}
            onMouseOut={e=>{const el=e.currentTarget;el.style.transform='none';el.style.borderColor='var(--border)';}}
            >
              {/* glow */}
              <div style={{position:'absolute',top:-50,right:-50,width:200,height:200,background:'radial-gradient(circle,rgba(139,92,246,.18),transparent 70%)',pointerEvents:'none'}}/>

              {/* header */}
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:20}}>
                <span style={{fontFamily:'var(--f-mono)',fontSize:'2rem',fontWeight:700,color:'var(--border)',lineHeight:1}}>{p.num}</span>
                <div style={{display:'flex',alignItems:'center',gap:8}}>
                  <span style={{display:'flex',alignItems:'center',gap:5,fontFamily:'var(--f-mono)',fontSize:'.68rem',color:p.statusColor}}>
                    <span style={{width:6,height:6,borderRadius:'50%',background:p.statusColor,display:'block',boxShadow:`0 0 6px ${p.statusColor}`}}/>
                    {p.status}
                  </span>
                  <FiArrowUpRight style={{color:'var(--text-3)',fontSize:'1.1rem'}}/>
                </div>
              </div>

              <h3 style={{fontFamily:'var(--f-display)',fontSize:'1.4rem',fontWeight:800,color:'var(--text-1)',marginBottom:4}}>{p.title}</h3>
              <div style={{fontFamily:'var(--f-mono)',fontSize:'.76rem',color:'var(--cyan)',marginBottom:14}}>{p.sub}</div>
              <p style={{fontSize:'.88rem',color:'var(--text-2)',lineHeight:1.7,marginBottom:20,flex:1}}>{p.desc}</p>
              <div style={{display:'flex',flexWrap:'wrap',gap:8}}>
                {p.tags.map(t=><span className="tag" key={t}>{t}</span>)}
              </div>

              {p.featured&&<div style={{position:'absolute',bottom:16,right:16,fontFamily:'var(--f-mono)',fontSize:'.6rem',letterSpacing:'.2em',color:'var(--purple)',border:'1px solid rgba(139,92,246,.25)',borderRadius:999,padding:'3px 10px',background:'rgba(139,92,246,.06)'}}>FLAGSHIP</div>}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
