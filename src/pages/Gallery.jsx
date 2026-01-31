import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Card from '../components/ui/Card';

const Gallery = () => {
  const categories = ['All', 'Clinic', 'Spa', 'Happy Pets'];
  const [activeCategory, setActiveCategory] = useState('All');

  const galleryItems = [
    { id: 1, category: 'Clinic', image: 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', title: 'Modern Diagnostics' },
    { id: 2, category: 'Spa', image: 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', title: 'Artisanal Grooming' },
    { id: 3, category: 'Happy Pets', image: 'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', title: 'Joyful Moments' },
    { id: 4, category: 'Clinic', image: 'https://images.unsplash.com/photo-1628352081506-83c43123ed6d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', title: 'Expert Care' },
    { id: 5, category: 'Spa', image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', title: 'Luxury Baths' },
    { id: 6, category: 'Happy Pets', image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', title: 'Content Clients' },
    { id: 7, category: 'Clinic', image: 'https://images.unsplash.com/photo-1597764690523-15bea4c581c9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', title: 'Compassionate Staff' },
    { id: 8, category: 'Spa', image: 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', title: 'Pedicure Station' },
  ];

  const filteredItems = activeCategory === 'All' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeCategory);

  return (
    <div className="bg-secondary pb-32">
      {/* Header */}
      <section className="pt-40 pb-20 lg:pt-56 lg:pb-32 relative overflow-hidden text-center">
        <div className="absolute top-0 right-0 w-full h-full bg-primary/5 rounded-b-[10rem] -z-10"></div>
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold font-display text-brand-charcoal mb-8">Lens on <span className="text-primary italic">happiness.</span></h1>
            <p className="text-xl text-brand-muted max-w-2xl mx-auto leading-relaxed">
              A glimpse into the daily life at PetCare—where medical excellence meets stress-free pampering.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-20">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-8 py-3 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeCategory === cat 
                  ? 'bg-primary text-white shadow-premium' 
                  : 'bg-white text-brand-muted hover:bg-primary/5 border border-brand-border'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <Card noPadding hoverEffect className="group border-none">
                  <div className="aspect-[4/5] overflow-hidden">
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                    />
                  </div>
                  <div className="absolute inset-0 bg-brand-charcoal/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center p-8">
                    <div className="text-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      <span className="text-primary text-xs font-bold uppercase tracking-widest mb-2 block">{item.category}</span>
                      <h3 className="text-white text-2xl font-bold font-display">{item.title}</h3>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
};

export default Gallery;
