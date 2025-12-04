import React, { useState } from 'react';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Work from './components/Work';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import { ThemeProvider } from './ThemeContext';

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);

  return (
    <ThemeProvider>
      <div className="bg-gray-50 text-gray-900 dark:bg-dark-bg dark:text-white font-sans selection:bg-neon-purple selection:text-white min-h-screen transition-colors duration-300">
        {loading ? (
          <Loader onLoadingComplete={() => setLoading(false)} />
        ) : (
          <div className="animate-fadeIn">
            <Navbar />
            <Hero />
            <About />
            <Skills />
            <Work />
            <Certifications />
            <Contact />
          </div>
        )}
        
        {/* Global Grain Overlay for Film Effect */}
        <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-[100]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
        }}></div>
      </div>
    </ThemeProvider>
  );
};

export default App;