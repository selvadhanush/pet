import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { Calendar, Heart, ShieldCheck, CheckCircle, Clock, PawPrint } from 'lucide-react';

const Appointment = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    petName: '',
    petType: 'Dog',
    service: 'General Check-up',
    date: '',
    time: '',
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
    const message = `Hello PetCare Clinic, I'd like to book an appointment:
    
*Owner Name:* ${formData.name}
*Phone:* ${formData.phone}
*Pet Name:* ${formData.petName}
*Pet Type:* ${formData.petType}
*Service:* ${formData.service}
*Date:* ${formData.date}
*Time:* ${formData.time}
*Notes:* ${formData.message || 'N/A'}`;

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
            <h2 className="text-4xl font-bold text-brand-charcoal mb-6">Booking confirmed.</h2>
            <p className="text-xl text-brand-muted mb-12 leading-relaxed">
              We've received your request for <span className="text-brand-charcoal font-bold">{formData.petName}</span>. Our team will reach out to you within an hour to finalize the time.
            </p>
            <Button onClick={() => setSubmitted(false)} variant="secondary" size="lg">Book Another Session</Button>
          </Card>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-secondary pb-32">
      {/* Header */}
      <section className="pt-40 pb-20 lg:pt-56 lg:pb-32 relative overflow-hidden text-center">
        <div className="absolute top-0 left-0 w-full h-full bg-primary/5 rounded-b-[10rem] -z-10"></div>
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold font-display text-brand-charcoal mb-8">Secure a <span className="text-primary italic">moment.</span></h1>
            <p className="text-xl text-brand-muted max-w-2xl mx-auto leading-relaxed">
              Plan your visit in seconds. Our minimal booking system ensures a seamless experience for you and your companion.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-[1200px] mx-auto px-6 md:px-10 mt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Info Side */}
          <div className="lg:col-span-4 space-y-10">
             <motion.div {...fadeInUp}>
               <h2 className="text-3xl font-bold text-brand-charcoal mb-8">Why book with us?</h2>
               <div className="space-y-8">
                  {[
                    { icon: <ShieldCheck size={24} />, title: "Certified Medical Care", desc: "Top-tier veterinary experts." },
                    { icon: <Clock size={24} />, title: "Zero Wait Time", desc: "Strict adherence to schedules." },
                    { icon: <Heart size={24} />, title: "Stress-Free Entry", desc: "Calm environments by design." }
                  ].map((item, idx) => (
                    <div key={idx} className="flex gap-6 group">
                      <div className="w-12 h-12 bg-white border border-brand-border rounded-xl flex items-center justify-center text-primary shadow-sm">
                        {item.icon}
                      </div>
                      <div>
                        <h4 className="font-bold text-brand-charcoal">{item.title}</h4>
                        <p className="text-sm text-brand-muted">{item.desc}</p>
                      </div>
                    </div>
                  ))}
               </div>
             </motion.div>
             
             <motion.div {...fadeInUp} className="bg-brand-charcoal p-10 rounded-[3rem] text-white overflow-hidden relative">
                <PawPrint className="absolute -bottom-10 -right-10 text-white/5 rotate-12" size={200} />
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
          <div className="lg:col-span-8">
            <motion.div {...fadeInUp}>
              <Card className="p-12 border-none bg-white">
                <form onSubmit={handleSubmit} className="space-y-10">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="space-y-3">
                      <label className="text-sm font-bold text-brand-charcoal ml-1 uppercase tracking-widest">Your Name</label>
                      <input 
                        name="name" required value={formData.name} onChange={handleChange}
                        className="w-full bg-secondary border-none rounded-2xl p-5 focus:ring-2 focus:ring-primary/20 transition-all outline-none" 
                        placeholder="John Doe" 
                      />
                    </div>
                    <div className="space-y-3">
                      <label className="text-sm font-bold text-brand-charcoal ml-1 uppercase tracking-widest">Phone Number</label>
                      <input 
                        name="phone" required value={formData.phone} onChange={handleChange}
                        className="w-full bg-secondary border-none rounded-2xl p-5 focus:ring-2 focus:ring-primary/20 transition-all outline-none" 
                        placeholder="9876543210" 
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    <div className="space-y-3">
                      <label className="text-sm font-bold text-brand-charcoal ml-1 uppercase tracking-widest">Pet's Name</label>
                      <input 
                        name="petName" required value={formData.petName} onChange={handleChange}
                        className="w-full bg-secondary border-none rounded-2xl p-5 focus:ring-2 focus:ring-primary/20 transition-all outline-none" 
                        placeholder="Rusty" 
                      />
                    </div>
                    <div className="space-y-3">
                      <label className="text-sm font-bold text-brand-charcoal ml-1 uppercase tracking-widest">Pet Type</label>
                      <select 
                        name="petType" value={formData.petType} onChange={handleChange}
                        className="w-full bg-secondary border-none rounded-2xl p-5 focus:ring-2 focus:ring-primary/20 transition-all outline-none appearance-none"
                      >
                        <option>Dog</option>
                        <option>Cat</option>
                        <option>Bird</option>
                        <option>Rabbit</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div className="space-y-3">
                      <label className="text-sm font-bold text-brand-charcoal ml-1 uppercase tracking-widest">Service Needed</label>
                      <select 
                        name="service" value={formData.service} onChange={handleChange}
                        className="w-full bg-secondary border-none rounded-2xl p-5 focus:ring-2 focus:ring-primary/20 transition-all outline-none appearance-none"
                      >
                        <option>General Check-up</option>
                        <option>Surgery</option>
                        <option>Vaccination</option>
                        <option>Pet Spa</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="space-y-3">
                      <label className="text-sm font-bold text-brand-charcoal ml-1 uppercase tracking-widest">Date</label>
                      <input 
                        type="date" name="date" required value={formData.date} onChange={handleChange}
                        className="w-full bg-secondary border-none rounded-2xl p-5 focus:ring-2 focus:ring-primary/20 transition-all outline-none" 
                      />
                    </div>
                    <div className="space-y-3">
                      <label className="text-sm font-bold text-brand-charcoal ml-1 uppercase tracking-widest">Time</label>
                      <input 
                        type="time" name="time" required value={formData.time} onChange={handleChange}
                        className="w-full bg-secondary border-none rounded-2xl p-5 focus:ring-2 focus:ring-primary/20 transition-all outline-none" 
                      />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label className="text-sm font-bold text-brand-charcoal ml-1 uppercase tracking-widest">Additional Notes</label>
                    <textarea 
                      name="message" value={formData.message} onChange={handleChange}
                      className="w-full bg-secondary border-none rounded-2xl p-5 h-40 focus:ring-2 focus:ring-primary/20 transition-all outline-none resize-none" 
                      placeholder="Special requirements or medical history..."
                    ></textarea>
                  </div>

                  <Button type="submit" variant="primary" size="lg" className="w-full py-6 uppercase tracking-[0.2em] font-bold shadow-2xl" icon={Calendar}>Confirm Selection</Button>
                </form>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Appointment;
