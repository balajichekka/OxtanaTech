import React from 'react';
import { motion } from 'framer-motion';
import { ServiceCard } from './ServiceCard';
import { UsersIcon, UserPlusIcon, ClipboardCheckIcon } from './icons/Icons';

const servicesData = [
  {
    icon: <UsersIcon className="w-8 h-8" />,
    title: 'Dedicated Development Teams',
    description: 'We provide a complete, self-managed team with a project manager, developers, and QA engineers who work exclusively on your project.',
    tag: 'Most Popular'
  },
  {
    icon: <UserPlusIcon className="w-8 h-8" />,
    title: 'Staff Augmentation',
    description: 'Seamlessly integrate our pre-vetted, skilled developers into your existing team to fill talent gaps and enhance your in-house capabilities.',
    tag: 'Flexible'
  },
  {
    icon: <ClipboardCheckIcon className="w-8 h-8" />,
    title: 'Project-Based Solutions',
    description: 'Have a well-defined project? We take full responsibility for the end-to-end development, delivering on-time and on-budget results.',
    tag: 'Fixed Scope'
  }
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-slate-50/50">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">Flexible Engagement Models</h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">We offer adaptable solutions tailored to your specific business needs and project requirements.</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {servicesData.map((service, index) => (
            <ServiceCard key={index} icon={service.icon} title={service.title} description={service.description} tag={service.tag} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
