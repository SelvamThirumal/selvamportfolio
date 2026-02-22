import React from 'react';
import Navbar from './components/Navbar';
import Scene from './components/Scene';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import MouseDot from "./components/MouseDot";

export default function App() {
  return (
    /* bg-[#020617] ah inga remove pannittu Scene kulla maintain pannuvom */
    <div className="text-white selection:bg-brand-blue/30 selection:text-brand-blue">
      
      {/* 3D Background - Idhu dhaan base layer */}
      <Scene />
      <MouseDot />

      {/* Navigation Bar - Glass effect oda mela irukkum */}
      <Navbar />

      {/* Main Content - 'bg-transparent' kudutha dhaan stars pinnadi theriyum */}
      <main className="relative z-10 bg-transparent">
        <Hero />
        
        <div className="space-y-20 pb-20">
          {/* Ovoru section-kum light-ah background shadow venum na 'backdrop-blur' add pannikalam */}
          <Skills />
          <Projects />
          <Contact />
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 py-12 text-center border-t border-white/5 bg-black/40 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-sm font-bold tracking-widest text-gray-400 uppercase">
            Designed & Built by <span className="text-white">Selvam T</span>
          </p>
          <p className="text-[10px] mt-2 text-gray-600 font-mono">
            MCA 2026 | Erode Arts and Science College
          </p>
        </div>
      </footer>
    </div>
  );
}