import { useEffect, useRef, useState } from 'react';
import { FiGithub, FiLinkedin, FiMail, FiMenu, FiX } from 'react-icons/fi';
import { PROFILE } from '../../data/content';

const LINKS = [
  { href:'#about',   label:'About' },
  { href:'#journey', label:'Journey' },
  { href:'#credentials', label:'Credentials' },
  { href:'#projects', label:'Projects' },
  { href:'#aegisone', label:'AegisOne' },
  { href:'#contact', label:'Contact' },
];

export default function Navbar() {
  const barRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const pct = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight) * 100;
      if (barRef.current) barRef.current.style.transform = `scaleX(${pct/100})`;
      navRef.current?.classList.toggle('nav--scrolled', window.scrollY > 50);
    };
    window.addEventListener('scroll', onScroll, { passive:true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <style>{`
        .nav { position:fixed; top:0; left:0; right:0; z-index:1000; transition:background .4s; }
        .nav--scrolled { background:rgba(6,6,8,0.85); backdrop-filter:blur(24px); -webkit-backdrop-filter:blur(24px); border-bottom:1px solid var(--border); }
        .nav-inner { display:flex; align-items:center; justify-content:space-between; padding:20px 5%; }
        .nav-logo { font-family:var(--f-display); font-weight:800; font-size:1.05rem; letter-spacing:.12em; color:var(--text-1); }
        .nav-logo span { background:var(--gp); -webkit-background-clip:text; background-clip:text; -webkit-text-fill-color:transparent; }
        .nav-links { display:flex; gap:32px; }
        .nav-links a { font-family:var(--f-mono); font-size:.72rem; letter-spacing:.18em; text-transform:uppercase; color:var(--text-3); transition:color .25s; }
        .nav-links a:hover { color:var(--text-1); }
        .nav-social { display:flex; gap:16px; align-items:center; }
        .nav-social a { color:var(--text-3); font-size:1.1rem; transition:color .25s; }
        .nav-social a:hover { color:var(--cyan); }
        .nav-progress { height:2px; }
        .nav-bar { width:100%; height:100%; background:var(--gp); transform:scaleX(0); transform-origin:left; }
        .nav-menu-btn { display:none; color:var(--text-2); font-size:1.3rem; }
        .mobile-menu { display:none; }
        @media(max-width:900px){ .nav-links{display:none;} .nav-menu-btn{display:block;} }
        @media(max-width:600px){ .nav-social{display:none;} }
        .mobile-menu.open { display:flex; flex-direction:column; gap:0; padding:0 6% 24px; background:rgba(6,6,8,.98); border-bottom:1px solid var(--border); }
        .mobile-menu a { font-family:var(--f-mono); font-size:.8rem; letter-spacing:.2em; text-transform:uppercase; color:var(--text-2); padding:16px 0; border-bottom:1px solid var(--border); }
      `}</style>
      <nav className="nav" ref={navRef}>
        <div className="nav-inner">
          <a href="#home" className="nav-logo" data-cur>NRM<span>SEC</span></a>
          <div className="nav-links">
            {LINKS.map(l => <a key={l.href} href={l.href} data-cur>{l.label}</a>)}
          </div>
          <div className="nav-social">
            <a href={PROFILE.github}   target="_blank" rel="noreferrer" data-cur><FiGithub/></a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" data-cur><FiLinkedin/></a>
            <a href={`mailto:${PROFILE.email}`} data-cur><FiMail/></a>
            <button className="nav-menu-btn" onClick={() => setOpen(o => !o)}>{open ? <FiX/> : <FiMenu/>}</button>
          </div>
        </div>
        <div className="nav-progress"><div className="nav-bar" ref={barRef}/></div>
        <div className={`mobile-menu ${open ? 'open' : ''}`}>
          {LINKS.map(l => <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>)}
        </div>
      </nav>
    </>
  );
}
