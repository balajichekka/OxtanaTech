import React from 'react';
import { motion } from 'framer-motion';
import { products } from '../data/products';
import {
  ArrowRightIcon,
  CheckCircleIcon,
  ChromeIcon,
  ExternalLinkIcon,
  PuzzleIcon,
} from './icons/Icons';

const Products: React.FC = () => {
  return (
    <section id="products" className="py-24 bg-slate-50/50 border-t border-slate-100">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-sm font-bold uppercase tracking-widest text-primary mb-3">
            Software &amp; Tools
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">
            Built by Oxtana
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            In addition to dedicated engineering teams, we build focused tools for admins and developers.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {products.map((product) => (
            <motion.article
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between ${
                products.length === 1 ? 'lg:col-span-2' : ''
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-primary/10 text-primary rounded-2xl flex items-center justify-center shrink-0">
                      <PuzzleIcon className="w-7 h-7" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-slate-500">
                        {product.category}
                      </p>
                      <h3 className="text-2xl md:text-3xl font-bold text-slate-900">
                        {product.name}
                      </h3>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full border border-emerald-200/70">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true"></span>
                    {product.status}
                  </span>
                </div>

                <p className="text-lg text-slate-600 leading-relaxed mb-6">
                  {product.description}
                </p>

                <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
                  {product.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-sm font-medium text-slate-700 bg-slate-50 rounded-xl px-4 py-3 border border-slate-100"
                    >
                      <CheckCircleIcon
                        className="w-5 h-5 text-primary shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-6 border-t border-slate-100">
                <a
                  href={product.pagePath}
                  className="inline-flex items-center gap-2 bg-primary text-white font-bold py-3.5 px-7 rounded-xl hover:bg-primary-dark transition-colors shadow-md shadow-primary/15 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30"
                >
                  Explore {product.name}
                  <ArrowRightIcon className="w-4 h-4" aria-hidden="true" />
                </a>
                {product.storeUrl && (
                  <a
                    href={product.storeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-slate-100 text-slate-800 font-bold py-3.5 px-6 rounded-xl hover:bg-slate-200 transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-slate-300"
                  >
                    <ChromeIcon className="w-5 h-5 text-slate-700" aria-hidden="true" />
                    {product.storeLabel ?? 'Get Extension'}
                    <ExternalLinkIcon className="w-4 h-4 text-slate-500" aria-hidden="true" />
                  </a>
                )}
                {product.privacyPath && (
                  <a
                    href={product.privacyPath}
                    className="text-sm font-semibold text-slate-600 hover:text-primary transition-colors underline underline-offset-4 sm:ml-auto"
                  >
                    Privacy Policy
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>

        <p className="text-center text-sm text-slate-500 mt-10">
          More practical tools for Salesforce, cloud, and engineering teams are in development.
        </p>
      </div>
    </section>
  );
};

export default Products;
