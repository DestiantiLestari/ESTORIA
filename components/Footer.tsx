import React from 'react';
import { Link } from 'react-router-dom';
import { Globe, User, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-brand-beige py-12 border-t border-brand-pink/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-brand-pink rounded-lg flex items-center justify-center">
                <Globe className="text-white w-5 h-5" />
              </div>
              <span className="text-xl font-serif font-bold tracking-tight text-brand-dark">Eastoria</span>
            </Link>
            <p className="mt-4 text-brand-dark/60 leading-relaxed text-sm">
              Your gateway to East Asian culture, language, and opportunities. Empowering global citizens to learn and grow.
            </p>
          </div>
          
          <div>
            <h4 className="font-serif font-bold text-brand-dark mb-4 group inline-flex items-center">
              Languages
              <span className="ml-2 w-0 group-hover:w-4 transition-all h-px bg-brand-pink"></span>
            </h4>
            <ul className="space-y-2 text-sm text-brand-dark/60">
              <li><Link to="/learn/jp" className="hover:text-brand-pink transition-colors">Japanese</Link></li>
              <li><Link to="/learn/kr" className="hover:text-brand-pink transition-colors">Korean</Link></li>
              <li><Link to="/learn/zh" className="hover:text-brand-pink transition-colors">Mandarin Simplified</Link></li>
              <li><Link to="/learn/zt" className="hover:text-brand-pink transition-colors">Mandarin Traditional</Link></li>
              <li><Link to="/learn/ca" className="hover:text-brand-pink transition-colors">Cantonese</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-serif font-bold text-brand-dark mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-brand-dark/60">
              <li><Link to="/about" className="hover:text-brand-pink transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-brand-pink transition-colors">Contact</Link></li>
              <li><Link to="/premium" className="hover:text-brand-pink transition-colors">Premium Plans</Link></li>
              <li><Link to="/opportunities" className="hover:text-brand-pink transition-colors">Careers Abroad</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-serif font-bold text-brand-dark mb-4 underline decoration-brand-pink/30 underline-offset-4">Social</h4>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-brand-white flex items-center justify-center text-brand-dark/60 hover:bg-brand-pink hover:text-white transition-all shadow-sm">
                <Globe size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-brand-white flex items-center justify-center text-brand-dark/60 hover:bg-brand-pink hover:text-white transition-all shadow-sm">
                <User size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-brand-white flex items-center justify-center text-brand-dark/60 hover:bg-brand-pink hover:text-white transition-all shadow-sm">
                <Mail size={18} />
              </a>
            </div>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-brand-pink/10 flex flex-col md:flex-row justify-between items-center bg-brand-cream/30 px-6 py-4 rounded-3xl">
          <p className="text-xs text-brand-dark/70 tracking-widest uppercase">
            © 2024 Eastoria. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0 text-xs text-brand-dark/70 uppercase tracking-widest">
            <a href="#" className="hover:text-brand-dark transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-dark transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
