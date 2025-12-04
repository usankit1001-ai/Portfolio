import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoaderProps {
  onLoadingComplete: () => void;
}

const Loader: React.FC<LoaderProps> = ({ onLoadingComplete }) => {
  const [step, setStep] = useState(1);

  useEffect(() => {
    // Step 1: Welcome (2s)
    // Step 2: Name (2s)
    // Step 3: Finish
    const timer2 = setTimeout(() => setStep(2), 2000);
    const timer3 = setTimeout(() => {
        setStep(3);
        setTimeout(onLoadingComplete, 800);
    }, 4000);

    return () => {
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [onLoadingComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-50 bg-black flex items-center justify-center overflow-hidden"
      exit={{ opacity: 0, y: -100 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      <AnimatePresence mode='wait'>
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, scale: 1.2 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, filter: 'blur(10px)' }}
            className="text-center"
          >
             <h2 className="text-4xl md:text-7xl font-bold text-white font-sans tracking-tighter leading-tight">
              WELCOME TO<br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple">MY WORLD</span>
            </h2>
            <motion.div 
                className="mt-6 h-0.5 bg-white/20 w-1/2 mx-auto overflow-hidden relative"
            >
                <motion.div 
                    className="absolute inset-0 bg-neon-green"
                    initial={{ x: '-100%' }}
                    animate={{ x: '100%' }}
                    transition={{ duration: 1.5, ease: "linear", repeat: Infinity }}
                />
            </motion.div>
            <p className="mt-4 text-gray-500 font-mono text-xs">Designing possibilities...</p>
          </motion.div>
        )}

        {step === 2 && (
            <motion.div
                key="step2"
                initial={{ opacity: 0, scale: 1.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 10 }}
                className="text-center relative z-10"
            >
                <h1 className="text-6xl md:text-9xl font-black text-white tracking-tighter">
                    ANKIT
                </h1>
                <motion.p 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="text-neon-blue font-mono mt-2 tracking-[0.5em] text-sm md:text-xl uppercase"
                >
                    Senior QA Engineer
                </motion.p>
            </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Loader;