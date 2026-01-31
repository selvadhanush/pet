import React from 'react';
import { motion } from 'framer-motion';

const Card = ({ children, className = '', hoverEffect = true, noPadding = false, ...props }) => {
  const styles = "bg-white border border-brand-border shadow-premium overflow-hidden relative transition-colors duration-300";
  const radius = "rounded-3xl";

  return (
    <motion.div 
      whileHover={hoverEffect ? { y: -8, boxShadow: '0 25px 60px -15px rgba(45, 64, 36, 0.12)' } : {}}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className={`${styles} ${radius} ${noPadding ? '' : 'p-8 md:p-10'} ${className}`}
      {...props}
    >
      {/* Subtle organic accent */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
      
      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  );
};

export default Card;
