import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { PROFILE } from '../../data/content';

export default function Footer() {
  return (
    <footer style={{ padding:'44px 5%', borderTop:'1px solid var(--border)', background:'var(--bg-2)' }}>
      <div style={{ maxWidth:1320, margin:'0 auto', display:'flex', flexDirection:'column', alignItems:'center', gap:14, textAlign:'center' }}>
        <div style={{ fontFamily:'var(--f-display)', fontWeight:800, fontSize:'1.15rem', letterSpacing:'.12em', color:'var(--text-1)' }}>
          NICOLL<span style={{ background:'var(--gp)', WebkitBackgroundClip:'text', backgroundClip:'text', WebkitTextFillColor:'transparent' }}>SEC</span>
        </div>
        <p style={{ fontFamily:'var(--f-mono)', fontSize:'.75rem', letterSpacing:'.1em', color:'var(--text-3)' }}>
          Building intelligent security systems that protect what matters.
        </p>
        <div style={{ display:'flex', gap:18 }}>
          {[
            { href:PROFILE.github,   icon:<FiGithub/> },
            { href:PROFILE.linkedin, icon:<FiLinkedin/> },
            { href:`mailto:${PROFILE.email}`, icon:<FiMail/> },
          ].map((s,i)=>(
            <a key={i} href={s.href} target={s.href.startsWith('http')?'_blank':undefined} rel="noreferrer" data-cur
               style={{ color:'var(--text-3)', fontSize:'1.15rem', transition:'color .25s' }}
               onMouseOver={e=>(e.currentTarget as HTMLElement).style.color='var(--cyan)'}
               onMouseOut={e=>(e.currentTarget as HTMLElement).style.color='var(--text-3)'}
            >{s.icon}</a>
          ))}
        </div>
        <p style={{ fontFamily:'var(--f-mono)', fontSize:'.68rem', color:'var(--text-3)', opacity:.45 }}>
          © {new Date().getFullYear()} {PROFILE.name} · AegisOne
        </p>
      </div>
    </footer>
  );
}
