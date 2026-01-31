import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Heart, Award, CheckCircle } from 'lucide-react';
import Card from '../components/ui/Card';

const About = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
  };

  return (
    <div className="bg-secondary pb-32">
      {/* Hero Section */}
      <section className="pt-40 pb-24 lg:pt-56 lg:pb-40 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[50%] h-full bg-primary/5 rounded-bl-[10rem] -z-10"></div>
        
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="max-w-3xl"
          >
            <h1 className="text-5xl md:text-7xl font-bold font-display text-brand-charcoal mb-10 leading-[1.1]">
              Compassionate care, <br/> 
              <span className="text-primary italic">unwavering expertise.</span>
            </h1>
            <p className="text-xl md:text-2xl text-brand-muted leading-relaxed font-light">
              We set out to build a different kind of clinic—one where medical excellence meets the warmth of a second home.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-32 bg-white">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <motion.div {...fadeInUp} className="relative">
              <div className="aspect-square rounded-3xl overflow-hidden shadow-premium transform -rotate-3 overflow-hidden">
                 <img src="https://images.unsplash.com/photo-1599443015574-be5fe8a05783?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="Clinic team" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-8 -right-8 bg-accent p-8 rounded-3xl shadow-premium text-white max-w-[200px]">
                <p className="text-xl font-bold leading-tight">Founded with intention in 2020.</p>
              </div>
            </motion.div>
            
            <motion.div {...fadeInUp} className="space-y-8">
              <span className="text-primary font-bold tracking-widest uppercase text-sm">Our Story</span>
              <h2 className="text-4xl md:text-5xl font-bold text-brand-charcoal leading-tight">A decade of dedication to pet wellness.</h2>
              <div className="space-y-6 text-lg text-brand-muted leading-relaxed">
                <p>
                  PetCare began with a simple observation: pets and their owners were often overwhelmed by the sterile, clinical atmosphere of traditional veterinary practices.
                </p>
                <p>
                  Dr. Emily Stone founded this clinic to bridge that gap—combining world-class medical facilities with an environment designed to lower stress levels for every visitor, human or animal.
                </p>
                <p className="font-medium text-brand-charcoal py-4 border-l-4 border-primary pl-6">
                  "Our goal isn't just to treat symptoms, but to nurture a lifelong bond of health and happiness between you and your companion."
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Philosophy / Values */}
      <section className="py-32">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10 text-center">
          <div className="max-w-2xl mx-auto mb-20">
            <h2 className="text-4xl font-bold mb-6 text-brand-charcoal">The values that guide us.</h2>
            <p className="text-lg text-brand-muted">Our practice is built on three core pillars that ensure the highest standard of care.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { 
                icon: <Heart size={32} className="text-primary" />, 
                title: "Deep Compassion", 
                desc: "Every interaction is handled with gentleness and genuine love for animals." 
              },
              { 
                icon: <Shield size={32} className="text-primary" />, 
                title: "Radical Integrity", 
                desc: "Total transparency in diagnostics, treatments, and pricing with no hidden costs." 
              },
              { 
                icon: <Award size={32} className="text-primary" />, 
                title: "Clinical Excellence", 
                desc: "We stay at the forefront of veterinary medicine with continuous learning and technology." 
              }
            ].map((value, i) => (
              <motion.div key={i} {...fadeInUp}>
                 <Card className="h-full border-none shadow-premium hover:shadow-premium-hover transition-all">
                    <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-8 mx-auto">
                       {value.icon}
                    </div>
                    <h3 className="text-2xl font-bold mb-4 text-brand-charcoal">{value.title}</h3>
                    <p className="text-brand-muted leading-relaxed">{value.desc}</p>
                 </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Signal */}
      <section className="py-32 bg-brand-charcoal text-white rounded-[4rem] mx-6">
         <div className="max-w-[1200px] mx-auto px-6 md:px-10 text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-12">Expertise you can trust.</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
               {[
                 { label: "Satisfied Pets", val: "15k+" },
                 { label: "Surgeries Done", val: "2k+" },
                 { label: "Years Experience", val: "12+" },
                 { label: "Awards Won", val: "25+" }
               ].map((stat, i) => (
                 <div key={i}>
                    <p className="text-4xl md:text-6xl font-bold text-primary mb-2">{stat.val}</p>
                    <p className="text-white/60 font-medium uppercase tracking-widest text-xs">{stat.label}</p>
                 </div>
               ))}
            </div>
         </div>
      </section>
    </div>
  );
};

export default About;
