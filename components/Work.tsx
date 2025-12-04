import React from 'react';
import { motion } from 'framer-motion';
import { PROJECTS } from '../constants';
import { ArrowUpRight, Github, ExternalLink } from 'lucide-react';

const Work: React.FC = () => {
  return (
    <section id="projects" className="py-20 px-4 md:px-20 bg-gray-100 dark:bg-[#050505] relative transition-colors duration-300">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <motion.div
             initial={{ opacity: 0, x: -50 }}
             whileInView={{ opacity: 1, x: 0 }}
          >
            <p className="text-green-600 dark:text-neon-green font-mono mb-2">PORTFOLIO</p>
            <h2 className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white">
              MY <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-500 dark:from-neon-purple dark:to-neon-blue">GALLERY</span>
            </h2>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="md:text-right"
          >
            <p className="text-gray-600 dark:text-gray-400 max-w-sm">
                A collection of bug reports, automated frameworks, and AI-driven experiments.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group"
            >
              {/* Card */}
              <div className="relative overflow-hidden rounded-2xl bg-white dark:bg-[#0f0f0f] border border-gray-200 dark:border-gray-800 hover:border-purple-500/50 dark:hover:border-neon-purple/50 transition-all duration-500 shadow-xl dark:shadow-2xl">
                {/* Image Wrapper */}
                <div className="h-64 md:h-80 overflow-hidden relative">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 dark:from-[#0f0f0f] via-transparent to-transparent z-10 opacity-80 group-hover:opacity-40 transition-opacity"></div>
                    <img 
                        src={project.image} 
                        alt={project.title} 
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 filter group-hover:grayscale-0"
                    />
                    
                    {/* Tech Badges */}
                    <div className="absolute top-4 left-4 z-20 flex flex-wrap gap-2">
                        <span className="px-3 py-1 bg-black/60 backdrop-blur-md text-white text-[10px] font-mono border border-white/10 rounded-full">
                            {project.category}
                        </span>
                    </div>
                </div>

                {/* Content */}
                <div className="p-6 md:p-8 relative z-20 -mt-10">
                    <div className="flex justify-between items-start mb-4">
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-neon-blue transition-colors drop-shadow-md dark:drop-shadow-none">{project.title}</h3>
                        <div className="flex gap-2">
                             <a href="#" className="p-2 bg-gray-100 dark:bg-white/5 rounded-full hover:bg-purple-600 dark:hover:bg-neon-purple hover:text-white transition-colors text-gray-700 dark:text-white">
                                <ArrowUpRight size={18} />
                             </a>
                        </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-2 mt-4">
                        {project.tech.map(t => (
                            <span key={t} className="text-xs text-gray-500 dark:text-gray-400 px-2 py-1 border border-gray-200 dark:border-gray-800 rounded hover:border-gray-400 dark:hover:border-gray-600 transition-colors bg-gray-50 dark:bg-transparent">
                                #{t}
                            </span>
                        ))}
                    </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-20 text-center">
             <a href="https://www.linkedin.com/in/ankit-patel-230b5619a" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-8 py-4 bg-gray-900 dark:bg-white text-white dark:text-black font-bold uppercase tracking-widest hover:bg-purple-600 dark:hover:bg-neon-purple hover:text-white transition-colors rounded-none">
                View More on LinkedIn <ExternalLink size={16} />
             </a>
        </div>
      </div>
    </section>
  );
};

export default Work;