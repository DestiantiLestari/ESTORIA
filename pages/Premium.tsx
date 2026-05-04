import React from 'react';
import { motion } from 'motion/react';
import { Check, Zap, Award, Users, MessageCircle, Star } from 'lucide-react';

const PricingCard = ({ title, price, description, features, popular, icon }: any) => (
  <motion.div 
    whileHover={{ y: -10 }}
    className={`bg-brand-white p-12 rounded-[3.5rem] shadow-sm border border-brand-pink/10 relative overflow-hidden flex flex-col h-full ${popular ? 'ring-2 ring-brand-pink shadow-xl scale-105 z-10' : ''}`}
  >
    {popular && (
      <div className="absolute top-0 right-12 translate-x-1/2 -translate-y-0 bg-brand-pink text-white px-6 py-2 rounded-b-2xl text-xs font-black uppercase tracking-widest">Most Loved</div>
    )}
    
    <div className="text-center mb-10">
        <div className="w-20 h-20 bg-brand-beige rounded-[2rem] flex items-center justify-center mx-auto mb-8 text-brand-pink shadow-sm">
            {icon}
        </div>
        <h3 className="text-3xl font-serif font-bold text-brand-dark mb-4">{title}</h3>
        <div className="flex items-end justify-center mb-4">
            <span className="text-5xl font-serif font-black text-brand-dark">${price}</span>
            <span className="text-brand-dark/70 font-bold text-sm ml-2 mb-1 uppercase tracking-widest">/ Month</span>
        </div>
        <p className="text-brand-dark/60 text-sm leading-relaxed italic">{description}</p>
    </div>

    <div className="flex-grow space-y-6 mb-12">
        {features.map((feature: string, i: number) => (
            <div key={i} className="flex items-start space-x-4">
                <div className="w-6 h-6 rounded-full bg-brand-soft-pink flex items-center justify-center shrink-0">
                    <Check size={14} className="text-brand-pink" />
                </div>
                <span className="text-sm font-medium text-brand-dark/80">{feature}</span>
            </div>
        ))}
    </div>

    <button className={`w-full py-5 rounded-2xl font-black uppercase tracking-tighter shadow-md hover:shadow-xl transition-all ${popular ? 'bg-brand-pink text-white' : 'bg-brand-beige text-brand-dark hover:bg-brand-pink hover:text-white'}`}>
        Choose {title}
    </button>
  </motion.div>
);

const Premium = () => {
  return (
    <div className="py-24 px-4 bg-brand-cream overflow-hidden">
        <header className="max-w-4xl mx-auto text-center mb-24 relative">
            <motion.div 
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute -top-12 -left-12 w-24 h-24 bg-brand-pink/5 rounded-full border border-dashed border-brand-pink/20"
            />
            <h1 className="text-6xl font-serif font-bold text-brand-dark mb-8 leading-tight">Investment in <span className="text-brand-pink underline decoration-brand-pink/20 underline-offset-8">Yourself</span>.</h1>
            <p className="text-xl text-brand-dark/60 italic leading-relaxed">
                Choose the plan that fits your ambition. From casual learning to professional fluency and successful relocation.
            </p>
        </header>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12 items-stretch px-6">
            <PricingCard 
                title="Free Starter"
                price="0"
                description="Perfect for curious minds starting their journey."
                icon={<Star size={32} />}
                features={[
                    'Basic Vocabulary & Phrases',
                    'Foundational Lessons (10+)',
                    'Country Opportunity Board',
                    'Community Forum Access',
                    'Mobile Progress Sync'
                ]}
            />
            <PricingCard 
                title="Hobbyist"
                price="19"
                popular
                description="Our most popular plan for consistent learners."
                icon={<Zap size={32} />}
                features={[
                    'Everything in Free',
                    'Advanced Grammar Modules',
                    'Speaking Practice Labs',
                    'Official Eastoria Certificates',
                    'JLPT/TOPIK Mock Exams',
                    'Ad-free Experience'
                ]}
            />
            <PricingCard 
                title="Professionals"
                price="49"
                description="Dedicated support for relocation and job success."
                icon={<Award size={32} />}
                features={[
                    'Everything in Hobbyist',
                    '1-on-1 Monthly Tutor Call',
                    'Premium Scholarship Guides',
                    'CV Review & Career Lab',
                    'Priority Visa Assistance',
                    'Business Etiquette Classes'
                ]}
            />
        </div>

        <section className="mt-32 max-w-5xl mx-auto bg-brand-white p-12 md:p-20 rounded-[4rem] shadow-sm border border-brand-pink/10 text-center">
            <h2 className="text-4xl font-serif font-bold text-brand-dark mb-12 italic">Why go Premium?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="flex space-x-6 text-left items-start">
                    <div className="w-14 h-14 bg-brand-soft-pink rounded-2xl flex items-center justify-center shrink-0 text-brand-pink">
                        <Users size={28} />
                    </div>
                    <div>
                        <h4 className="font-serif font-bold text-xl mb-2 text-brand-dark">Exclusive Community</h4>
                        <p className="text-sm text-brand-dark/60 leading-relaxed">Connect with people who have successfully moved to East Asia and get real advice.</p>
                    </div>
                </div>
                <div className="flex space-x-6 text-left items-start">
                    <div className="w-14 h-14 bg-brand-soft-pink rounded-2xl flex items-center justify-center shrink-0 text-brand-pink">
                        <MessageCircle size={28} />
                    </div>
                    <div>
                        <h4 className="font-serif font-bold text-xl mb-2 text-brand-dark">Personalized Feedback</h4>
                        <p className="text-sm text-brand-dark/60 leading-relaxed">Submit audio recordings of your speech and get grading from certified native tutors.</p>
                    </div>
                </div>
            </div>
            <div className="mt-16 flex flex-col items-center">
                <p className="text-xs font-black uppercase tracking-[0.2em] text-brand-dark/60 mb-6">Trusted by students from</p>
                <div className="flex flex-wrap justify-center gap-12 opacity-60 grayscale contrast-125">
                    <span className="text-2xl font-serif font-bold">University of Tokyo</span>
                    <span className="text-2xl font-serif font-bold">SNU Seoul</span>
                    <span className="text-2xl font-serif font-bold">Waseda</span>
                    <span className="text-2xl font-serif font-bold">Tsinghua</span>
                </div>
            </div>
        </section>
    </div>
  );
};

export default Premium;
