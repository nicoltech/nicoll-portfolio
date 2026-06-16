import { useEffect, useRef } from 'react';
import { gsap } from 'gsap'; import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiGithub, FiLinkedin, FiMail, FiMapPin } from 'react-icons/fi';
import { PROFILE } from '../../data/content';
gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  useEffect(()=>{
    const ctx=gsap.context(()=>{
      gsap.fromTo('.ct-r',{opacity:0,y:40},{opacity:1,y:0,duration:.85,stagger:.13,ease:'power3.out',scrollTrigger:{trigger:ref.current,start:'top 74%'}});
    },ref);
    return ()=>ctx.revert();
  },[]);

  const links = [
    { icon:<FiMail size={22}/>, label:'Email', val:PROFILE.email, href:`mailto:${PROFILE.email}`, color:'var(--purple)' },
    { icon:<FiLinkedin size={22}/>, label:'LinkedIn', val:'nicoll-ramos-mendoza', href:PROFILE.linkedin, color:'var(--cyan)' },
    { icon:<FiGithub size={22}/>, label:'GitHub', val:'nicoltech', href:PROFILE.github, color:'var(--green)' },
    { icon:<FiMapPin size={22}/>, label:'Location', val:PROFILE.location, href:'#', color:'var(--amber)' },
  ];

  return (
    <section className="section" id="contact" ref={ref} style={{textAlign:'center',background:'radial-gradient(ellipse at center,rgba(139,92,246,.06),transparent 65%)'}}>
      <div className="orb orb-p" style={{width:500,height:500,top:'-15%',left:'50%',transform:'translateX(-50%)'}}/>
      <div style={{position:'relative',zIndex:2,maxWidth:800,margin:'0 auto',display:'flex',flexDirection:'column',alignItems:'center'}}>
        <div className="ct-r"><span className="eyebrow">Get In Touch</span></div>
        <div className="ct-r"><h2 className="section-title">Let's Connect</h2></div>
        <p className="ct-r" style={{fontSize:'1.05rem',color:'var(--text-2)',lineHeight:1.8,maxWidth:560,margin:'0 0 2.5rem'}}>
          Disponible para oportunidades en ciberseguridad, colaboraciones técnicas y conversaciones sobre seguridad e inteligencia artificial.
        </p>
        <div className="ct-r" style={{display:'grid',gridTemplateColumns:'repeat(2,1fr)',gap:16,width:'100%',marginBottom:32}}>
          {links.map(l=>(
            <a key={l.label} href={l.href} target={l.href.startsWith('http')?'_blank':undefined} rel="noreferrer" data-cur
              className="glass" style={{display:'flex',alignItems:'center',gap:16,padding:'20px 24px',textAlign:'left',transition:'transform .3s,border-color .3s'}}
              onMouseOver={e=>{e.currentTarget.style.transform='translateY(-4px)';e.currentTarget.style.borderColor=l.color;}}
              onMouseOut={e=>{e.currentTarget.style.transform='none';e.currentTarget.style.borderColor='var(--border)';}}
            >
              <div style={{color:l.color,flexShrink:0}}>{l.icon}</div>
              <div>
                <div style={{fontFamily:'var(--f-mono)',fontSize:'.62rem',letterSpacing:'.2em',color:'var(--text-3)',textTransform:'uppercase',marginBottom:2}}>{l.label}</div>
                <div style={{fontSize:'.88rem',color:'var(--text-1)',fontWeight:600}}>{l.val}</div>
              </div>
            </a>
          ))}
        </div>
        <div className="ct-r" style={{display:'flex',gap:12}}>
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="btn btn-grad" data-cur>Connect on LinkedIn</a>
          <a href={`mailto:${PROFILE.email}`} className="btn btn-outline" data-cur>Send Email</a>
        </div>
      </div>
      <style>{`@media(max-width:600px){#contact .ct-grid{grid-template-columns:1fr!important}}`}</style>
    </section>
  );
}
