import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 py-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center space-x-4">
            <img src="/assets/oxtana-logo-blue.png" alt="Oxtana Tech" className="h-8 w-auto grayscale brightness-200 opacity-50" />
            <p className="text-slate-500 text-sm">
              &copy; {new Date().getFullYear()} Oxtana Tech. All rights reserved.
            </p>
          </div>
          <div className="flex space-x-8">
            <a href="#" className="text-slate-500 hover:text-white transition-colors duration-300">
              <i className="fab fa-twitter text-xl"></i>
            </a>
            <a href="https://www.linkedin.com/company/oxtana-technologies" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-white transition-colors duration-300">
              <i className="fab fa-linkedin-in text-xl"></i>
            </a>
            <a href="#" className="text-slate-500 hover:text-white transition-colors duration-300">
              <i className="fab fa-github text-xl"></i>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
