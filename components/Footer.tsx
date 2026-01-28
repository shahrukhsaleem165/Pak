
import React from 'react';
import { Link } from 'react-router-dom';
import { NAV_LINKS, COLORS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Academy Info */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center border-2 border-brand-red p-1">
                 <img src="/images/pta_logo.png" alt="PTA" className="w-12 h-12 object-contain rounded-full" />
              </div>
              <span className="text-xl font-bold uppercase tracking-tighter">Pak Talent <span className="text-brand-red">Academy</span></span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Empowering students through quality education since 1993. We focus on academic excellence, character development, and skill empowerment for a brighter future.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-900 border border-gray-800 flex items-center justify-center hover:bg-brand-red transition-all"><i className="fa-brands fa-facebook-f"></i></a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-900 border border-gray-800 flex items-center justify-center hover:bg-brand-red transition-all"><i className="fa-brands fa-instagram"></i></a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-900 border border-gray-800 flex items-center justify-center hover:bg-brand-red transition-all"><i className="fa-brands fa-twitter"></i></a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-900 border border-gray-800 flex items-center justify-center hover:bg-brand-red transition-all"><i className="fa-brands fa-youtube"></i></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 relative">
              Quick Links
              <span className="absolute -bottom-2 left-0 w-12 h-1 bg-brand-red"></span>
            </h3>
            <ul className="space-y-4">
              {NAV_LINKS.map(link => (
                <li key={link.path}>
                  <Link to={link.path} className="text-gray-400 hover:text-brand-red hover:pl-2 transition-all text-sm flex items-center">
                    <i className="fa-solid fa-chevron-right text-[10px] mr-2"></i>
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/portal" className="text-gray-400 hover:text-brand-red hover:pl-2 transition-all text-sm flex items-center">
                  <i className="fa-solid fa-chevron-right text-[10px] mr-2"></i>
                  Student Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-6 relative">
              Contact Us
              <span className="absolute -bottom-2 left-0 w-12 h-1 bg-brand-red"></span>
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-sm text-gray-400">
                <i className="fa-solid fa-location-dot mt-1 text-brand-red"></i>
                <span>232G+CHV, Gulshan-E-Ghazi, 5-D Sector 5 D, North Karachi, Karachi, Pakistan.</span>
              </li>
              <li className="flex items-center space-x-3 text-sm text-gray-400">
                <i className="fa-solid fa-phone text-brand-red"></i>
                <span>+92 313 0711235</span>
              </li>
              <li className="flex items-center space-x-3 text-sm text-gray-400">
                <i className="fa-solid fa-envelope text-brand-red"></i>
                <span>admissions@paktalent.edu.pk</span>
              </li>
              <li className="flex items-center space-x-3 text-sm text-gray-400">
                <i className="fa-solid fa-clock text-brand-red"></i>
                <span>Mon - Sat: 08:00 AM - 04:00 PM</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-bold mb-6 relative">
              Newsletter
              <span className="absolute -bottom-2 left-0 w-12 h-1 bg-brand-red"></span>
            </h3>
            <p className="text-gray-400 text-sm mb-4">Subscribe to our newsletter for latest updates and news.</p>
            <form className="space-y-3">
              <input 
                type="email" 
                placeholder="Your Email" 
                className="w-full bg-gray-900 border border-gray-800 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-brand-red transition-all"
              />
              <button className="w-full bg-brand-red text-white py-3 rounded-lg text-sm font-bold uppercase tracking-widest hover:bg-red-700 transition-all">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-gray-900 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 font-medium">
          <p>© {new Date().getFullYear()} Pak Talent Academy. All Rights Reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
            <a href="#" className="hover:text-white">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
