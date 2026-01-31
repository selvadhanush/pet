import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Heart } from 'lucide-react';
import Button from '../ui/Button';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path) => location.pathname === path;

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled ? 'bg-white/80 backdrop-blur-xl border-b border-brand-border py-3 shadow-premium' : 'bg-transparent py-5 md:py-8'
    }`}>
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white transition-transform duration-500 group-hover:rotate-[15deg]">
              <Heart size={20} fill="currentColor" strokeWidth={0} />
            </div>
            <span className="text-xl font-bold font-display text-brand-charcoal tracking-tight group-hover:text-primary transition-colors">
              Pet<span className="text-primary group-hover:text-primary-dark">Care</span>
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path}
                className={`text-sm font-medium tracking-wide transition-all duration-300 relative py-1 ${
                  isActive(link.path) ? 'text-primary' : 'text-brand-muted hover:text-brand-charcoal'
                }`}
              >
                {link.name}
                {isActive(link.path) && (
                  <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-primary rounded-full" />
                )}
              </Link>
            ))}
            <Link to="/appointment">
              <Button variant="primary" size="sm" className="hidden lg:flex">Book Now</Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className="md:hidden p-2 text-brand-charcoal hover:bg-primary/5 rounded-xl transition-colors"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-brand-border py-10 px-6 flex flex-col gap-6 animate-in slide-in-from-top-2 duration-500 shadow-premium">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`text-lg font-medium transition-colors ${
                  isActive(link.path) ? 'text-primary' : 'text-brand-muted hover:text-brand-charcoal'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link to="/appointment" onClick={() => setIsOpen(false)} className="mt-4">
              <Button className="w-full">Book Now</Button>
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
