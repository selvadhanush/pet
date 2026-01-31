import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-secondary-dark pt-24 pb-12 border-t border-brand-border">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20">
          {/* Brand */}
          <div className="md:col-span-5 space-y-8">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white">
                <Heart size={20} fill="currentColor" strokeWidth={0} />
              </div>
              <span className="text-2xl font-bold font-display text-brand-charcoal tracking-tight">
                Pet<span className="text-primary">Care</span>
              </span>
            </Link>
            <p className="text-brand-muted text-lg max-w-sm">
              Elevating the standard of pet care through compassion, medical excellence, and a calm, stress-free environment.
            </p>
            <div className="flex gap-5">
              {[Facebook, Instagram, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="w-11 h-11 bg-white border border-brand-border rounded-full flex items-center justify-center text-brand-muted hover:text-primary hover:border-primary transition-all shadow-sm hover:shadow-md hover:-translate-y-1">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2 md:col-start-7">
            <h3 className="font-display font-semibold text-brand-charcoal mb-6">Explore</h3>
            <ul className="space-y-4">
              {['Home', 'About', 'Services', 'Gallery', 'Contact'].map((item) => (
                <li key={item}>
                  <Link to={`/${item.toLowerCase() === 'home' ? '' : item.toLowerCase()}`} className="text-brand-muted hover:text-primary transition-colors duration-200">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <h3 className="font-display font-semibold text-brand-charcoal mb-6">Visit Our Clinic</h3>
            <ul className="space-y-4 text-brand-muted">
              <li>123 Pet Street, Happy Tails City, PC 56001</li>
              <li className="text-brand-charcoal font-medium">+91 91591 69166</li>
              <li>hello@petcareclinic.com</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-brand-border flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-brand-muted">
          <p>&copy; {new Date().getFullYear()} PetCare Clinic. Redesigned with intention.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
