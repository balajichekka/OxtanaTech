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
            <div className="flex flex-col lg:flex-row items-center gap-16 mb-24">
                <motion.div 
                  className="lg:w-1/2 text-left"
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                    <motion.img 
                        variants={itemVariants}
                        src="/assets/oxtana-logo-blue.png" 
                        alt="Oxtana Tech Logo" 
                        className="h-12 md:h-16 mb-8"
                    />
                    <motion.h1 
                        variants={itemVariants}
                        className="text-5xl md:text-7xl font-extrabold text-slate-900 leading-[1.1] mb-8 tracking-tight"
                    >
                        Your Strategic Partner for <span className="text-primary">Elite Tech Talent</span>
                    </motion.h1>
                    <motion.p 
                        variants={itemVariants}
                        className="text-xl md:text-2xl text-slate-600 mb-10 leading-relaxed"
                    >
                        Scale your engineering capacity with dedicated, India-based developers vetted for technical excellence and US business culture.
                    </motion.p>
                    <motion.div 
                        variants={itemVariants}
                        className="flex flex-col sm:flex-row justify-start items-center gap-4"
                    >
                         <a href="#contact" onClick={(e) => handleNavClick(e, '#contact')} className="w-full sm:w-auto bg-primary text-white font-bold py-4 px-10 rounded-xl hover:bg-primary-dark transition-all duration-300 shadow-lg shadow-primary/20 hover:shadow-primary/40 transform hover:-translate-y-1">
                            Build Your Team
                        </a>
                        <a href="#services" onClick={(e) => handleNavClick(e, '#services')} className="w-full sm:w-auto bg-slate-100 text-slate-800 font-bold py-4 px-10 rounded-xl hover:bg-slate-200 transition-all duration-300">
                            Our Services
                        </a>
                    </motion.div>
                </motion.div>

                <motion.div 
                  className="lg:w-1/2 relative"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                >
                    <div className="absolute -top-10 -right-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10"></div>
                    <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10"></div>
                    <img 
                      src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop" 
                      alt="Diverse tech team collaborating" 
                      className="rounded-[2.5rem] shadow-2xl object-cover w-full aspect-[4/3]"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Floating Stat Badge */}
                    <motion.div 
                      initial={{ y: 20, opacity: 0 }}
                      whileInView={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.5 }}
                      className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 hidden md:block"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                          <i className="fas fa-chart-line text-emerald-600"></i>
                        </div>
                        <div>
                          <p className="text-2xl font-bold text-slate-900">40%</p>
                          <p className="text-sm text-slate-500 font-medium">Avg. Cost Savings</p>
                        </div>
                      </div>
                    </motion.div>
                </motion.div>
            </div>

            {/* Stats Bar */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 border-y border-slate-100 mb-20"
            >
              <div className="text-center">
                <p className="text-4xl font-bold text-primary mb-1">40%</p>
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Avg. Cost Savings</p>
              </div>
              <div className="text-center">
                <p className="text-4xl font-bold text-primary mb-1">2 Wks</p>
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Rapid Deployment</p>
              </div>
              <div className="text-center">
                <p className="text-4xl font-bold text-primary mb-1">Top 5%</p>
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Vetted Talent</p>
              </div>
              <div className="text-center">
                <p className="text-4xl font-bold text-primary mb-1">24/7</p>
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Global Coverage</p>
              </div>
            </motion.div>

            {/* Logo Cloud */}
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <p className="text-sm font-semibold uppercase tracking-widest text-slate-400 mb-10">Trusted by forward-thinking companies</p>
              <div className="flex flex-wrap justify-center items-center gap-8 md:gap-20 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
                <div className="text-2xl font-bold text-slate-400">TECHFLOW</div>
                <div className="text-2xl font-bold text-slate-400">CLOUDSCALE</div>
                <div className="text-2xl font-bold text-slate-400">NEXUS</div>
                <div className="text-2xl font-bold text-slate-400">VANTAGE</div>
              </div>
            </motion.div>
        </div>
    </section>
  );
};

export default Hero;
