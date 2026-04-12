import Navbar from "./components/Navbar";
import Scene from "./components/Scene";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import MouseDot from "./components/MouseDot";
import About from "./components/About";

export default function App() {
  return (
    <div className="text-white selection:bg-blue-500/30">

      <Scene />
      <MouseDot />

      <Navbar />

      <main className="relative z-10">
        <Hero />

        <div className="space-y-20 pb-20">
          <Skills />
          <Projects />
          <Contact />
          
          
        </div>
      </main>

      <footer className="relative z-10 py-12 text-center border-t border-white/5 bg-black/40 backdrop-blur-md">
        <p className="text-sm font-bold tracking-widest text-gray-400 uppercase">
          Designed & Built by <span className="text-white">Selvam T</span>
        </p>
      </footer>
    </div>
  );
}