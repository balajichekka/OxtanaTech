
import React from 'react';
import { motion } from 'framer-motion';
import { MailIcon } from './icons/Icons';

const Contact: React.FC = () => {

    return (
        <section id="contact" className="py-24 bg-white">
            <div className="container mx-auto px-6">
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="text-center mb-20"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">Let's Build Your Team</h2>
                    <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">Have a project in mind or need to scale your team? Fill out the form below or reach out to us directly.</p>
                </motion.div>

                <div className="flex flex-col lg:flex-row gap-16">
                    <motion.div 
                      initial={{ opacity: 0, x: -30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      className="lg:w-3/5 bg-slate-50 p-10 md:p-16 rounded-[2.5rem] border border-slate-100"
                    >
                        <form action="https://formsubmit.co/contact@oxtanatech.com" method="POST">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                              <div>
                                  <label htmlFor="name" className="block mb-3 text-sm font-semibold text-slate-700 uppercase tracking-wider">Full Name</label>
                                  <input type="text" id="name" name="name" className="bg-white border border-slate-200 text-slate-900 text-base rounded-xl focus:ring-primary focus:border-primary block w-full p-4 transition-all duration-300" placeholder="John Doe" required />
                              </div>
                              <div>
                                  <label htmlFor="email" className="block mb-3 text-sm font-semibold text-slate-700 uppercase tracking-wider">Email Address</label>
                                  <input type="email" id="email" name="email" className="bg-white border border-slate-200 text-slate-900 text-base rounded-xl focus:ring-primary focus:border-primary block w-full p-4 transition-all duration-300" placeholder="name@company.com" required />
                              </div>
                            </div>
                            <div className="mb-10">
                                <label htmlFor="message" className="block mb-3 text-sm font-semibold text-slate-700 uppercase tracking-wider">Your Message</label>
                                <textarea id="message" name="message" rows={6} className="bg-white border border-slate-200 text-slate-900 text-base rounded-xl focus:ring-primary focus:border-primary block w-full p-4 transition-all duration-300" placeholder="Tell us about your project or staffing needs..."></textarea>
                            </div>
                            <input type="hidden" name="_captcha" value="false" />
                            <input type="hidden" name="_next" value={typeof window !== 'undefined' ? window.location.href : ''} />
                            <button type="submit" className="text-white bg-primary hover:bg-primary-dark focus:ring-4 focus:outline-none focus:ring-blue-300 font-bold rounded-xl text-lg w-full sm:w-auto px-12 py-4 text-center transition-all duration-300 shadow-lg shadow-primary/20 hover:shadow-primary/40">Send Message</button>
                        </form>
                    </motion.div>
                    <motion.div 
                      initial={{ opacity: 0, x: 30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      className="lg:w-2/5 flex flex-col justify-center"
                    >
                        <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm">
                          <div className="flex items-start mb-8">
                             <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mr-6 flex-shrink-0">
                               <MailIcon className="w-6 h-6 text-primary" />
                             </div>
                              <div>
                                  <h3 className="text-2xl font-bold text-slate-900 mb-2">Email Us</h3>
                                  <p className="text-slate-600 mb-4">Our team is here to help.</p>
                                  <a href="mailto:contact@oxtanatech.com" className="text-xl font-bold text-primary hover:text-primary-dark transition-colors duration-300">contact@oxtanatech.com</a>
                              </div>
                          </div>
                          <div className="pt-8 border-t border-slate-100">
                            <p className="text-slate-500 text-sm leading-relaxed">
                              We typically respond to all inquiries within 24 hours.
                            </p>
                          </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

export default Contact;
