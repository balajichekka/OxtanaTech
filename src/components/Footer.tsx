import React from 'react';
import { LinkedInIcon } from './icons/Icons';

interface FooterProps {
  isHomePage?: boolean;
}

const Footer: React.FC<FooterProps> = ({ isHomePage = true }) => {
  const getHref = (hash: string) => (isHomePage ? hash : `/${hash}`);

  return (
    <footer className="bg-slate-900 border-t border-slate-800 py-14 text-slate-300">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-10 border-b border-slate-800">
          <div className="md:col-span-2">
            <a href="/" aria-label="Oxtana Technologies Home" className="inline-block mb-4">
              <img
                src="/assets/oxtana-logo-light.png"
                alt="Oxtana Technologies"
                width={150}
                height={54}
                className="h-9 w-auto opacity-95"
              />
            </a>
            <p className="text-slate-400 text-sm max-w-sm leading-relaxed mb-4">
              Dedicated India-based engineering teams for US businesses and practical, privacy-first tools for admins and developers.
            </p>
            <a
              href="mailto:contact@oxtanatech.com"
              className="text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors"
            >
              contact@oxtanatech.com
            </a>
          </div>

          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href={getHref('#services')} className="text-slate-300 hover:text-white transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href={getHref('#why-us')} className="text-slate-300 hover:text-white transition-colors">
                  Why Us
                </a>
              </li>
              <li>
                <a href={getHref('#about')} className="text-slate-300 hover:text-white transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href={getHref('#blog')} className="text-slate-300 hover:text-white transition-colors">
                  Insights
                </a>
              </li>
              <li>
                <a href={getHref('#contact')} className="text-slate-300 hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
              Products
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="/access-check/" className="text-slate-300 hover:text-white transition-colors">
                  Oxtana Access Check
                </a>
              </li>
              <li>
                <a
                  href="https://chromewebstore.google.com/detail/oxtana-access-check/nhddgdppidgmpmpamdjohhhbefaacnkm"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Chrome Web Store
                </a>
              </li>
              <li>
                <a href="/access-check/privacy/" className="text-slate-300 hover:text-white transition-colors">
                  Access Check Privacy Policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-slate-400 text-sm">
            &copy; {new Date().getFullYear()} Oxtana Technologies. All rights reserved.
          </p>
          <div className="flex items-center space-x-6">
            <a
              href="https://www.linkedin.com/company/oxtana-technologies"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Oxtana Technologies on LinkedIn"
              className="text-slate-400 hover:text-white transition-colors duration-300"
            >
              <LinkedInIcon className="w-5 h-5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
