import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircleIcon, CheckDoubleIcon } from './icons/Icons';

const benefits = [
    {
        title: "Vetted Expertise",
        description: "Access a pool of top 5% tech talent. Our rigorous screening process ensures you get professionals with proven skills for your project."
    },
    {
        title: "Cost-Effectiveness",
        description: "Optimize your budget without compromising quality. Our Indian delivery model provides significant cost savings on recruitment and infrastructure."
    },
    {
        title: "Quality Assurance",
        description: "We embed quality into every step of the development lifecycle, from code reviews to rigorous testing, to deliver robust software."
    },
    {
        title: "Transparent Communication",
        description: "Stay in the loop with clear, proactive communication. We ensure seamless collaboration through regular updates and fluent English-speaking teams."
    }
];

const WhyChooseUs: React.FC = () => {
    return (
        <section id="why-us" className="py-24 bg-white overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    <motion.div 
                      initial={{ opacity: 0, x: -50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8 }}
                      className="lg:w-1/2 relative"
                    >
                         <div className="absolute -top-10 -left-10 w-40 h-40 bg-primary/5 rounded-full blur-3xl -z-10"></div>
                         <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl -z-10"></div>
                         <img 
                            src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop" 
                            alt="Modern office collaboration"
                            loading="lazy"
                            decoding="async"
                            referrerPolicy="no-referrer"
                            className="rounded-3xl shadow-2xl object-cover w-full aspect-square lg:aspect-auto lg:h-[600px]"
                         />
                         
                         {/* Floating Success Badge */}
                         <motion.div 
                           initial={{ scale: 0, opacity: 0 }}
                           whileInView={{ scale: 1, opacity: 1 }}
                           transition={{ delay: 0.6 }}
                           className="absolute -top-6 -right-6 bg-white p-5 rounded-2xl shadow-xl border border-slate-100 hidden md:block"
                         >
                           <div className="flex items-center gap-4">
                             <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-700">
                               <CheckDoubleIcon className="w-5 h-5" aria-hidden="true" />
                             </div>
                             <div>
                               <p className="text-xl font-bold text-slate-900">98%</p>
                               <p className="text-[10px] text-slate-600 font-bold uppercase tracking-wider">Project Success</p>
                             </div>
                           </div>
                         </motion.div>
                    </motion.div>
                    <motion.div 
                      initial={{ opacity: 0, x: 50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8 }}
                      className="lg:w-1/2"
                    >
                        <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-8 tracking-tight">The Oxtana Technologies Advantage</h2>
                        <p className="text-xl text-slate-600 mb-10 leading-relaxed">
                            We go beyond traditional staffing. We build dedicated, long-term partnerships to fuel your growth and success.
                        </p>
                        <ul className="space-y-8">
                            {benefits.map((benefit, index) => (
                                <motion.li 
                                  key={index} 
                                  initial={{ opacity: 0, y: 10 }}
                                  whileInView={{ opacity: 1, y: 0 }}
                                  viewport={{ once: true }}
                                  transition={{ delay: index * 0.1 }}
                                  className="flex items-start group"
                                >
                                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center mr-5 mt-1 group-hover:bg-primary transition-colors duration-300">
                                      <CheckCircleIcon className="w-5 h-5 text-primary group-hover:text-white transition-colors duration-300" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-slate-900 mb-2">{benefit.title}</h3>
                                        <p className="text-slate-600 leading-relaxed">{benefit.description}</p>
                                    </div>
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

export default WhyChooseUs;
