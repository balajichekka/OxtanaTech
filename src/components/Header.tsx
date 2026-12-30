import React, { useState } from 'react';
import { MenuIcon, XIcon } from './icons/Icons';

interface HeaderProps {
  isHomePage?: boolean;
}

const Header: React.FC<HeaderProps> = ({ isHomePage = true }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { hash: '#services', label: 'Services' },
    { hash: '#products', label: 'Products' },
    { hash: '#why-us', label: 'Why Us' },
    { hash: '#about', label: 'About' },
    { hash: '#blog', label: 'Blog' },
    { hash: '#contact', label: 'Contact' },
  ];

  const getHref = (hash: string) => (isHomePage ? hash : `/${hash}`);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    setIsMenuOpen(false);
    if (!isHomePage) {
      return;
    }
    e.preventDefault();
    const targetElement = hash === '#' ? document.body : document.querySelector(hash);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="bg-white/85 backdrop-blur-md sticky top-0 z-50 transition-all duration-300 border-b border-slate-200/60">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <a
          href={isHomePage ? '#' : '/'}
          onClick={(e) => handleNavClick(e, '#')}
          aria-label="Oxtana Technologies Home"
          className="flex items-center space-x-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg"
        >
          <img
            src="/assets/oxtana-logo-blue.png"
            alt="Oxtana Technologies"
            width={150}
            height={54}
            className="h-10 w-auto group-hover:scale-105 transition-transform duration-300"
          />
        </a>

        <nav aria-label="Primary navigation" className="hidden lg:flex space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.hash}
              href={getHref(link.hash)}
              onClick={(e) => handleNavClick(e, link.hash)}
              className="text-slate-600 hover:text-primary transition-colors duration-300 font-semibold text-sm uppercase tracking-wider focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href={getHref('#contact')}
          onClick={(e) => handleNavClick(e, '#contact')}
          className="hidden lg:inline-block bg-primary text-white font-bold py-2.5 px-7 rounded-xl hover:bg-primary-dark transition-all duration-300 shadow-md shadow-primary/10 hover:shadow-primary/20 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30"
        >
          Get Started
        </a>

        <div className="lg:hidden">
          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav"
            className="p-2 text-slate-700 hover:text-primary rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            {isMenuOpen ? (
              <XIcon className="w-6 h-6" aria-hidden="true" />
            ) : (
              <MenuIcon className="w-6 h-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div id="mobile-nav" className="lg:hidden bg-slate-50 border-t border-slate-200">
          <nav aria-label="Mobile navigation" className="flex flex-col items-center space-y-4 py-5">
            {navLinks.map((link) => (
              <a
                key={link.hash}
                href={getHref(link.hash)}
                onClick={(e) => handleNavClick(e, link.hash)}
                className="text-slate-700 hover:text-primary transition-colors duration-300 font-semibold"
              >
                {link.label}
              </a>
            ))}
            <a
              href={getHref('#contact')}
              onClick={(e) => handleNavClick(e, '#contact')}
              className="bg-primary text-white font-bold py-2.5 px-7 rounded-xl hover:bg-primary-dark transition-all duration-300"
            >
              Get Started
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;