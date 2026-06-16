import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { LOADING } from '../../data/content';

interface Props { onDone: () => void; }

export default function Loading({ onDone }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const bar  = useRef<HTMLDivElement>(null);
  const pct  = useRef<HTMLSpanElement>(null);
  const line = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const dur = 3.8;
    const tl  = gsap.timeline();
    const obj = { val: 0 };
    tl.to(bar.current,  { scaleX: 1, duration: dur, ease: 'power1.inOut' });
    tl.to(obj, { val: 100, duration: dur, ease: 'power1.inOut',
      onUpdate() {
        if (pct.current) pct.current.textContent = Math.floor(obj.val).toString();
      }
    }, 0);
    const step = dur / LOADING.length;
    LOADING.forEach((_, i) => tl.call(() => setIdx(i), undefined, i * step));
    tl.to(wrap.current, { opacity: 0, duration: 0.6, delay: 0.3, onComplete: onDone });
    return () => { tl.kill(); };
  }, []);

  useEffect(() => {
    if (line.current) gsap.fromTo(line.current, { opacity:0, y:8 }, { opacity:1, y:0, duration:.35 });
  }, [idx]);

  const isLast = idx === LOADING.length - 1;

  return (
    <div ref={wrap} style={{
      position:'fixed', inset:0, zIndex:10000,
      background:'var(--bg)',
      display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:40,
    }}>
      {/* grid */}
      <div style={{
        position:'absolute', inset:0, zIndex:0,
        backgroundImage:'linear-gradient(rgba(139,92,246,0.05) 1px,transparent 1px),linear-gradient(90deg,rgba(139,92,246,0.05) 1px,transparent 1px)',
        backgroundSize:'60px 60px',
        maskImage:'radial-gradient(ellipse at center,rgba(0,0,0,0.8) 0%,transparent 70%)',
      }}/>

      <div style={{ position:'relative', zIndex:1, display:'flex', flexDirection:'column', alignItems:'center', gap:32, width:'min(520px,88vw)' }}>
        {/* Logo */}
        <div style={{ textAlign:'center' }}>
          <div style={{ fontFamily:'var(--f-display)', fontWeight:800, fontSize:'clamp(2rem,6vw,3rem)', letterSpacing:'.15em', color:'var(--text-1)' }}>
            NICOLL<span style={{ background:'var(--gp)', WebkitBackgroundClip:'text', backgroundClip:'text', WebkitTextFillColor:'transparent' }}>SEC</span>
          </div>
          <div style={{ fontFamily:'var(--f-mono)', fontSize:'.72rem', letterSpacing:'.35em', color:'var(--text-3)', marginTop:4 }}>
            SECURITY INTELLIGENCE
          </div>
        </div>

        {/* Status line */}
        <div ref={line} style={{ fontFamily:'var(--f-mono)', fontSize:'.78rem', letterSpacing:'.2em', color: isLast ? 'var(--green)' : 'var(--cyan)', minHeight:'1.2em', textAlign:'center' }}>
          {isLast ? '✓ ' : '> '}{LOADING[idx]}
        </div>

        {/* Bar */}
        <div style={{ width:'100%', height:2, background:'rgba(255,255,255,0.06)', borderRadius:2, overflow:'hidden' }}>
          <div ref={bar} style={{ width:'100%', height:'100%', background:'var(--gp)', transformOrigin:'left', transform:'scaleX(0)', boxShadow:'0 0 12px rgba(139,92,246,.6)' }}/>
        </div>

        {/* Percent */}
        <div style={{ fontFamily:'var(--f-mono)', fontSize:'.75rem', letterSpacing:'.15em', color:'var(--text-3)' }}>
          <span ref={pct}>0</span>%
        </div>
      </div>
    </div>
  );
}
