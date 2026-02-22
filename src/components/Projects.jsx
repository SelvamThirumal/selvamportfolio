import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    name: "Deva Project",
    desc: "Responsive web application with modern UI and interactive features.",
    link: "https://devaproject-rho.vercel.app/",
    tech: ["React", "Tailwind v4", "Vite"],
    category: "Web App",
  },
  {
    name: "Insurance Management System",
    desc: "Web platform for managing insurance services with secure data handling and user-friendly interface.",
    link: "https://insurance-ochre.vercel.app/",
    tech: ["MERN Stack", "Auth", "MongoDB"],
    category: "Management System",
  },
  {
    name: "LMart E-Commerce Platform",
    desc: "Online shopping application with product listings, cart functionality, and responsive design.",
    link: "https://vercel.com/selvamthirumals-projects/innomatrics-lmart1",
    tech: ["React", "Node.js", "Express"],
    category: "E-Commerce",
  },
  {
    name: "Multi-Trading Platform",
    desc: "Dashboard-style web interface for presenting financial and trading data.",
    link: "https://multi-trading.vercel.app/",
    tech: ["React", "Charts.js", "API"],
    category: "Finance",
  },
  {
    name: "New Project Web App",
    desc: "Modern single-page application demonstrating routing, dynamic content, and clean UI.",
    link: "https://newproject-one-rust.vercel.app/#home",
    tech: ["React", "SPA", "Framer Motion"],
    category: "Web App",
  },
];

const ProjectCard = ({ project, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      viewport={{ once: true }}
      whileHover={{ y: -10 }}
      className="relative group bg-gray-900/40 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-8 hover:border-brand-blue/50 transition-all duration-300"
    >
      {/* Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl" />

      <div className="relative z-10">
        {/* Category */}
        <span className="text-[10px] md:text-xs font-mono text-brand-blue uppercase tracking-widest bg-brand-blue/10 px-3 py-1 rounded-full">
          {project.category}
        </span>

        {/* Title */}
        <h3 className="text-xl md:text-2xl font-bold mt-4 mb-3 group-hover:text-brand-blue transition-colors leading-tight">
          {project.name}
        </h3>

        {/* Description */}
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          {project.desc}
        </p>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-2 mb-8">
          {project.tech.map((t) => (
            <span
              key={t}
              className="text-[9px] md:text-[10px] font-bold bg-white/5 border border-white/10 px-2 py-1 rounded uppercase"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex items-center justify-between">
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm font-bold text-white hover:text-brand-blue transition-colors"
          >
            <ExternalLink size={16} /> Live Demo
          </a>

          <a
            href="https://github.com/SelvamThirumal"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 hover:text-white transition-colors"
          >
            <Github size={18} />
          </a>
        </div>
      </div>
    </motion.div>
  );
};

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-20 md:py-24 px-4 md:px-6 relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="mb-12 md:mb-16 text-center md:text-left">
          <h2 className="text-3xl md:text-5xl font-black italic tracking-tighter uppercase">
            Selected <span className="text-brand-blue">Works_</span>
          </h2>

          <div className="w-16 md:w-20 h-1.5 bg-brand-blue mt-4 rounded-full mx-auto md:mx-0" />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}