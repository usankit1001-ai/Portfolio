import React from 'react';
import { motion } from 'framer-motion';
import { SKILLS } from '../constants';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" }
  }
};

const barVariants = {
    hidden: { width: 0 },
    visible: (level: number) => ({
        width: `${level}%`,
        transition: { duration: 1.2, ease: "easeOut", delay: 0.2 }
    })
};

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-20 px-4 md:px-20 bg-gray-50 dark:bg-black overflow-hidden relative transition-colors duration-300">
      {/* Decorative */}
      <div className="absolute right-0 top-1/4 w-96 h-96 bg-purple-200 dark:bg-neon-purple opacity-20 dark:opacity-10 blur-[100px] rounded-full"></div>

      <div className="container mx-auto">
        <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-4 text-gray-900 dark:text-white">TECHNICAL <span className="text-green-600 dark:text-neon-green">SKILLS</span></h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">My expertise blends testing methodologies with modern automation tools.</p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {SKILLS.map((skill, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="glass-card p-6 rounded-xl relative overflow-hidden group border border-gray-200 dark:border-white/5 bg-white dark:bg-white/5"
            >
              <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-blue-500 dark:from-neon-blue to-transparent"></div>
              
              <div className="flex justify-between items-end mb-4 relative z-10">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-neon-blue transition-colors">{skill.name}</h3>
                <span className="text-2xl font-mono text-gray-300 dark:text-gray-500 opacity-50 dark:opacity-20 group-hover:opacity-100 transition-opacity">
                    {index + 1 < 10 ? `0${index + 1}` : index + 1}
                </span>
              </div>
              
              <div className="w-full bg-gray-200 dark:bg-gray-800 h-1.5 rounded-full overflow-hidden">
                <motion.div 
                  custom={skill.level}
                  variants={barVariants}
                  className="h-full bg-gray-800 dark:bg-white group-hover:bg-purple-600 dark:group-hover:bg-neon-purple transition-colors"
                ></motion.div>
              </div>
              <p className="text-xs text-gray-500 mt-2 text-right">{skill.category}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;