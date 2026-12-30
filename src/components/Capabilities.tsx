import React from 'react';
import { motion } from 'framer-motion';
import { BoltIcon, CurrencyDollarIcon } from './icons/Icons';

const techStacks = [
  {
    category: "Backend & Cloud",
    items: ["Java", ".NET Stack", "Azure Apps", "AWS Apps", "Node.js"]
  },
  {
    category: "QA & Automation",
    items: ["Playwright", "TypeScript", "Python", "Selenium", "Cypress", "Appium", "Performance Testing"]
  },
  {
    category: "Data & Analytics",
    items: ["ETL Platforms", "PowerBI", "Tableau", "SSRS", "Snowflake"]
  },
  {
    category: "Enterprise Solutions",
    items: ["Salesforce Devs", "Salesforce Admins", "Dynamics 365", "SAP"]
  }
];

const Capabilities: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-8 tracking-tight">Technical Expertise</h2>
            <p className="text-xl text-slate-600 mb-10 leading-relaxed">
              Our talent pool is deep and diverse. We specialize in the modern tech stacks that drive US enterprises, sourcing elite engineering talent from India's premier tech hubs.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary shrink-0">
                  <BoltIcon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Rapid Deployment</h4>
                  <p className="text-slate-600 text-sm">Onboard specialized talent in as little as 2 weeks.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary shrink-0">
                  <CurrencyDollarIcon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Flexible Pricing</h4>
                  <p className="text-slate-600 text-sm">Monthly retainers, Time &amp; Materials, or Fixed-Price models.</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {techStacks.map((stack, idx) => (
              <div key={idx} className="bg-slate-50 p-8 rounded-[2rem] border border-slate-100 hover:border-primary/30 transition-all duration-300">
                <h3 className="font-bold text-slate-900 mb-4 text-lg">{stack.category}</h3>
                <ul className="space-y-2">
                  {stack.items.map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-slate-600 text-sm">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Capabilities;
