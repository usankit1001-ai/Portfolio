import React from 'react';
import { motion } from 'framer-motion';
import { STATS, EXPERIENCE } from '../constants';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 px-4 md:px-20 relative bg-white dark:bg-[#0a0a0a] overflow-hidden transition-colors duration-300">
      {/* Background noise texture */}
      <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/dark-matter.png")' }}></div>

      <div className="container mx-auto relative z-10">
        <div className="flex flex-col md:flex-row gap-16">
          
          {/* Left: Huge Title */}
          <div className="md:w-1/3 flex md:justify-end">
            <motion.h2 
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="text-6xl md:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-b from-gray-300 via-gray-600 to-gray-900 dark:from-white dark:via-gray-500 dark:to-gray-900 leading-none md:writing-mode-vertical md:rotate-180 select-none"
            >
              ABOUT<br/>ME?
            </motion.h2>
          </div>

          {/* Right: Content */}
          <div className="md:w-2/3 pt-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="mb-12"
            >
                <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 font-light leading-relaxed">
                  Senior Quality Assurance Engineer with <span className="text-green-600 dark:text-neon-green font-bold">7+ years</span> of experience ensuring seamless digital experiences across Web, Mobile, and API platforms. 
                </p>
                <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 font-light mt-6 leading-relaxed">
                  Skilled in manual, functional, and exploratory testing with strong exposure to automation tools and AI-driven QA practices. My approach focuses on minimizing defect leakage, optimizing test coverage, and maintaining agility in every sprint.
                </p>
            </motion.div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-2 gap-6 mb-16">
              {STATS.map((stat, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.1 }}
                  className="glass-card p-6 rounded-2xl border border-gray-200 dark:border-white/5 hover:border-purple-500/50 dark:hover:border-neon-purple/50 hover:bg-gray-100 dark:hover:bg-white/5 transition-all group"
                >
                  <div className="flex items-center justify-between mb-4">
                    <stat.icon className="text-blue-600 dark:text-neon-blue group-hover:text-green-600 dark:group-hover:text-neon-green transition-colors" size={28} />
                    <span className="text-xs text-gray-500 font-mono uppercase tracking-wider">{stat.label}</span>
                  </div>
                  <h4 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white tracking-tight">{stat.value}</h4>
                </motion.div>
              ))}
            </div>

            {/* Experience Timeline */}
            <div id="experience" className="scroll-mt-32">
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 flex items-center gap-4">
                <span className="w-8 h-1 bg-purple-600 dark:bg-neon-purple"></span>
                Experience
              </h3>
              <div className="space-y-12 border-l-2 border-gray-300 dark:border-gray-800 ml-3 pl-8">
                {EXPERIENCE.map((exp, index) => (
                  <motion.div 
                      key={index}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="relative"
                  >
                    <span className="absolute -left-[39px] top-2 w-5 h-5 bg-white dark:bg-black border-4 border-gray-300 dark:border-gray-800 rounded-full group-hover:border-green-600 dark:group-hover:border-neon-green transition-colors"></span>
                    
                    <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                        <h4 className="text-2xl font-bold text-gray-900 dark:text-white">{exp.role}</h4>
                        <span className="text-blue-600 dark:text-neon-blue font-mono text-sm px-3 py-1 bg-blue-100 dark:bg-neon-blue/10 rounded-full border border-blue-200 dark:border-neon-blue/20">{exp.period}</span>
                    </div>
                    
                    <h5 className="text-lg text-purple-600 dark:text-neon-purple mb-3 font-semibold">{exp.company}</h5>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed max-w-2xl">{exp.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;