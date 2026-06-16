import { useEffect, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { gsap } from 'gsap';
import Scene from '../3d/Scene';
import { PROFILE } from '../../data/content';

export default function Hero() {
  const left = useRef<HTMLDivElement>(null);
  const right = useRef<HTMLDivElement>(null);
  const cvs = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.2 });

    // Animaciones principales
    tl.fromTo(left.current?.querySelectorAll('h1 div') ?? [], { opacity: 0, y: 50 }, { opacity: 1, y: 0, stagger: 0.2, duration: 0.9, ease: 'power4.out' })
      .fromTo(left.current?.querySelectorAll('.fade-in') ?? [], { opacity: 0, y: 30 }, { opacity: 1, y: 0, stagger: 0.1, duration: 0.7, ease: 'power3.out' }, '-=.4')
      .fromTo(cvs.current, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 1.2, ease: 'power3.out' }, '-=.8')
      .fromTo(right.current?.querySelectorAll('.fade-in') ?? [], { opacity: 0, x: 30 }, { opacity: 1, x: 0, stagger: 0.1, duration: 0.7, ease: 'power3.out' }, '-=.9');

    // Animación del scroll-dot
    gsap.to('.scroll-dot', {
      y: 15,
      duration: 1.5,
      ease: 'power1.inOut',
      repeat: -1,
      yoyo: true
    });

    // Parallax mouse
    const onMouse = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 18;
      const y = (e.clientY / window.innerHeight - 0.5) * 12;
      gsap.to(cvs.current, { rotateY: x, rotateX: -y, duration: 0.9, ease: 'power2.out' });
    };

    window.addEventListener('mousemove', onMouse);
    return () => { 
      window.removeEventListener('mousemove', onMouse); 
      tl.kill(); 
    };
  }, []);

  const nameBlock = (
    <>
      <p className="fade-in" style={{ color: '#A78BFA', fontSize: '1rem', marginBottom: '0.8rem', fontWeight: 400, lineHeight: 1.4 }}>
        What's up!<br /> My name is
      </p>
      <h1 style={{ fontFamily: 'var(--f-display)', fontWeight: 700, fontSize: 'clamp(2.5rem, 4vw, 4.5rem)', lineHeight: 0.9, letterSpacing: '-0.05em', margin: 0 }}>
        Nicoll Mendoza
      </h1>
    </>
  );

  return (
    <section id="home" style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
      
      {/* Background elements */}
      <div className="grid-bg" />
      <div className="orb orb-p" style={{ width: 700, height: 700, top: '-15%', left: '-5%', opacity: 0.7 }} />
      <div className="orb orb-c" style={{ width: 500, height: 500, bottom: '-10%', right: '-5%' }} />

      <div style={{ position: 'relative', zIndex: 2, width: '100%', maxWidth: 1320, margin: '0 auto', padding: '100px 3% 60px', display: 'grid', gridTemplateColumns: '0.8fr 1.4fr 0.8fr', gap: 24, alignItems: 'center' }}>

        {/* LEFT */}
        <div ref={left} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {nameBlock}
        </div>

        {/* CENTER */}
        <div ref={cvs} style={{ position: 'relative', height: 580, transformStyle: 'preserve-3d' }}>
          <Canvas camera={{ position: [0, 0, 5.5], fov: 46 }}>
            <Scene />
            <OrbitControls enablePan={false} enableZoom={false} minPolarAngle={Math.PI * 0.3} maxPolarAngle={Math.PI * 0.7} />
          </Canvas>
        </div>

        {/* RIGHT */}
        <div ref={right} style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div className="fade-in">
            <p style={{ color: '#A78BFA', fontSize: '1rem', marginBottom: '1rem', fontWeight: 500 }}>I'm</p>
            <h2 style={{ fontFamily: 'var(--f-display)', fontWeight: 600, fontSize: 'clamp(1.4rem, 2vw, 2.2rem)', lineHeight: 1.1, margin: 0 }}>
              Cybersecurity Engineer<br />
              <span style={{ color: '#A78BFA', fontWeight: 500 }}>and Security Researcher</span>
            </h2>
            <p style={{ color: 'var(--text-2)', fontSize: '0.95rem', lineHeight: 1.8, maxWidth: '340px', marginTop: '20px', fontWeight: 300 }}>
              Protecting critical systems<br /> and building the future of cyber defense.
            </p>
          </div>
          <div className="fade-in" style={{ fontFamily: 'var(--f-mono)', fontSize: '.75rem', color: 'var(--text-3)', letterSpacing: '.08em' }}>
            📍 {PROFILE.location}
          </div>
        </div>
      </div>

      {/* Scroll cue (Corregido: sin errores de sintaxis) */}
      <div className="scroll-indicator" style={{ position: 'absolute', bottom: '40px', left: '50%', transform: 'translateX(-50%)', width: '30px', height: '50px', border: '2px solid #A78BFA', borderRadius: '20px', display: 'flex', justifyContent: 'center', padding: '5px 0' }}>
        <div className="scroll-dot" style={{ width: '8px', height: '8px', backgroundColor: '#A78BFA', borderRadius: '50%' }} />
      </div>
    </section>
  );
}