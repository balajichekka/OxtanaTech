import React, { useState } from 'react';
import { MenuIcon, XIcon } from './icons/Icons';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const targetElement = targetId === '#' ? document.body : document.querySelector(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setIsMenuOpen(false); // Always close menu on nav click
  };

  const navLinks = [
    { href: '#services', label: 'Services' },
    { href: '#why-us', label: 'Why Us' },
    { href: '#about', label: 'About' },
    { href: '#blog', label: 'Blog' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 transition-all duration-300 border-b border-slate-200/50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#" onClick={(e) => handleNavClick(e, '#')} className="flex items-center space-x-3 group">
            <img src="/assets/oxtana-logo-blue.png" alt="Oxtana Tech Logo" className="h-10 w-auto group-hover:scale-105 transition-transform duration-300"/>
        </a>
        
        <nav className="hidden md:flex space-x-10">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={(e) => handleNavClick(e, link.href)} className="text-slate-600 hover:text-primary transition-colors duration-300 font-semibold text-sm uppercase tracking-wider">
              {link.label}
            </a>
          ))}
        </nav>

        <a href="#contact" onClick={(e) => handleNavClick(e, '#contact')} className="hidden md:inline-block bg-primary text-white font-bold py-2.5 px-8 rounded-xl hover:bg-primary-dark transition-all duration-300 shadow-md shadow-primary/10 hover:shadow-primary/20">
          Get Started
        </a>

        <div className="md:hidden">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-slate-700 focus:outline-none">
            {isMenuOpen ? <XIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-slate-50">
          <nav className="flex flex-col items-center space-y-4 py-4 border-t border-slate-200">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={(e) => handleNavClick(e, link.href)} className="text-slate-600 hover:text-primary transition-colors duration-300 font-medium">
                {link.label}
              </a>
            ))}
            <a href="#contact" onClick={(e) => handleNavClick(e, '#contact')} className="bg-primary text-white font-bold py-2 px-6 rounded-lg hover:bg-primary-dark transition-all duration-300">
              Get a Quote
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;