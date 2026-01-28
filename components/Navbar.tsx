
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { NAV_LINKS, COLORS } from '../constants';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/' || !['/about', '/academics', '/admissions', '/contact'].includes(location.pathname);
  const isTransparent = isHome && !isScrolled;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed w-full z-50 transition-all duration-300">
      
      {/* Main Navigation Bar */}
      <nav className={`transition-all duration-300 ${isTransparent ? 'bg-transparent py-5' : isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg py-3' : 'bg-white py-5 shadow-sm'}`}>
        <div className="container mx-auto px-4 flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-12 h-12 md:w-14 md:h-14 bg-white rounded-full flex items-center justify-center border-2 border-brand-red overflow-hidden p-1 group-hover:scale-105 transition-transform">
               <img 
                 src="/images/pta_logo.png" 
                 alt="PTA Logo" 
                 className="w-full h-full object-contain"
                 onError={(e) => {
                   (e.target as HTMLImageElement).src = 'https://picsum.photos/seed/logo/200/200';
                 }}
               />
            </div>
            <div>
              <h1 className={`text-lg md:text-xl font-bold leading-tight uppercase tracking-tighter ${isTransparent ? 'text-white' : 'text-black'}`}>
                Pak Talent <span className="text-brand-red">Academy</span>
              </h1>
              <p className={`text-[10px] md:text-xs font-medium tracking-widest uppercase ${isTransparent ? 'text-gray-200' : 'text-gray-500'}`}>Center of Excellence</p>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center space-x-8">
            {NAV_LINKS.map((link) => (
              <Link 
                key={link.path} 
                to={link.path}
                className={`text-sm font-semibold uppercase tracking-wide hover:text-brand-red transition-colors relative group ${
                  location.pathname === link.path ? 'text-brand-red' : isTransparent ? 'text-white' : 'text-gray-800'
                }`}
              >
                {link.label}
                <span className={`absolute -bottom-1 left-0 h-0.5 bg-brand-red transition-all duration-300 ${
                  location.pathname === link.path ? 'w-full' : 'w-0 group-hover:w-full'
                }`}></span>
              </Link>
            ))}
            <Link 
              to="/admissions" 
              className="bg-brand-red text-white px-6 py-2.5 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-black transition-all transform hover:-translate-y-1 shadow-md hover:shadow-xl active:scale-95"
            >
              Register Now
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button 
            className={`lg:hidden p-2 focus:outline-none ${isTransparent ? 'text-white' : 'text-gray-800'}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <i className={`fa-solid ${isMobileMenuOpen ? 'fa-xmark' : 'fa-bars-staggered'} text-2xl`}></i>
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-t border-gray-100 overflow-hidden"
            >
              <div className="flex flex-col space-y-4 p-6">
                {NAV_LINKS.map((link) => (
                  <Link 
                    key={link.path} 
                    to={link.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`text-base font-bold uppercase tracking-widest ${
                      location.pathname === link.path ? 'text-brand-red' : 'text-gray-800'
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
                <Link 
                  to="/admissions" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="bg-brand-red text-white text-center py-3 rounded-lg font-bold uppercase tracking-widest shadow-lg"
                >
                  Register Now
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
};

export default Navbar;
