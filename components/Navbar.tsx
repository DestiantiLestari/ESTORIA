import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, Globe, User, LogOut, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

interface NavbarProps {
  isAuthenticated: boolean;
  setIsAuthenticated: (val: boolean) => void;
}

const Navbar = ({ isAuthenticated, setIsAuthenticated }: NavbarProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    setIsAuthenticated(false);
    navigate('/');
  };

  const navLinks = [
    { name: 'Learn', path: '/' },
    { name: 'Opportunities', path: '/opportunities' },
    { name: 'Premium', path: '/premium' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const showBackButton = location.pathname !== '/';

  return (
    <nav className="sticky top-0 z-50 bg-brand-cream/80 backdrop-blur-md border-b border-brand-pink/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center space-x-4">
            {showBackButton && (
              <button 
                onClick={() => navigate(-1)}
                className="md:hidden p-2 text-brand-dark/50 hover:text-brand-pink transition-colors"
                title="Go Back"
              >
                {/* lucide-react uses ArrowLeft */}
                <span className="sr-only">Back</span>
                <ArrowLeft size={24} /> 
              </button>
            )}
            <Link to="/" className="flex items-center space-x-2">
              <motion.div 
                whileHover={{ rotate: 10 }}
                className="w-10 h-10 bg-brand-pink rounded-xl flex items-center justify-center shadow-sm"
              >
                <Globe className="text-white w-6 h-6" />
              </motion.div>
              <span className="text-2xl font-serif font-bold tracking-tight text-brand-dark">Eastoria</span>
            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path}
                className="text-brand-dark/70 hover:text-brand-dark font-medium transition-colors"
              >
                {link.name}
              </Link>
            ))}
            {isAuthenticated ? (
              <div className="flex items-center space-x-4">
                <Link to="/dashboard" className="p-2 text-brand-dark/70 hover:text-brand-dark transition-colors">
                  <User size={20} />
                </Link>
                <button 
                  onClick={handleLogout}
                  className="p-2 text-brand-dark/70 hover:text-brand-dark transition-colors"
                >
                  <LogOut size={20} />
                </button>
              </div>
            ) : (
              <Link 
                to="/login"
                className="bg-brand-pink text-white px-6 py-2.5 rounded-full font-medium shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5"
              >
                Sign In
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              id="mobile-menu-button"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-brand-dark hover:bg-brand-pink/10 rounded-lg transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-brand-cream border-b border-brand-pink/20"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="block px-4 py-3 text-lg font-medium text-brand-dark hover:bg-brand-pink/10 rounded-xl transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              {isAuthenticated ? (
                <>
                  <Link
                    to="/dashboard"
                    className="block px-4 py-3 text-lg font-medium text-brand-dark hover:bg-brand-pink/10 rounded-xl transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    Dashboard
                  </Link>
                  <button
                    onClick={() => { handleLogout(); setIsOpen(false); }}
                    className="w-full text-left px-4 py-3 text-lg font-medium text-brand-dark hover:bg-brand-pink/10 rounded-xl transition-colors"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <Link
                  to="/login"
                  className="block px-4 py-4 text-center text-lg font-bold text-white bg-brand-pink rounded-2xl shadow-md"
                  onClick={() => setIsOpen(false)}
                >
                  Get Started
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
