import { useState, useEffect } from 'react';
import Lenis from 'lenis';
import './styles/index.css';

import Cursor      from './components/ui/Cursor';
import Loading     from './components/ui/Loading';
import Navbar      from './components/ui/Navbar';
import Hero        from './components/sections/Hero';
import About       from './components/sections/About';
import Journey     from './components/sections/Journey';
import Volunteer   from './components/sections/Volunteer';
import Credentials from './components/sections/Credentials';
import Skills      from './components/sections/Skills';
import Projects    from './components/sections/Projects';
import AegisOne    from './components/sections/AegisOne';
import Contact     from './components/sections/Contact';
import Footer      from './components/sections/Footer';

export default function App() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!ready) return;
    // Lenis smooth scroll
    const lenis = new Lenis({ duration: 1.4, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    const raf = (time: number) => { lenis.raf(time); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, [ready]);

  return (
    <>
      {!ready && <Loading onDone={() => setReady(true)} />}
      <Cursor />
      <div style={{ opacity: ready ? 1 : 0, transition: 'opacity .6s .1s' }}>
        <Navbar />
        <main>
          <Hero />
          <About />
          <Journey />
          <Volunteer />
          <Credentials />
          <Skills />
          <Projects />
          <AegisOne />
          <Contact />
          <Footer />
        </main>
      </div>
    </>
  );
}
