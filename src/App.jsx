import { useState } from 'react';
import SplashScreen from './components/SplashScreen';
import ClickSpark from './components/ClickSpark';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';

export default function App() {
  const [splashDone, setSplashDone] = useState(false);

  return (
    <>
      <SplashScreen onComplete={() => setSplashDone(true)} />

      <main className={`relative bg-dark-950 min-h-screen text-white overflow-x-hidden transition-opacity duration-1000 ${splashDone ? 'opacity-100' : 'opacity-0'}`}>
        <ClickSpark sparkColor="#06b6d4" sparkCount={6} sparkSize={8} sparkRadius={20} duration={500}>
          {/* 全局背景微光 */}
          <div className="fixed inset-0 pointer-events-none z-0">
            <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-cyan-500/[0.015] rounded-full blur-[200px]" />
            <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-blue-500/[0.015] rounded-full blur-[200px]" />
          </div>

          <Navbar />
          <Hero />

          {/* 区域之间的优雅分割线 */}
          <div className="relative z-10">
            <div className="section-container">
              <div className="h-px bg-gradient-to-r from-transparent via-white/[0.04] to-transparent" />
            </div>
          </div>

          <About />

          <div className="relative z-10">
            <div className="section-container">
              <div className="h-px bg-gradient-to-r from-transparent via-white/[0.04] to-transparent" />
            </div>
          </div>

          <Projects />

          <div className="relative z-10">
            <div className="section-container">
              <div className="h-px bg-gradient-to-r from-transparent via-white/[0.04] to-transparent" />
            </div>
          </div>

          <Skills />
          <Contact />
        </ClickSpark>
      </main>
    </>
  );
}
