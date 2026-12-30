import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRightIcon, XIcon } from './icons/Icons';

const articles = [
  {
    slug: 'top-skills-indian-dev-teams-2026',
    title: 'Top Skills for Indian Dev Teams in 2026',
    excerpt:
      'As the global tech landscape evolves, Indian developers are leading the way in AI, Cloud Native architectures, and Fintech compliance.',
    content:
      'The tech landscape in 2026 is dominated by AI-driven development and cloud-native solutions. Indian developers have rapidly upskilled in Large Language Model (LLM) integration, specialized prompt engineering, and decentralized infrastructure. For US businesses, this means access to a talent pool that is not just cost-effective, but at the cutting edge of innovation. Key skills include Python for AI, Rust for performance-critical systems, and advanced Kubernetes orchestration.',
    date: 'Feb 20, 2026',
    category: 'Trends',
    image:
      'https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1200&auto=format&fit=crop',
  },
  {
    slug: 'offshore-qa-teams-fintech-compliance',
    title: 'Why Offshore QA Teams Excel in Fintech Compliance',
    excerpt:
      'Discover how specialized QA teams in India are helping US financial firms maintain rigorous security standards and accelerate release cycles.',
    content:
      "Fintech compliance requires a level of precision that traditional QA often misses. Our specialized Indian QA teams focus on SOC2, GDPR, and PCI-DSS standards from day one. By implementing automated regression suites and security-first testing protocols, we help US financial firms reduce their audit preparation time by 50% while maintaining a 99.9% production stability rate. The time-zone difference also allows for 'follow-the-sun' testing, where code written in the US is tested overnight in India.",
    date: 'Feb 15, 2026',
    category: 'Case Study',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop',
  },
  {
    slug: 'scaling-us-tech-team-2026-guide',
    title: 'Scaling Your US Tech Team: The 2026 Guide',
    excerpt:
      'A comprehensive look at the benefits of staff augmentation and how to find the right partners for long-term success.',
    content:
      "Scaling a tech team in the US has never been more challenging or expensive. Staff augmentation has evolved from a 'temporary fix' to a strategic long-term partnership. In 2026, the most successful firms are those that treat their Indian partners as an extension of their own culture. This guide explores how to set up communication channels, manage performance across time zones, and ensure that your offshore team is fully aligned with your product vision and business goals.",
    date: 'Feb 10, 2026',
    category: 'Guide',
    image:
      'https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=1200&auto=format&fit=crop',
  },
];

type Article = (typeof articles)[0];

const Blog: React.FC = () => {
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  const openArticle = (article: Article) => {
    setSelectedArticle(article);
    window.history.replaceState(null, '', `#blog/${article.slug}`);
  };

  const closeArticle = () => {
    setSelectedArticle(null);
    if (window.location.hash.startsWith('#blog/')) {
      window.history.replaceState(null, '', '#blog');
    }
  };

  useEffect(() => {
    const hash = window.location.hash;
    if (hash.startsWith('#blog/')) {
      const slug = hash.replace('#blog/', '');
      const match = articles.find((a) => a.slug === slug);
      if (match) {
        setSelectedArticle(match);
      }
    }
  }, []);

  useEffect(() => {
    if (!selectedArticle) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeArticle();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedArticle]);

  return (
    <section id="blog" className="py-24 bg-slate-50/50">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">
            Resources &amp; Insights
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Stay ahead of the curve with our latest articles on IT staffing, tech trends, and offshore collaboration.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {articles.map((article, index) => (
            <motion.article
              key={article.slug}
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
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-6 left-6 bg-primary text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                  {article.category}
                </div>
              </div>
              <div className="p-10">
                <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-4">
                  {article.date}
                </p>
                <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-primary transition-colors duration-300 leading-tight">
                  {article.title}
                </h3>
                <p className="text-slate-600 mb-8 leading-relaxed line-clamp-3">
                  {article.excerpt}
                </p>
                <button
                  type="button"
                  onClick={() => openArticle(article)}
                  className="text-primary font-bold inline-flex items-center gap-2 group/link cursor-pointer rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  Read Article
                  <ArrowRightIcon
                    className="w-4 h-4 group-hover/link:translate-x-1 transition-transform"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Article Modal */}
      <AnimatePresence>
        {selectedArticle && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="article-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeArticle}
              className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-white w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-[2.5rem] shadow-2xl"
            >
              <button
                type="button"
                onClick={closeArticle}
                aria-label="Close article"
                autoFocus
                className="absolute top-6 right-6 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center text-slate-700 hover:bg-primary hover:text-white transition-all z-10 shadow-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/40"
              >
                <XIcon className="w-5 h-5" aria-hidden="true" />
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
                  <span className="text-slate-500 text-xs font-bold uppercase tracking-widest">
                    {selectedArticle.date}
                  </span>
                </div>
                <h2
                  id="article-modal-title"
                  className="text-3xl md:text-4xl font-bold text-slate-900 mb-8 leading-tight"
                >
                  {selectedArticle.title}
                </h2>
                <div className="prose prose-slate max-w-none">
                  <p className="text-xl text-slate-700 leading-relaxed mb-8 font-medium">
                    {selectedArticle.excerpt}
                  </p>
                  <p className="text-lg text-slate-600 leading-relaxed whitespace-pre-line">
                    {selectedArticle.content}
                  </p>
                </div>

                <div className="mt-12 pt-12 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-8">
                  <div>
                    <p className="text-slate-900 font-bold mb-1">Interested in this topic?</p>
                    <p className="text-slate-600 text-sm">
                      Let's discuss how we can help your business.
                    </p>
                  </div>
                  <a
                    href="#contact"
                    onClick={closeArticle}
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
