import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle, ShieldCheck, Heart, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

const Home = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
  };

  const stagger = {
    whileInView: { transition: { staggerChildren: 0.1 } }
  };

  return (
    <div className="bg-secondary relative">
      {/* Hero Section */}
      <section className="relative pt-32 pb-24 lg:pt-48 lg:pb-40 overflow-hidden">
        {/* Organic background shapes */}
        <div className="absolute top-0 right-0 w-[60%] h-full bg-primary/5 rounded-bl-[10rem] -z-10 translate-x-20 -translate-y-20 rotate-6"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-sky/10 rounded-full blur-[100px] -z-10 -translate-x-1/2 translate-y-1/2"></div>

        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-xl"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary font-semibold text-sm mb-8">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
                Defining the future of pet care
              </div>
              <h1 className="text-5xl md:text-7xl font-bold font-display leading-[1.1] text-brand-charcoal mb-8">
                Gentle care for your <span className="text-primary italic">loved ones.</span>
              </h1>
              <p className="text-xl text-brand-muted leading-relaxed mb-12">
                We combine clinical excellence with a calm, stress-free environment to ensure your pets feel safe, healthy, and genuinely loved.
              </p>
              <div className="flex flex-col sm:flex-row gap-5">
                <Link to="/appointment">
                  <Button variant="primary" size="lg" className="w-full sm:w-auto">Book a Visit</Button>
                </Link>
                <Link to="/services">
                  <Button variant="secondary" size="lg" className="w-full sm:w-auto">Our Services</Button>
                </Link>
              </div>
              
              <div className="mt-16 pt-8 border-t border-brand-border flex items-center gap-8">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-white overflow-hidden bg-secondary-dark">
                       <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="avatar" />
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex text-accent gap-0.5 mb-1">
                    {[1, 2, 3, 4, 5].map(i => <Star key={i} size={14} fill="currentColor" strokeWidth={0} />)}
                  </div>
                  <p className="text-sm font-medium text-brand-charcoal">Trusted by 2,000+ happy pets</p>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-[4rem] overflow-hidden shadow-premium transform rotate-2">
                <img 
                  src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                  alt="Healthy dog" 
                  className="w-full h-full object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-1000"
                />
              </div>
              {/* Trust badges */}
              <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-3xl shadow-premium border border-brand-border max-w-[200px] animate-bounce-slow">
                <ShieldCheck className="text-primary mb-3" size={32} />
                <p className="text-sm font-bold text-brand-charcoal leading-tight">Certified Excellence in Pet Health</p>
              </div>
              <div className="absolute top-1/4 -right-12 bg-accent p-6 rounded-3xl shadow-premium text-white animate-float">
                <Heart size={32} fill="currentColor" strokeWidth={0} />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-32 bg-white">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-brand-charcoal">Redefining the clinic experience.</h2>
            <p className="text-lg text-brand-muted">We believe pet care should be calm, intentional, and completely focused on the well-being of your companion.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { 
                title: "Medical Excellence", 
                desc: "Equipped with state-of-the-art diagnostic and surgical technology.",
                icon: "🔬"
              },
              { 
                title: "Stress-Free Spa", 
                desc: "Luxury grooming treatments designed to soothe and rejuvenate.",
                icon: "🌿"
              },
              { 
                title: "Holistic Health", 
                desc: "A focus on long-term wellness beyond just treating symptoms.",
                icon: "☀️"
              }
            ].map((item, idx) => (
              <motion.div key={idx} {...fadeInUp}>
                <Card className="h-full border-none bg-secondary/50 hover:bg-white transition-colors">
                  <div className="text-4xl mb-8">{item.icon}</div>
                  <h3 className="text-2xl font-bold mb-4 text-brand-charcoal">{item.title}</h3>
                  <p className="text-brand-muted leading-relaxed">{item.desc}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section className="py-32 bg-secondary/30 overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <motion.div {...fadeInUp} className="relative">
               <div className="aspect-square rounded-full overflow-hidden border-[16px] border-white shadow-premium">
                 <img src="https://images.unsplash.com/photo-1623387641168-d9803ddd3f35?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="Vet with cat" className="w-full h-full object-cover" />
               </div>
               <div className="absolute top-0 right-0 bg-primary w-24 h-24 rounded-full flex items-center justify-center text-white text-3xl font-bold rotate-12 shadow-premium">10+</div>
            </motion.div>
            
            <motion.div {...fadeInUp} className="space-y-10">
              <h2 className="text-4xl md:text-5xl font-bold text-brand-charcoal">A different kind of care.</h2>
              <p className="text-xl text-brand-muted leading-relaxed">
                Our clinic was founded on the principle that trust is the most important medicine. We treat every visitor like a member of our own family.
              </p>
              
              <ul className="space-y-6">
                {[
                  "Experienced & specialized veterinary team",
                  "Calm, stress-reduction clinic environment",
                  "Transparent communication at every step",
                  "High-end grooming & wellness products"
                ].map((text, i) => (
                  <li key={i} className="flex items-center gap-4 group">
                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                      <CheckCircle size={14} strokeWidth={3} />
                    </div>
                    <span className="text-lg font-medium text-brand-charcoal">{text}</span>
                  </li>
                ))}
              </ul>
              
              <div className="pt-6">
                <Link to="/about">
                   <Button variant="ghost" className="px-0 py-0 hover:translate-x-2">
                     Learn about our story <ArrowRight size={20} className="ml-2" />
                   </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-white">
        <div className="max-w-[1000px] mx-auto px-6">
          <motion.div 
            {...fadeInUp}
            className="bg-brand-charcoal rounded-[4rem] p-12 md:p-24 text-center text-white relative overflow-hidden shadow- premium"
          >
            {/* Subtle decor */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2"></div>
            
            <h2 className="text-4xl md:text-6xl font-bold mb-8 relative z-10 leading-tight">Ready to experience <br/> the difference?</h2>
            <p className="text-xl text-white/70 mb-12 max-w-xl mx-auto relative z-10">Join our community of happy pet owners and give your companion the premium care they deserve.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-6 relative z-10">
              <Link to="/appointment">
                <Button variant="primary" size="lg" className="w-full sm:w-auto bg-white text-brand-charcoal border-white hover:bg-primary-light hover:text-white hover:border-primary-light">Book Appointment</Button>
              </Link>
              <a href="tel:+919159169166">
                <Button variant="outline" size="lg" className="w-full sm:w-auto text-white border-white/20 hover:bg-white/10">Call Us Now</Button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
