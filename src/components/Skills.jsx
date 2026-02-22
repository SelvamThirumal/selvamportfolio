import React from 'react';
import { motion } from 'framer-motion';

const skillCategories = [
  {
    title: "MERN Stack",
    skills: ["MongoDB", "Express.js", "React.js", "Node.js"],
    color: "from-green-500 to-emerald-700"
  },
  {
    title: "Languages",
    skills: ["JavaScript", "Python", "Java", "C", "C++"],
    color: "from-blue-500 to-indigo-700"
  },
  {
    title: "Web & Database",
    skills: ["HTML5", "CSS3", "Tailwind CSS", "MySQL", "PostgreSQL"],
    color: "from-orange-500 to-red-700"
  },
  {
    title: "Tools & Learning",
    skills: ["Git", "GitHub", "VS Code", "Vercel"],
    color: "from-purple-500 to-pink-700"
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 }
};

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-black italic tracking-tighter uppercase">
            Technical <span className="text-brand-blue">Arsenal_</span>
          </h2>
          <div className="w-20 h-1.5 bg-brand-blue mt-4 rounded-full" />
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {skillCategories.map((cat, idx) => (
            <motion.div 
              key={idx}
              variants={itemVariants}
              className="bg-white/5 border border-white/10 p-6 rounded-3xl backdrop-blur-sm hover:border-brand-blue/30 transition-all group"
            >
              <h3 className={`text-xl font-bold mb-6 bg-gradient-to-r ${cat.color} bg-clip-text text-transparent uppercase tracking-widest text-sm`}>
                {cat.title}
              </h3>
              
              <div className="flex flex-wrap gap-3">
                {cat.skills.map((skill) => (
                  <motion.span
                    key={skill}
                    whileHover={{ scale: 1.1, y: -5 }}
                    className="px-4 py-2 bg-black/40 border border-white/5 rounded-xl text-sm font-medium hover:bg-brand-blue/20 hover:border-brand-blue/50 transition-colors cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Floating Skill Icons Effect (Optional decorative element) */}
        <div className="mt-20 p-10 bg-brand-blue/5 rounded-[40px] border border-brand-blue/10 text-center">
          <p className="text-gray-400 italic">
            "Always learning and exploring new technologies to build better solutions."
          </p>
        </div>
      </div>
    </section>
  );
}