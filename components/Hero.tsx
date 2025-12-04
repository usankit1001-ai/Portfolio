import React from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { HERO_ROLES } from '../constants';
import { Github, Linkedin, Mail } from 'lucide-react';

const Hero: React.FC = () => {
  // Motion values for parallax effect
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Smooth out the mouse movement
  const springConfig = { damping: 25, stiffness: 100 };
  const mouseX = useSpring(x, springConfig);
  const mouseY = useSpring(y, springConfig);

  // Transform mouse values to movement for different layers
  // Background moves opposite to mouse (slower)
  const bgX = useTransform(mouseX, [-0.5, 0.5], ["20px", "-20px"]);
  const bgY = useTransform(mouseY, [-0.5, 0.5], ["20px", "-20px"]);

  // Foreground image moves with mouse (slightly faster)
  const imgX = useTransform(mouseX, [-0.5, 0.5], ["-30px", "30px"]);
  const imgY = useTransform(mouseY, [-0.5, 0.5], ["-30px", "30px"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Calculate normalized position (-0.5 to 0.5)
    const normalizedX = (e.clientX - rect.left) / width - 0.5;
    const normalizedY = (e.clientY - rect.top) / height - 0.5;
    
    x.set(normalizedX);
    y.set(normalizedY);
  };

  return (
    <section 
      id="home" 
      onMouseMove={handleMouseMove}
      className="min-h-screen relative flex items-center justify-center px-4 md:px-20 overflow-hidden pt-36"
    >
      
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full z-0 pointer-events-none">
        <motion.div 
          style={{ x: bgX, y: bgY }}
          className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-400 dark:bg-neon-purple rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[120px] opacity-20 dark:opacity-10"
        ></motion.div>
        <motion.div 
          style={{ x: useTransform(mouseX, [-0.5, 0.5], ["-20px", "20px"]), y: useTransform(mouseY, [-0.5, 0.5], ["-20px", "20px"]) }}
          className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-400 dark:bg-neon-blue rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[120px] opacity-20 dark:opacity-10"
        ></motion.div>
      </div>

      <div className="container mx-auto z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* Text Content */}
        <div className="order-2 md:order-1 text-center md:text-left pointer-events-none md:pointer-events-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-xl md:text-2xl font-mono text-blue-600 dark:text-neon-blue mb-4">Hello, I'm</h3>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight text-gray-900 dark:text-white">
              Ankit <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-500 dark:from-neon-purple dark:to-neon-blue">Patel</span>
            </h1>
            
            <div className="text-2xl md:text-3xl font-light text-gray-600 dark:text-gray-300 mb-8 h-20">
              I am a <br/>
              <span className="font-semibold text-gray-900 dark:text-white">
                <TypeAnimation
                  sequence={[
                    ...HERO_ROLES.flatMap(role => [role, 2000]),
                  ]}
                  wrapper="span"
                  speed={50}
                  repeat={Infinity}
                  className="text-green-600 dark:text-neon-green"
                />
              </span>
            </div>

            <div className="flex gap-6 justify-center md:justify-start">
              <a href="https://linkedin.com/in/ankit-patel-230b5619a" target="_blank" rel="noreferrer" className="p-3 border border-gray-300 dark:border-gray-700 rounded-full hover:bg-blue-600 hover:text-white hover:border-blue-600 dark:hover:bg-neon-blue dark:hover:text-black dark:hover:border-neon-blue text-gray-700 dark:text-white transition-all duration-300">
                <Linkedin size={24} />
              </a>
              <a href="mailto:ankitpatel.ljmca@gmail.com" className="p-3 border border-gray-300 dark:border-gray-700 rounded-full hover:bg-purple-600 hover:text-white hover:border-purple-600 dark:hover:bg-neon-purple dark:hover:text-white dark:hover:border-neon-purple text-gray-700 dark:text-white transition-all duration-300">
                <Mail size={24} />
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer" className="p-3 border border-gray-300 dark:border-gray-700 rounded-full hover:bg-black dark:hover:bg-white hover:text-white dark:hover:text-black hover:border-black dark:hover:border-white text-gray-700 dark:text-white transition-all duration-300">
                <Github size={24} />
              </a>
            </div>

            <motion.a 
                href="#projects"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="mt-12 inline-block px-8 py-4 bg-gray-900 dark:bg-white text-white dark:text-black font-bold tracking-widest uppercase text-sm rounded-none hover:bg-purple-600 dark:hover:bg-neon-purple hover:text-white transition-colors duration-300 pointer-events-auto"
            >
                View My Work
            </motion.a>
          </motion.div>
        </div>

        {/* Image Content */}
        <div className="order-1 md:order-2 flex justify-center relative h-[500px] items-center perspective-1000">
            {/* Animated Glow Behind */}
            <motion.div 
                style={{ x: bgX, y: bgY }}
                animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute w-[300px] h-[300px] md:w-[450px] md:h-[450px] bg-gradient-to-tr from-purple-400/40 to-blue-400/40 dark:from-neon-purple/40 dark:to-neon-blue/40 rounded-full blur-[60px]"
            ></motion.div>

            {/* Rotating Rings with Parallax */}
             <motion.div 
                style={{ x: bgX, y: bgY, rotate: 360 }}
                animate={{ rotate: 360 }}
                transition={{ rotate: { duration: 30, repeat: Infinity, ease: "linear" } }}
                className="absolute w-[320px] h-[320px] md:w-[480px] md:h-[480px] border border-dashed border-gray-400/30 dark:border-gray-700/30 rounded-full"
            ></motion.div>
            <motion.div 
                style={{ x: useTransform(bgX, v => typeof v === 'string' ? `calc(${v} * 1.5)` : 0), y: useTransform(bgY, v => typeof v === 'string' ? `calc(${v} * 1.5)` : 0), rotate: -360 }}
                animate={{ rotate: -360 }}
                transition={{ rotate: { duration: 40, repeat: Infinity, ease: "linear" } }}
                className="absolute w-[350px] h-[350px] md:w-[520px] md:h-[520px] border border-gray-400/20 dark:border-gray-800/20 rounded-full"
            ></motion.div>
            
            {/* Foreground Image with Parallax & Float */}
            <motion.div 
                style={{ x: imgX, y: imgY }}
                initial={{ scale: 0.9, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                animate={{ y: [0, -15, 0] }} // Gentle floating independent of mouse
                transition={{ 
                    scale: { duration: 1 },
                    opacity: { duration: 1 },
                    y: { duration: 6, repeat: Infinity, ease: "easeInOut" }
                }}
                className="relative z-10 w-[280px] md:w-[400px]"
            >
                <img 
                    src="/ankit.png" 
                    alt="Ankit Patel" 
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://via.placeholder.com/400x500/111/fff?text=Ankit+PNG';
                    }}
                    className="w-full h-auto object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)] dark:drop-shadow-[0_0_40px_rgba(176,38,255,0.2)]"
                    style={{
                        maskImage: 'linear-gradient(to bottom, black 85%, transparent 100%)',
                        WebkitMaskImage: 'linear-gradient(to bottom, black 85%, transparent 100%)'
                    }}
                />
            </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;