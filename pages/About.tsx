import React from 'react';
import { motion } from 'motion/react';
import { Globe, Heart, Shield, Users } from 'lucide-react';

const About = () => {
  return (
    <div className="bg-brand-cream">
      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-serif font-bold text-brand-dark mb-8"
          >
            Connecting Worlds Through <span className="text-brand-pink">Culture</span>.
          </motion.h1>
          <p className="text-xl text-brand-dark/60 leading-relaxed italic">
            Eastoria was founded with a single mission: to bridge the gap between East Asia and the rest of the world. We believe that language is the strongest bridge to understanding.
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-24 px-4 bg-brand-white border-y border-brand-pink/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-serif font-bold text-brand-dark mb-6">Our Story</h2>
            <p className="text-brand-dark/70 leading-relaxed mb-6">
              Started by a group of language enthusiasts and former expats, Eastoria began as a small blog sharing tips about living in Tokyo and Seoul. Today, it has grown into a comprehensive platform serving thousands of learners globally.
            </p>
            <p className="text-brand-dark/70 leading-relaxed">
              We don't just teach words; we teach the nuances, the etiquette, and the professional landscape that allows our users to truly thrive in Japan, Korea, and China.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-brand-soft-pink aspect-square rounded-[2rem] flex flex-col items-center justify-center text-brand-pink shadow-inner">
                <Globe size={48} />
                <span className="mt-4 font-bold text-xs uppercase tracking-widest">Global</span>
            </div>
            <div className="bg-brand-beige aspect-square rounded-[2rem] flex flex-col items-center justify-center text-brand-dark/70 mt-12">
                <Heart size={48} />
                <span className="mt-4 font-bold text-xs uppercase tracking-widest">Passion</span>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { icon: <Shield />, title: 'Authentic content', text: 'All our lessons are developed by certified native speakers and education experts.' },
            { icon: <Users />, title: 'Inclusivity', text: 'We believe East Asian culture belongs to everyone who respects and appreciates it.' },
            { icon: <Heart />, title: 'Growth Mindset', text: 'We celebrate every milestone, from the first Hiragana to the first job interview.' },
          ].map((val, i) => (
            <div key={i} className="bg-brand-white p-10 rounded-[3rem] shadow-sm border border-brand-pink/10 hover:shadow-md transition-shadow">
               <div className="w-14 h-14 bg-brand-soft-pink rounded-2xl flex items-center justify-center text-brand-pink mb-6">
                 {val.icon}
               </div>
               <h3 className="text-xl font-serif font-bold text-brand-dark mb-4">{val.title}</h3>
               <p className="text-sm text-brand-dark/60 leading-relaxed">{val.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;
