import { useEffect, useRef } from 'react';
import { gsap } from 'gsap'; import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { VOLUNTEER } from '../../data/content';
gsap.registerPlugin(ScrollTrigger);

export default function Volunteer() {
  const ref = useRef<HTMLElement>(null);
  useEffect(()=>{
    const ctx=gsap.context(()=>{
      gsap.fromTo('.vl-r',{opacity:0,y:40},{opacity:1,y:0,duration:.85,stagger:.13,ease:'power3.out',scrollTrigger:{trigger:ref.current,start:'top 74%'}});
    },ref);
    return ()=>ctx.revert();
  },[]);

  return (
    <section className="section" id="community" ref={ref}>
      <div className="grid-bg"/>
      <div className="orb orb-p" style={{width:400,height:400,top:'5%',right:'-3%'}}/>
      <div style={{position:'relative',zIndex:2,maxWidth:1320,margin:'0 auto'}}>
        <div className="vl-r"><span className="eyebrow">Leadership & Community</span></div>
        <div className="vl-r"><h2 className="section-title">Community Impact</h2></div>
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:40,marginTop:40,alignItems:'start'}}>
          <div className="vl-r glass" style={{padding:36}}>
            <div style={{fontSize:'2.5rem',marginBottom:16}}>🤝</div>
            <div style={{display:'inline-block',fontFamily:'var(--f-mono)',fontSize:'.68rem',letterSpacing:'.18em',color:'var(--amber)',border:'1px solid rgba(245,158,11,.25)',borderRadius:999,padding:'4px 14px',background:'rgba(245,158,11,.06)',marginBottom:14}}>{VOLUNTEER.ministry}</div>
            <h3 style={{fontFamily:'var(--f-display)',fontSize:'1.3rem',fontWeight:700,color:'var(--text-1)',marginBottom:4}}>{VOLUNTEER.org}</h3>
            <div style={{fontFamily:'var(--f-mono)',fontSize:'.78rem',color:'var(--cyan)',marginBottom:14}}>{VOLUNTEER.program}</div>
            <p style={{fontSize:'.9rem',color:'var(--text-2)',lineHeight:1.75,marginBottom:20}}>{`Participación activa en el Programa de Voluntariado Juvenil de la SENAJU, organismo del Ministerio de Educación registrado en el MIMP con código ${VOLUNTEER.code}.`}</p>
            <div style={{display:'flex',gap:32,marginBottom:20}}>
              {[[VOLUNTEER.sessions,'Jornadas'],[VOLUNTEER.hours,'Horas']].map(([n,l])=>(
                <div key={l} style={{display:'flex',flexDirection:'column',alignItems:'center'}}>
                  <span style={{fontFamily:'var(--f-display)',fontWeight:900,fontSize:'2.5rem',background:'var(--gp)',WebkitBackgroundClip:'text',backgroundClip:'text',WebkitTextFillColor:'transparent'}}>{n}</span>
                  <span style={{fontFamily:'var(--f-mono)',fontSize:'.7rem',color:'var(--text-3)'}}>{l}</span>
                </div>
              ))}
            </div>
            <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>
              <span className="tag tag-cyan">📍 {VOLUNTEER.location}</span>
              <span className="tag tag-cyan">🗓 {VOLUNTEER.date}</span>
            </div>
          </div>
          <div style={{display:'flex',flexDirection:'column',gap:14}}>
            <h3 className="vl-r" style={{fontFamily:'var(--f-display)',fontSize:'1.4rem',fontWeight:700,color:'var(--text-1)',marginBottom:4}}>Valores que aporto</h3>
            {[
              ['🌱','Impacto Social','Comprometida con el bienestar comunitario y el desarrollo juvenil.'],
              ['🤝','Trabajo en Equipo','Experiencia en programas estructurados con objetivos comunes.'],
              ['🎯','Liderazgo Activo','Participación proactiva en iniciativas a nivel ministerial.'],
              ['💡','Aprendizaje Continuo','Cada experiencia refuerza mi crecimiento profesional y humano.'],
            ].map(([ic,tt,dd])=>(
              <div className="vl-r glass" key={tt as string} style={{display:'flex',gap:14,padding:'18px 20px',alignItems:'flex-start'}}>
                <span style={{fontSize:'1.4rem',flexShrink:0}}>{ic}</span>
                <div>
                  <div style={{fontFamily:'var(--f-display)',fontSize:'.95rem',fontWeight:700,color:'var(--text-1)',marginBottom:4}}>{tt as string}</div>
                  <div style={{fontSize:'.85rem',color:'var(--text-3)',lineHeight:1.6}}>{dd as string}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{`@media(max-width:900px){#community>div>div:last-child{grid-template-columns:1fr!important}}`}</style>
    </section>
  );
}
