import React, { useState } from 'react';
import { SOCIAL_LINKS } from '../constants';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { motion } from 'framer-motion';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate submission
    alert("Thank you! I will get back to you soon.");
    setFormState({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="py-20 px-4 md:px-20 bg-white dark:bg-black border-t border-gray-200 dark:border-gray-900 transition-colors duration-300">
      <div className="container mx-auto max-w-6xl">
        <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
        >
            <h2 className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white mb-4">
                GET IN <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-blue-500 dark:from-neon-green dark:to-neon-blue">TOUCH</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
                Have a project in mind or found a bug in my portfolio? Let's connect and build something extraordinary.
            </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            {/* Contact Info */}
            <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="space-y-8"
            >
                 <div className="glass-card p-8 rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-transparent">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Contact Information</h3>
                    
                    <div className="space-y-6">
                        <a href={`mailto:${SOCIAL_LINKS.email}`} className="flex items-center gap-4 text-gray-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-neon-purple transition-colors group">
                            <div className="p-3 bg-gray-100 dark:bg-white/5 rounded-lg group-hover:bg-purple-100 dark:group-hover:bg-neon-purple/20 transition-colors">
                                <Mail className="text-purple-600 dark:text-neon-purple" />
                            </div>
                            <div>
                                <p className="text-xs text-gray-500 font-mono uppercase">Email Me</p>
                                <p className="text-lg font-medium">{SOCIAL_LINKS.email}</p>
                            </div>
                        </a>

                        <a href="tel:+919898101167" className="flex items-center gap-4 text-gray-600 dark:text-gray-300 hover:text-green-600 dark:hover:text-neon-green transition-colors group">
                            <div className="p-3 bg-gray-100 dark:bg-white/5 rounded-lg group-hover:bg-green-100 dark:group-hover:bg-neon-green/20 transition-colors">
                                <Phone className="text-green-600 dark:text-neon-green" />
                            </div>
                            <div>
                                <p className="text-xs text-gray-500 font-mono uppercase">Call Me</p>
                                <p className="text-lg font-medium">{SOCIAL_LINKS.phone}</p>
                            </div>
                        </a>

                        <div className="flex items-center gap-4 text-gray-600 dark:text-gray-300">
                            <div className="p-3 bg-gray-100 dark:bg-white/5 rounded-lg">
                                <MapPin className="text-blue-600 dark:text-neon-blue" />
                            </div>
                            <div>
                                <p className="text-xs text-gray-500 font-mono uppercase">Location</p>
                                <p className="text-lg font-medium">Ahmedabad, Gujarat, India</p>
                            </div>
                        </div>
                    </div>
                 </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div 
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="glass-card p-8 rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-transparent"
            >
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-gray-500 text-xs font-mono uppercase mb-2">Your Name</label>
                        <input 
                            type="text" 
                            required
                            value={formState.name}
                            onChange={(e) => setFormState({...formState, name: e.target.value})}
                            className="w-full bg-gray-100 dark:bg-black/50 border border-gray-300 dark:border-gray-800 rounded-lg p-4 text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 dark:focus:border-neon-blue focus:ring-1 focus:ring-blue-500 dark:focus:ring-neon-blue transition-all"
                            placeholder="John Doe"
                        />
                    </div>
                    <div>
                        <label className="block text-gray-500 text-xs font-mono uppercase mb-2">Your Email</label>
                        <input 
                            type="email" 
                            required
                            value={formState.email}
                            onChange={(e) => setFormState({...formState, email: e.target.value})}
                            className="w-full bg-gray-100 dark:bg-black/50 border border-gray-300 dark:border-gray-800 rounded-lg p-4 text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 dark:focus:border-neon-blue focus:ring-1 focus:ring-blue-500 dark:focus:ring-neon-blue transition-all"
                            placeholder="john@example.com"
                        />
                    </div>
                    <div>
                        <label className="block text-gray-500 text-xs font-mono uppercase mb-2">Message</label>
                        <textarea 
                            required
                            rows={4}
                            value={formState.message}
                            onChange={(e) => setFormState({...formState, message: e.target.value})}
                            className="w-full bg-gray-100 dark:bg-black/50 border border-gray-300 dark:border-gray-800 rounded-lg p-4 text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 dark:focus:border-neon-blue focus:ring-1 focus:ring-blue-500 dark:focus:ring-neon-blue transition-all"
                            placeholder="Tell me about your project..."
                        ></textarea>
                    </div>
                    
                    <button 
                        type="submit" 
                        className="w-full bg-gray-900 dark:bg-white text-white dark:text-black font-bold uppercase tracking-widest py-4 rounded-lg hover:bg-purple-600 dark:hover:bg-neon-purple hover:text-white transition-all duration-300 flex items-center justify-center gap-2"
                    >
                        Send Message <Send size={16} />
                    </button>
                </form>
            </motion.div>
        </div>
        
        <footer className="mt-20 pt-8 border-t border-gray-200 dark:border-gray-900 text-center">
            <p className="text-gray-600 text-sm">
                &copy; {new Date().getFullYear()} Ankit Patel. All rights reserved. <br/>
                <span className="text-xs opacity-50">Designed with passion & pixel perfection.</span>
            </p>
        </footer>
      </div>
    </section>
  );
};

export default Contact;