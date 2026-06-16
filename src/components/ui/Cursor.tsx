import { useEffect, useRef } from 'react';

export default function Cursor() {
  const dot  = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  

  useEffect(() => {
    if (window.matchMedia('(pointer:coarse)').matches) return;
    let mx=0,my=0,rx=0,ry=0;
    const onMove = (e: MouseEvent) => {
      mx=e.clientX; my=e.clientY;
      if(dot.current) { dot.current.style.left=mx+'px'; dot.current.style.top=my+'px'; }
      const t = e.target as HTMLElement;
      const isLink = !!t.closest('a,button,[data-cur]');
      ring.current?.classList.toggle('ring--lg', isLink);
    };
    let raf:number;
    const loop = () => {
      rx+=(mx-rx)*0.14; ry+=(my-ry)*0.14;
      if(ring.current){ ring.current.style.left=rx+'px'; ring.current.style.top=ry+'px'; }
      raf=requestAnimationFrame(loop);
    };
    window.addEventListener('mousemove',onMove);
    loop();
    return ()=>{ window.removeEventListener('mousemove',onMove); cancelAnimationFrame(raf); };
  },[]);

  return (
    <>
      <div ref={dot} style={{
        position:'fixed',width:6,height:6,borderRadius:'50%',
        background:'var(--cyan)',boxShadow:'0 0 10px var(--cyan)',
        pointerEvents:'none',zIndex:99999,transform:'translate(-50%,-50%)',
        transition:'opacity .2s',
      }}/>
      <div ref={ring} style={{
        position:'fixed',width:36,height:36,borderRadius:'50%',
        border:'1.5px solid rgba(139,92,246,0.6)',
        pointerEvents:'none',zIndex:99998,transform:'translate(-50%,-50%)',
        transition:'width .25s,height .25s,border-color .25s',
      }} className="cursor-ring"/>
      <style>{`.cursor-ring.ring--lg{width:56px!important;height:56px!important;border-color:var(--cyan)!important;}`}</style>
    </>
  );
}
