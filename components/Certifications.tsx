import React from 'react';
import { motion } from 'framer-motion';
import { CERTIFICATIONS } from '../constants';
import { Award, ExternalLink } from 'lucide-react';

const Certifications: React.FC = () => {
  return (
    <section id="certifications" className="py-20 px-4 md:px-20 bg-gray-50 dark:bg-[#080808] relative border-t border-gray-200 dark:border-gray-900 transition-colors duration-300">
      <div className="container mx-auto">
        <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-2 text-purple-600 dark:text-neon-purple mb-4">
             <Award size={32} />
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-4 text-gray-900 dark:text-white">MY <span className="text-blue-600 dark:text-neon-blue">CERTIFICATIONS</span></h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {CERTIFICATIONS.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ y: -5 }}
              transition={{ delay: index * 0.1 }}
              className="glass-card h-full p-8 rounded-2xl border border-gray-200 dark:border-white/5 hover:border-purple-500/50 dark:hover:border-neon-purple/50 flex flex-col items-center text-center group transition-all duration-300 bg-white dark:bg-white/5 shadow-md hover:shadow-xl dark:shadow-none"
            >
              <div className="w-24 h-24 mb-6 rounded-full bg-white dark:bg-white/5 p-4 flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform duration-300 border border-gray-100 dark:border-white/5">
                <img src={cert.image} alt={cert.issuer} className="w-full h-full object-contain" />
              </div>
              
              <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-3 leading-tight group-hover:text-blue-600 dark:group-hover:text-neon-blue transition-colors">{cert.title}</h3>
              
              <p className="text-purple-600 dark:text-neon-purple font-mono text-sm mb-2 font-medium">{cert.issuer}</p>
              
              <p className="text-gray-600 dark:text-gray-500 text-xs mb-6 font-medium">{cert.date}</p>
              
              <a 
                href={cert.link} 
                target="_blank" 
                rel="noreferrer"
                className="mt-auto inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-700 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors border-b border-transparent hover:border-green-600 dark:hover:border-neon-green pb-1"
              >
                Verify Credential <ExternalLink size={12} />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;