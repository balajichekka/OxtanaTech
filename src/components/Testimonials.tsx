import React from 'react';
import { motion } from 'framer-motion';

const testimonials = [
  {
    quote: "Oxtana Technologies has been a reliable partner, helping us scale our development capacity while maintaining the high standards required for our US financial platform.",
    author: "Engineering Lead",
    company: "US Financial Services Firm",
    location: "New York"
  },
  {
    quote: "The quality of talent and the seamless integration into our existing workflows have been exceptional. It truly feels like an extension of our local team.",
    author: "Product Director",
    company: "Fintech Solutions Provider",
    location: "Remote"
  }
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 tracking-tight">Client Feedback</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">Real results from our partnerships with US-based businesses.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {testimonials.map((t, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300"
            >
              <p className="text-slate-600 mb-6 italic leading-relaxed">"{t.quote}"</p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold text-sm">
                  {t.author[0]}
                </div>
                <div>
                  <p className="font-bold text-slate-900 text-sm">{t.author}</p>
                  <p className="text-xs text-slate-500">{t.company} • {t.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
