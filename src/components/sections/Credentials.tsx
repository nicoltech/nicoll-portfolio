import { useEffect, useRef } from 'react';
import { gsap } from 'gsap'; import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CERTIFICATIONS } from '../../data/content';
gsap.registerPlugin(ScrollTrigger);

export default function Credentials() {
  const ref = useRef<HTMLElement>(null);
  useEffect(()=>{
    const ctx=gsap.context(()=>{
      gsap.fromTo('.cr-r',{opacity:0,y:40},{opacity:1,y:0,duration:.8,stagger:.12,ease:'power3.out',scrollTrigger:{trigger:ref.current,start:'top 72%'}});
    },ref);
    return ()=>ctx.revert();
  },[]);
  const ejpt = CERTIFICATIONS.find(c=>c.id==='ejpt')!;
  const rest  = CERTIFICATIONS.filter(c=>c.id!=='ejpt');

  return (
    <section className="section" id="credentials" ref={ref}>
      <div className="grid-bg"/>
      <div className="orb orb-p" style={{width:600,height:600,top:'-20%',left:'-10%'}}/>
      <div style={{position:'relative',zIndex:2,maxWidth:1320,margin:'0 auto'}}>
        <div className="cr-r"><span className="eyebrow">Cybersecurity Credentials</span></div>
        <div className="cr-r"><h2 className="section-title">Certifications</h2></div>

        {/* eJPT featured */}
        <div className="cr-r glass" style={{
          display:'grid',gridTemplateColumns:'1.3fr 1fr',gap:40,padding:44,marginTop:40,
          borderColor:'rgba(139,92,246,.35)',boxShadow:'0 0 60px rgba(139,92,246,.12)',
        }}>
          <div>
            <div style={{display:'inline-block',fontFamily:'var(--f-mono)',fontSize:'.65rem',letterSpacing:'.22em',color:'var(--purple)',border:'1px solid rgba(139,92,246,.3)',borderRadius:999,padding:'3px 12px',background:'rgba(139,92,246,.08)',marginBottom:16}}>FEATURED CERTIFICATION</div>
            <div style={{fontFamily:'var(--f-display)',fontWeight:900,fontSize:'3.5rem',background:'var(--gp)',WebkitBackgroundClip:'text',backgroundClip:'text',WebkitTextFillColor:'transparent',lineHeight:1,marginBottom:8}}>eJPT</div>
            <h3 style={{fontFamily:'var(--f-display)',fontSize:'1.2rem',color:'var(--text-1)',marginBottom:6}}>{ejpt.name}</h3>
            <div style={{fontFamily:'var(--f-mono)',fontSize:'.82rem',color:'var(--cyan)',fontWeight:600,marginBottom:16}}>{ejpt.issuer}</div>
            <p style={{fontSize:'.9rem',color:'var(--text-2)',lineHeight:1.75,marginBottom:20}}>{ejpt.desc}</p>
            <div style={{display:'flex',gap:20,flexWrap:'wrap'}}>
              {[['Awarded',ejpt.date],['Cert ID',ejpt.certId]].map(([l,v])=>(
                <div key={l}>
                  <div style={{fontFamily:'var(--f-mono)',fontSize:'.62rem',letterSpacing:'.18em',color:'var(--text-3)',textTransform:'uppercase',marginBottom:3}}>{l}</div>
                  <div style={{fontFamily:'var(--f-mono)',fontSize:'.85rem',color:l==='Cert ID'?'var(--cyan)':'var(--text-1)',fontWeight:600}}>{v}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:24}}>
            <div style={{position:'relative',display:'flex',alignItems:'center',justifyContent:'center'}}>
              <div style={{
                width:150,height:150,
                clipPath:'polygon(50% 0%,100% 25%,100% 75%,50% 100%,0% 75%,0% 25%)',
                background:'linear-gradient(135deg,rgba(139,92,246,.25),rgba(34,211,238,.25))',
                border:'1px solid rgba(139,92,246,.4)',
                display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:4,
              }}>
                <span style={{fontFamily:'var(--f-display)',fontWeight:900,fontSize:'1.5rem',color:'var(--text-1)'}}>eJPT</span>
                <span style={{fontFamily:'var(--f-mono)',fontSize:'.55rem',color:'var(--cyan)',letterSpacing:'.05em',textAlign:'center',padding:'0 12px'}}>Junior Penetration Tester</span>
              </div>
              <div style={{position:'absolute',width:190,height:190,borderRadius:'50%',border:'1px solid rgba(139,92,246,.2)',animation:'spin 14s linear infinite'}}/>
            </div>
            <div style={{display:'flex',flexWrap:'wrap',gap:8,justifyContent:'center'}}>
              {ejpt.skills.map(s=><span className="tag" key={s}>{s}</span>)}
            </div>
          </div>
        </div>

        {/* rest */}
        <div className="cr-r" style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(260px,1fr))',gap:20,marginTop:24}}>
          {rest.map(c=>(
            <div key={c.id} className="glass" style={{padding:24,borderLeft:`2px solid ${c.color}`}}>
              <div style={{fontFamily:'var(--f-mono)',fontSize:'.68rem',letterSpacing:'.15em',color:c.color,textTransform:'uppercase',marginBottom:10}}>{c.issuer}</div>
              <div style={{fontFamily:'var(--f-display)',fontSize:'1rem',fontWeight:700,color:'var(--text-1)',marginBottom:8}}>{c.name}</div>
              <p style={{fontSize:'.85rem',color:'var(--text-3)',lineHeight:1.6,marginBottom:10}}>{c.desc}</p>
              <span style={{fontFamily:'var(--f-mono)',fontSize:'.72rem',color:'var(--text-3)'}}>{c.date}</span>
            </div>
          ))}
        </div>
      </div>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}} @media(max-width:900px){#credentials .ejpt-grid{grid-template-columns:1fr!important}}`}</style>
    </section>
  );
}
