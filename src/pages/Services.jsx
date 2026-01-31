import React from 'react';
import { motion } from 'framer-motion';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { Link } from 'react-router-dom';
import { Stethoscope, Scissors, HeartPulse, GraduationCap, ShieldCheck, Activity } from 'lucide-react';

const Services = () => {
  const clinicServices = [
    { title: "General Health", desc: "Comprehensive wellness exams to ensure long-term physical health.", icon: <Stethoscope size={32} /> },
    { title: "Surgical Care", desc: "Expert surgical interventions performed with precision and care.", icon: <HeartPulse size={32} /> },
    { title: "Emergency Support", desc: "Rapid-response critical care for when every second counts.", icon: <Activity size={32} /> },
    { title: "Clinical Training", desc: "Behavioral guidance rooted in positive reinforcement and empathy.", icon: <GraduationCap size={32} /> },
    { title: "Preventative Care", desc: "Tailored vaccination and dental plans to keep illness at bay.", icon: <ShieldCheck size={32} /> },
  ];

  const spaServices = [
    { title: "Artisanal Grooming", desc: "Breed-specific styling that honors your pet's natural beauty.", icon: <Scissors size={32} /> },
    { title: "Hydro-Therapy", desc: "Soothing medicated baths designed to nourish skin and coat.", icon: "🛁" },
    { title: "Pedicure & Care", desc: "Painless nail trimming and gentle ear/eye cleaning sessions.", icon: "✨" },
  ];

  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
  };

  return (
    <div className="bg-secondary pb-32">
      {/* Header */}
      <section className="pt-40 pb-20 lg:pt-56 lg:pb-32 relative overflow-hidden text-center">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-primary/5 rounded-b-[10rem] -z-10"></div>
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold font-display text-brand-charcoal mb-8 leading-tight">Elevated care for <br/> <span className="text-primary italic">every need.</span></h1>
            <p className="text-xl text-brand-muted max-w-2xl mx-auto leading-relaxed">
              From world-class medical treatments to luxury spa experiences, we offer a comprehensive suite of services tailored to your pet's unique journey.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-[1200px] mx-auto px-6 md:px-10 space-y-32 mt-20">
        {/* Clinic Section */}
        <section>
          <motion.div {...fadeInUp} className="mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-brand-charcoal mb-6 text-center">Medical Excellence</h2>
            <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {clinicServices.map((service, idx) => (
              <motion.div key={idx} {...fadeInUp}>
                <Card className="h-full border-brand-border/50 hover:bg-white transition-colors">
                  <div className="text-primary mb-8 bg-primary/5 w-16 h-16 rounded-2xl flex items-center justify-center">
                    {service.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-brand-charcoal mb-4">{service.title}</h3>
                  <p className="text-brand-muted leading-relaxed">{service.desc}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Spa Section */}
        <section>
          <motion.div {...fadeInUp} className="mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-brand-charcoal mb-6 text-center">Bespoke Wellness</h2>
            <div className="w-20 h-1 bg-accent mx-auto rounded-full"></div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {spaServices.map((service, idx) => (
              <motion.div key={idx} {...fadeInUp}>
                <Card className="h-full border-brand-border/50 hover:bg-white transition-colors">
                  <div className="text-3xl mb-8 bg-accent/10 w-16 h-16 rounded-2xl flex items-center justify-center text-accent">
                    {service.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-brand-charcoal mb-4">{service.title}</h3>
                  <p className="text-brand-muted leading-relaxed">{service.desc}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Closing CTA */}
        <motion.div 
          {...fadeInUp}
          className="bg-white p-12 md:p-24 rounded-[4rem] text-center border border-brand-border shadow-premium relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
          <h2 className="text-4xl md:text-5xl font-bold text-brand-charcoal mb-8 relative z-10 leading-tight">Ready to provide the best <br/> for your companion?</h2>
          <Link to="/appointment" className="relative z-10 block">
            <Button size="lg" className="shadow-xl">Book a Consultation</Button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default Services;
