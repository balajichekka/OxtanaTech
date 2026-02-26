import React from 'react';
import { motion } from 'framer-motion';

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  tag?: string;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ icon, title, description, tag }) => {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="bg-white p-10 rounded-[2.5rem] shadow-sm hover:shadow-2xl transition-all duration-500 border border-slate-100 hover:border-primary/20 group relative overflow-hidden"
    >
      {tag && (
        <div className="absolute top-6 right-6 bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
          {tag}
        </div>
      )}
      <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-primary/10 transition-colors duration-500">
        <div className="text-primary group-hover:scale-110 transition-transform duration-500">
          {icon}
        </div>
      </div>
      <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-primary transition-colors duration-500">{title}</h3>
      <p className="text-slate-600 leading-relaxed">{description}</p>
    </motion.div>
  );
};