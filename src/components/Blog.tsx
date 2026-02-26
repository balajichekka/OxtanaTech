import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const articles = [
  {
    title: "Top Skills for Indian Dev Teams in 2026",
    excerpt: "As the global tech landscape evolves, Indian developers are leading the way in AI, Cloud Native architectures, and Fintech compliance.",
    content: "The tech landscape in 2026 is dominated by AI-driven development and cloud-native solutions. Indian developers have rapidly upskilled in Large Language Model (LLM) integration, specialized prompt engineering, and decentralized infrastructure. For US businesses, this means access to a talent pool that is not just cost-effective, but at the cutting edge of innovation. Key skills include Python for AI, Rust for performance-critical systems, and advanced Kubernetes orchestration.",
    date: "Feb 20, 2026",
    category: "Trends",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop"
  },
  {
    title: "Why Offshore QA Teams Excel in Fintech Compliance",
    excerpt: "Discover how specialized QA teams in India are helping US financial firms maintain rigorous security standards and accelerate release cycles.",
    content: "Fintech compliance requires a level of precision that traditional QA often misses. Our specialized Indian QA teams focus on SOC2, GDPR, and PCI-DSS standards from day one. By implementing automated regression suites and security-first testing protocols, we help US financial firms reduce their audit preparation time by 50% while maintaining a 99.9% production stability rate. The time-zone difference also allows for 'follow-the-sun' testing, where code written in the US is tested overnight in India.",
    date: "Feb 15, 2026",
    category: "Case Study",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop"
  },
  {
    title: "Scaling Your US Tech Team: The 2026 Guide",
    excerpt: "A comprehensive look at the benefits of staff augmentation and how to find the right partners for long-term success.",
    content: "Scaling a tech team in the US has never been more challenging or expensive. Staff augmentation has evolved from a 'temporary fix' to a strategic long-term partnership. In 2026, the most successful firms are those that treat their Indian partners as an extension of their own culture. This guide explores how to set up communication channels, manage performance across time zones, and ensure that your offshore team is fully aligned with your product vision and business goals.",
    date: "Feb 10, 2026",
    category: "Guide",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop"
  }
];

const Blog: React.FC = () => {
  const [selectedArticle, setSelectedArticle] = useState<typeof articles[0] | null>(null);

  return (
    <section id="blog" className="py-24 bg-slate-50/50">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">Resources & Insights</h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">Stay ahead of the curve with our latest articles on IT staffing, tech trends, and offshore collaboration.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {articles.map((article, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-[2.5rem] overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500 group"
            >
              <div className="h-56 overflow-hidden relative">
                <img 
                  src={article.image} 
                  alt={article.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-6 left-6 bg-primary text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                  {article.category}
                </div>
              </div>
              <div className="p-10">
                <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-4">{article.date}</p>
                <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-primary transition-colors duration-300 leading-tight">{article.title}</h3>
                <p className="text-slate-600 mb-8 leading-relaxed line-clamp-3">{article.excerpt}</p>
                <button 
                  onClick={() => setSelectedArticle(article)}
                  className="text-primary font-bold inline-flex items-center gap-2 group/link cursor-pointer"
                >
                  Read Article 
                  <i className="fas fa-arrow-right text-sm group-hover/link:translate-x-1 transition-transform"></i>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Article Modal */}
      <AnimatePresence>
        {selectedArticle && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedArticle(null)}
              className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-white w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-[2.5rem] shadow-2xl"
            >
              <button 
                onClick={() => setSelectedArticle(null)}
                className="absolute top-8 right-8 w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-500 hover:bg-primary hover:text-white transition-all z-10"
              >
                <i className="fas fa-times"></i>
              </button>
              
              <div className="h-64 md:h-80 w-full">
                <img 
                  src={selectedArticle.image} 
                  alt={selectedArticle.title} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              <div className="p-10 md:p-16">
                <div className="flex items-center gap-4 mb-6">
                  <span className="bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                    {selectedArticle.category}
                  </span>
                  <span className="text-slate-400 text-xs font-bold uppercase tracking-widest">
                    {selectedArticle.date}
                  </span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8 leading-tight">
                  {selectedArticle.title}
                </h2>
                <div className="prose prose-slate max-w-none">
                  <p className="text-xl text-slate-600 leading-relaxed mb-8 font-medium">
                    {selectedArticle.excerpt}
                  </p>
                  <p className="text-lg text-slate-600 leading-relaxed whitespace-pre-line">
                    {selectedArticle.content}
                  </p>
                </div>
                
                <div className="mt-12 pt-12 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-8">
                  <div>
                    <p className="text-slate-900 font-bold mb-1">Interested in this topic?</p>
                    <p className="text-slate-500 text-sm">Let's discuss how we can help your business.</p>
                  </div>
                  <a 
                    href="#contact" 
                    onClick={() => setSelectedArticle(null)}
                    className="bg-primary text-white font-bold py-4 px-10 rounded-xl hover:bg-primary-dark transition-all shadow-lg shadow-primary/20"
                  >
                    Contact Us
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Blog;
