import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    document.querySelector(targetId)?.scrollIntoView({ behavior: 'smooth' });
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section className="bg-white pt-12 pb-20 md:pt-20 md:pb-32 overflow-hidden">
        <div className="container mx-auto px-6">
            <motion.div 
              className="max-w-4xl mx-auto text-center"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
                <motion.img 
                    variants={itemVariants}
                    src="/assets/oxtana-logo-blue.png" 
                    alt="Oxtana Tech Logo" 
                    className="h-20 md:h-24 mx-auto mb-10"
                />
                <motion.h1 
                    variants={itemVariants}
                    className="text-5xl md:text-7xl font-extrabold text-slate-900 leading-[1.1] mb-8 tracking-tight text-balance"
                >
                    Your Global Partner for <span className="text-primary">Indian IT Talent</span>
                </motion.h1>
                <motion.p 
                    variants={itemVariants}
                    className="text-xl md:text-2xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed"
                >
                    We connect you with top-tier, dedicated developers and tech professionals from India to scale your team and accelerate your projects.
                </motion.p>
                <motion.div 
                    variants={itemVariants}
                    className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-20"
                >
                     <a href="#contact" onClick={(e) => handleNavClick(e, '#contact')} className="w-full sm:w-auto bg-primary text-white font-bold py-4 px-10 rounded-xl hover:bg-primary-dark transition-all duration-300 shadow-lg shadow-primary/20 hover:shadow-primary/40 transform hover:-translate-y-1">
                        Build Your Team
                    </a>
                    <a href="#services" onClick={(e) => handleNavClick(e, '#services')} className="w-full sm:w-auto bg-slate-100 text-slate-800 font-bold py-4 px-10 rounded-xl hover:bg-slate-200 transition-all duration-300">
                        Our Services
                    </a>
                </motion.div>

                {/* Logo Cloud / Trust Section */}
                <motion.div 
                  variants={itemVariants}
                  className="pt-10 border-t border-slate-100"
                >
                  <p className="text-sm font-semibold uppercase tracking-widest text-slate-400 mb-8">Trusted by forward-thinking companies</p>
                  <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                    <div className="text-2xl font-bold text-slate-400">TECHFLOW</div>
                    <div className="text-2xl font-bold text-slate-400">CLOUDSCALE</div>
                    <div className="text-2xl font-bold text-slate-400">NEXUS</div>
                    <div className="text-2xl font-bold text-slate-400">VANTAGE</div>
                  </div>
                </motion.div>
            </motion.div>
        </div>
    </section>
  );
};

export default Hero;
