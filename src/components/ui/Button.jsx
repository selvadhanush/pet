import React from 'react';
import { motion } from 'framer-motion';

const Button = ({ children, variant = 'primary', size = 'md', className = '', icon: Icon, ...props }) => {
  const baseStyles = "relative inline-flex items-center justify-center font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary/20 disabled:opacity-50 disabled:cursor-not-allowed group overflow-hidden border";
  
  const variants = {
    primary: "bg-primary DEFAULT border-primary text-white shadow-premium hover:bg-primary-dark hover:shadow-premium-hover",
    secondary: "bg-white border-brand-border text-brand-charcoal hover:border-primary/30 hover:bg-secondary-dark",
    outline: "bg-transparent border-primary/40 text-primary hover:bg-primary/5 hover:border-primary",
    ghost: "bg-transparent border-transparent text-brand-muted hover:text-primary hover:bg-primary/5",
    accent: "bg-accent border-accent text-white shadow-premium hover:bg-accent-dark hover:shadow-premium-hover",
  };

  const sizes = {
    sm: "px-4 py-1.5 text-sm rounded-xl",
    md: "px-7 py-3 text-base rounded-2xl",
    lg: "px-10 py-4 text-lg rounded-3xl",
  };

  return (
    <motion.button 
      whileTap={{ scale: 0.98 }}
      whileHover={{ y: -1 }}
      className={`${baseStyles} ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}`}
      {...props}
    >
      <span className="relative z-10 flex items-center gap-2.5">
        {Icon && <Icon size={size === 'sm' ? 16 : 20} strokeWidth={2.2} className="opacity-90" />}
        {children}
      </span>
      
      {/* Subtle shine effect */}
      <div className="absolute inset-0 w-1/2 h-full bg-white/10 skew-x-[-25deg] -translate-x-full group-hover:translate-x-[250%] transition-transform duration-1000 ease-in-out"></div>
    </motion.button>
  );
};

export default Button;
