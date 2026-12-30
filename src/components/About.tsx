import React from 'react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-slate-50">
      <div className="container mx-auto px-6 text-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto bg-white p-12 md:p-20 rounded-[2.5rem] shadow-sm border border-slate-100"
        >
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-8 tracking-tight">About Oxtana Technologies</h2>
            <div className="w-20 h-1.5 bg-primary mx-auto mb-10 rounded-full"></div>
            <p className="text-xl text-slate-600 mb-8 leading-relaxed">
                Oxtana Technologies was founded on a simple principle: to bridge the gap between brilliant tech talent and innovative companies worldwide. We believe that geographical boundaries should not limit access to expertise. 
            </p>
            <p className="text-xl text-slate-600 leading-relaxed">
                Our mission is to empower businesses by building dedicated, high-performing Indian development teams that drive growth, innovation, and success. We are committed to transparency, quality, and fostering long-term partnerships.
            </p>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
