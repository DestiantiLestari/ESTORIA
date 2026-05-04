import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Send, Mail, MapPin, Phone, Globe } from 'lucide-react';

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-brand-cream py-24 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
        >
          <h1 className="text-5xl font-serif font-bold text-brand-dark mb-8">Let's <span className="text-brand-pink underline decoration-brand-pink/20 underline-offset-8">Talk</span>.</h1>
          <p className="text-xl text-brand-dark/50 italic leading-relaxed mb-12">
            Have questions about our premium courses, study abroad programs, or career counseling? Our team is here to help.
          </p>

          <div className="space-y-8">
            <div className="flex items-start space-x-6">
                <div className="w-12 h-12 bg-brand-white rounded-2xl flex items-center justify-center text-brand-pink shadow-sm">
                    <Mail size={24} />
                </div>
                <div>
                    <h4 className="font-bold text-brand-dark">Email Us</h4>
                    <p className="text-brand-dark/60 text-sm">hello@eastoria.com</p>
                </div>
            </div>
            <div className="flex items-start space-x-6">
                <div className="w-12 h-12 bg-brand-white rounded-2xl flex items-center justify-center text-brand-pink shadow-sm">
                    <MapPin size={24} />
                </div>
                <div>
                    <h4 className="font-bold text-brand-dark">Headquarters</h4>
                    <p className="text-brand-dark/60 text-sm">Shinjuku Mitsui Building, Tokyo, Japan</p>
                </div>
            </div>
            <div className="flex items-start space-x-6">
                <div className="w-12 h-12 bg-brand-white rounded-2xl flex items-center justify-center text-brand-pink shadow-sm">
                    <Phone size={24} />
                </div>
                <div>
                    <h4 className="font-bold text-brand-dark">Call Us</h4>
                    <p className="text-brand-dark/60 text-sm">+81 3-3344-1111</p>
                </div>
            </div>
          </div>

          <div className="mt-16 p-10 bg-brand-soft-pink/30 rounded-[3rem] border border-brand-pink/20 relative">
              <Globe className="absolute top-10 right-10 text-brand-pink/10 w-24 h-24" />
              <h4 className="font-serif font-bold text-brand-dark text-xl mb-4">International Hours</h4>
              <p className="text-sm text-brand-dark/60">Monday — Friday: 9:00 AM - 6:00 PM JST<br/>Saturday: 10:00 AM - 2:00 PM JST</p>
          </div>
        </motion.div>

        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-brand-white p-10 md:p-16 rounded-[4rem] shadow-xl border border-brand-pink/10 relative z-10"
        >
          {submitted ? (
            <div className="text-center py-20">
                <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-8">
                    <Send size={40} />
                </div>
                <h2 className="text-3xl font-serif font-bold text-brand-dark mb-4">Message Sent!</h2>
                <p className="text-brand-dark/60 italic">We'll get back to you within 24 hours.</p>
                <button onClick={() => setSubmitted(false)} className="mt-8 text-brand-pink font-bold hover:underline">Send another message</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-brand-dark/70 ml-1">First Name</label>
                        <input required type="text" className="w-full px-6 py-4 bg-brand-beige/30 border border-brand-pink/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-pink/20 transition-all font-medium" placeholder="Jane" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-brand-dark/70 ml-1">Last Name</label>
                        <input required type="text" className="w-full px-6 py-4 bg-brand-beige/30 border border-brand-pink/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-pink/20 transition-all font-medium" placeholder="Doe" />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-brand-dark/70 ml-1">Email Address</label>
                    <input required type="email" className="w-full px-6 py-4 bg-brand-beige/30 border border-brand-pink/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-pink/20 transition-all font-medium" placeholder="jane@example.com" />
                </div>

                <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-brand-dark/70 ml-1">Message</label>
                    <textarea required rows={5} className="w-full px-6 py-4 bg-brand-beige/30 border border-brand-pink/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-pink/20 transition-all font-medium resize-none" placeholder="How can we help you stay on track with your Asian adventure?" />
                </div>

                <button 
                    type="submit"
                    className="w-full bg-brand-dark text-white py-5 rounded-2xl font-bold shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all flex items-center justify-center group"
                >
                    Send Message <Send size={18} className="ml-3 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
            </form>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
