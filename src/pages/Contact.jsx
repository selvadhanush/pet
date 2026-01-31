import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'General Inquiry',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Format WhatsApp message
    const whatsappNumber = '9159169166';
    const message = `Hello PetCare Clinic, I have a contact inquiry:
    
*Name:* ${formData.name}
*Email:* ${formData.email}
*Subject:* ${formData.subject}
*Message:* ${formData.message}`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    
    // Open WhatsApp
    window.open(whatsappUrl, '_blank');
    
    setSubmitted(true);
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
  };

  if (submitted) {
    return (
      <div className="bg-secondary min-h-screen pt-40 pb-20 px-6 flex items-center justify-center">
        <motion.div 
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-xl w-full"
        >
          <Card className="text-center p-16">
            <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-10 text-primary">
              <CheckCircle size={48} strokeWidth={1.5} />
            </div>
            <h2 className="text-4xl font-bold text-brand-charcoal mb-6">Message Sent.</h2>
            <p className="text-xl text-brand-muted mb-12 leading-relaxed">
              Thank you for reaching out, <span className="text-brand-charcoal font-bold">{formData.name}</span>. We've received your inquiry and will get back to you shortly.
            </p>
            <Button onClick={() => setSubmitted(false)} variant="secondary" size="lg">Send Another Message</Button>
          </Card>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-secondary pb-32">
      {/* Header */}
      <section className="pt-40 pb-20 lg:pt-56 lg:pb-32 relative overflow-hidden text-center">
        <div className="absolute top-0 right-0 w-full h-full bg-primary/5 rounded-b-[10rem] -z-10"></div>
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold font-display text-brand-charcoal mb-8">Let's <span className="text-primary italic">connect.</span></h1>
            <p className="text-xl text-brand-muted max-w-2xl mx-auto leading-relaxed">
              Whether it's a routine check-up or a grooming inquiry, we're here to provide the support and care your companion deserves.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-[1200px] mx-auto px-6 md:px-10 mt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Info Side */}
          <div className="lg:col-span-5 space-y-8">
            <motion.div {...fadeInUp}>
              <h2 className="text-3xl font-bold text-brand-charcoal mb-8">Reach out directly.</h2>
              <div className="space-y-6">
                {[
                  { icon: <Phone size={20} />, label: "Call Us", val: "+91 91591 69166" },
                  { icon: <Mail size={20} />, label: "Email Us", val: "hello@petcareclinic.com" },
                  { icon: <MapPin size={20} />, label: "Visit Us", val: "123 Pet Street, Happy Tails City, PC 56001" },
                  { icon: <Clock size={20} />, label: "Working Hours", val: "Mon - Sat: 9:00 AM - 8:00 PM" }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-6 items-start group">
                    <div className="w-12 h-12 bg-white border border-brand-border rounded-xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all shadow-sm">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-brand-muted mb-1">{item.label}</p>
                      <p className="text-lg font-medium text-brand-charcoal">{item.val}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Map Placeholder */}
            <motion.div {...fadeInUp} className="aspect-video bg-white border border-brand-border rounded-3xl overflow-hidden shadow-premium p-2">
               <div className="w-full h-full bg-secondary-dark rounded-[2.5rem] flex items-center justify-center text-brand-muted font-medium">
                  Maps Integration Coming Soon
               </div>
            </motion.div>

            <motion.div {...fadeInUp} className="bg-brand-charcoal p-10 rounded-[3rem] text-white overflow-hidden relative">
                <div className="absolute -bottom-10 -right-10 text-white/5 rotate-12">
                   <Phone size={200} />
                </div>
                <h3 className="text-2xl font-bold mb-4 relative z-10">Need help?</h3>
                <p className="text-white/60 mb-8 relative z-10">Our concierge team is available via WhatsApp for instant support.</p>
                <Button 
                  variant="accent" size="md" className="w-full relative z-10"
                  onClick={() => window.open('https://wa.me/9159169166', '_blank')}
                >
                  Chat on WhatsApp
                </Button>
            </motion.div>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-7">
            <motion.div {...fadeInUp}>
              <Card className="border-none shadow-premium-hover bg-white p-12">
                <h2 className="text-3xl font-bold text-brand-charcoal mb-10">Send a message.</h2>
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                       <label className="text-sm font-bold text-brand-charcoal">Name</label>
                       <input 
                         type="text" name="name" required value={formData.name} onChange={handleChange}
                         className="w-full bg-secondary border-none rounded-2xl p-4 focus:ring-2 focus:ring-primary/20 transition-all outline-none text-brand-charcoal" 
                         placeholder="John Doe" 
                       />
                    </div>
                    <div className="space-y-2">
                       <label className="text-sm font-bold text-brand-charcoal">Email</label>
                       <input 
                         type="email" name="email" required value={formData.email} onChange={handleChange}
                         className="w-full bg-secondary border-none rounded-2xl p-4 focus:ring-2 focus:ring-primary/20 transition-all outline-none text-brand-charcoal" 
                         placeholder="john@example.com" 
                       />
                    </div>
                  </div>
                  <div className="space-y-2">
                       <label className="text-sm font-bold text-brand-charcoal">Subject</label>
                       <select 
                         name="subject" value={formData.subject} onChange={handleChange}
                         className="w-full bg-secondary border-none rounded-2xl p-4 focus:ring-2 focus:ring-primary/20 transition-all outline-none text-brand-charcoal appearance-none"
                       >
                          <option>General Inquiry</option>
                          <option>Medical Emergency</option>
                          <option>Grooming Appointment</option>
                          <option>Feedback</option>
                       </select>
                  </div>
                  <div className="space-y-2">
                       <label className="text-sm font-bold text-brand-charcoal">Your Message</label>
                       <textarea 
                         name="message" required value={formData.message} onChange={handleChange}
                         className="w-full bg-secondary border-none rounded-2xl p-4 h-40 focus:ring-2 focus:ring-primary/20 transition-all outline-none text-brand-charcoal resize-none" 
                         placeholder="Tell us about your pet's needs..."
                       ></textarea>
                  </div>
                  <Button type="submit" variant="primary" size="lg" className="w-full py-5" icon={Send}>Send Message</Button>
                </form>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
