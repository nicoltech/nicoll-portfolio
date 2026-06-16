import { useEffect, useRef } from 'react';
import { gsap } from 'gsap'; import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TIMELINE, EXPERIENCE, EDUCATION } from '../../data/content';
gsap.registerPlugin(ScrollTrigger);

export default function Journey() {
  const ref = useRef<HTMLElement>(null);
  useEffect(()=>{
    const ctx=gsap.context(()=>{
      gsap.fromTo('.jn-r',{opacity:0,y:40},{opacity:1,y:0,duration:.8,stagger:.1,ease:'power3.out',scrollTrigger:{trigger:ref.current,start:'top 72%'}});
      gsap.fromTo('.tl-item',{opacity:0,x:-30},{opacity:1,x:0,duration:.7,stagger:.1,ease:'power3.out',scrollTrigger:{trigger:'.tl-wrap',start:'top 75%'}});
      gsap.fromTo('.exp-item',{opacity:0,y:40},{opacity:1,y:0,duration:.8,stagger:.15,ease:'power3.out',scrollTrigger:{trigger:'.exp-wrap',start:'top 75%'}});
    },ref);
    return ()=>ctx.revert();
  },[]);

  const TYPE_COLOR: Record<string,string> = {edu:'#10B981',work:'#22D3EE',cert:'#8B5CF6',vol:'#F59E0B',proj:'#A78BFA'};
  const TYPE_LABEL: Record<string,string> = {edu:'Education',work:'Experience',cert:'Cert',vol:'Volunteer',proj:'Project'};

  return (
    <section className="section" id="journey" ref={ref}>
      <div className="orb orb-c" style={{width:450,height:450,bottom:'-5%',left:'-5%'}}/>
      <div style={{position:'relative',zIndex:2,maxWidth:1320,margin:'0 auto'}}>
        <div className="jn-r"><span className="eyebrow">My Journey</span></div>
        <div className="jn-r"><h2 className="section-title">Timeline</h2></div>

        {/* Timeline */}
        <div className="tl-wrap" style={{position:'relative',paddingLeft:52,marginTop:40,marginBottom:64}}>
          <div style={{position:'absolute',top:0,left:10,width:2,height:'100%',background:'linear-gradient(180deg,var(--purple),var(--cyan),transparent)'}}/>
          {TIMELINE.map((t,i)=>(
            <div className="tl-item" key={i} style={{position:'relative',marginBottom:36}}>
              <div style={{position:'absolute',left:-48,top:16,width:20,height:20,borderRadius:'50%',background:TYPE_COLOR[t.type],boxShadow:`0 0 14px ${TYPE_COLOR[t.type]}`,border:'2px solid var(--bg)'}}/>
              <div className="glass" style={{padding:'18px 22px'}}>
                <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:6}}>
                  <span style={{fontFamily:'var(--f-mono)',fontSize:'.65rem',letterSpacing:'.18em',color:TYPE_COLOR[t.type],border:`1px solid ${TYPE_COLOR[t.type]}40`,borderRadius:999,padding:'2px 10px',background:`${TYPE_COLOR[t.type]}10`}}>{TYPE_LABEL[t.type]}</span>
                  <span style={{fontFamily:'var(--f-mono)',fontSize:'.72rem',color:'var(--text-3)'}}>{t.year}</span>
                </div>
                <div style={{fontFamily:'var(--f-display)',fontSize:'.98rem',fontWeight:700,color:'var(--text-1)',marginBottom:4}}>{t.title}</div>
                <div style={{fontSize:'.85rem',color:'var(--text-3)',lineHeight:1.6}}>{t.desc}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Experience */}
        <div className="jn-r"><h3 style={{fontFamily:'var(--f-display)',fontSize:'1.8rem',fontWeight:700,color:'var(--text-1)',marginBottom:24}}>Experience</h3></div>
        <div className="exp-wrap" style={{display:'flex',flexDirection:'column',gap:20}}>
          {EXPERIENCE.map(e=>(
            <div className="exp-item glass" key={e.id} style={{padding:32,borderLeft:`2px solid ${e.color}`}}>
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',flexWrap:'wrap',gap:12,marginBottom:16}}>
                <div>
                  <div style={{fontFamily:'var(--f-display)',fontSize:'1.15rem',fontWeight:700,color:'var(--text-1)',marginBottom:4}}>{e.title}</div>
                  <div style={{fontFamily:'var(--f-mono)',fontSize:'.82rem',color:e.color,fontWeight:600}}>{e.company}</div>
                </div>
                <div style={{display:'flex',flexDirection:'column',alignItems:'flex-end',gap:6}}>
                  <span style={{fontFamily:'var(--f-mono)',fontSize:'.72rem',color:'var(--text-3)'}}>{e.period}</span>
                  <span className="tag">{e.id==='securesoft'?'Full-time':'Pre-professional'}</span>
                </div>
              </div>
              <ul style={{paddingLeft:'1.2rem',display:'flex',flexDirection:'column',gap:8,marginBottom:16}}>
                {e.bullets.map((b,i)=><li key={i} style={{fontSize:'.9rem',color:'var(--text-2)',lineHeight:1.65}}>{b}</li>)}
              </ul>
              <div style={{display:'flex',flexWrap:'wrap',gap:8}}>{e.tags.map(t=><span className="tag" key={t}>{t}</span>)}</div>
            </div>
          ))}
          {/* Education */}
          <div className="exp-item glass" style={{padding:32,borderLeft:'2px solid var(--green)'}}>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',flexWrap:'wrap',gap:12}}>
              <div>
                <div style={{fontFamily:'var(--f-display)',fontSize:'1.15rem',fontWeight:700,color:'var(--text-1)',marginBottom:4}}>{EDUCATION[0].degree}</div>
                <div style={{fontFamily:'var(--f-mono)',fontSize:'.82rem',color:'var(--green)',fontWeight:600}}>{EDUCATION[0].institution}</div>
                <div style={{fontSize:'.85rem',color:'var(--text-3)',marginTop:4}}>📍 {EDUCATION[0].location}</div>
              </div>
              <div style={{display:'flex',flexDirection:'column',alignItems:'flex-end',gap:6}}>
                <span style={{fontFamily:'var(--f-mono)',fontSize:'.72rem',color:'var(--text-3)'}}>{EDUCATION[0].period}</span>
                <span className="tag tag-cyan">Education</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
