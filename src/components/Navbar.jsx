import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, Github, Linkedin, ExternalLink } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 🔥 ONLY CHANGE HERE
  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' }, // ✅ ADDED
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'py-4 bg-black/80 backdrop-blur-2xl border-b border-white/10'
          : 'py-6 bg-transparent'
      }`}
      style={{ paddingTop: 'env(safe-area-inset-top)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex justify-between items-center">
        
        {/* Logo */}
        <motion.a 
          href="#home"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-xl sm:text-2xl font-black tracking-tighter text-white group"
        >
          SELVAM
          <span className="text-brand-blue group-hover:text-blue-400 transition-colors">
            .T
          </span>
        </motion.a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-10">
          <ul className="flex gap-8 text-[11px] font-black uppercase tracking-[0.25em] text-white/90">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="hover:text-brand-blue transition-colors drop-shadow-sm"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          {/* Social Icons */}
          <div className="flex items-center gap-5 border-l border-white/20 pl-6">
            <a
              href="https://github.com/SelvamThirumal"
              target="_blank"
              rel="noreferrer"
              className="text-white hover:text-brand-blue transition-all hover:scale-110"
            >
              <Github size={22} />
            </a>
            <a
              href="https://www.linkedin.com/in/selvam-t-1549412a8"
              target="_blank"
              rel="noreferrer"
              className="text-white hover:text-brand-blue transition-all hover:scale-110"
            >
              <Linkedin size={22} />
            </a>
            <a
              href="https://vercel.com/selvamthirumals-projects"
              target="_blank"
              rel="noreferrer"
              className="text-white hover:text-brand-blue transition-all hover:scale-110"
            >
              <ExternalLink size={22} />
            </a>
          </div>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-white p-2"
            aria-label="Menu"
          >
            {isOpen ? <X size={30} /> : <Menu size={30} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 w-full bg-[#020617] border-b border-white/10 md:hidden"
        >
          <div
            className="
              flex flex-col items-center text-center font-black uppercase tracking-widest text-white
              px-6 py-10 gap-8
              max-h-[80vh] overflow-y-auto
            "
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-lg hover:text-brand-blue transition-colors"
              >
                {link.name}
              </a>
            ))}

            {/* Social Icons */}
            <div className="flex justify-center gap-8 pt-6 border-t border-white/10 w-full">
              <a
                href="https://github.com/SelvamThirumal"
                target="_blank"
                rel="noreferrer"
              >
                <Github size={26} />
              </a>
              <a
                href="https://www.linkedin.com/in/selvam-t-1549412a8"
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin size={26} />
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </nav>
  );
}