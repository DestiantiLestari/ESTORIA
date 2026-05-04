import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, GraduationCap, Briefcase, Award, CheckCircle } from 'lucide-react';

const LanguageCard = ({ name, code, image, description }: { name: string, code: string, image: string, description: string }) => (
  <motion.div 
    whileHover={{ y: -10 }}
    className="bg-brand-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all border border-brand-pink/10 group cursor-pointer"
  >
    <div className="w-16 h-16 bg-brand-soft-pink rounded-2xl flex items-center justify-center mb-6 overflow-hidden">
        <span className="text-3xl font-serif">{image}</span>
    </div>
    <h3 className="text-2xl font-serif font-bold text-brand-dark mb-2">{name}</h3>
    <p className="text-brand-dark/60 text-sm leading-relaxed mb-6">{description}</p>
    <Link to={`/learn/${code}`} className="inline-flex items-center text-brand-pink font-bold group-hover:translate-x-1 transition-transform">
      Start Learning <ArrowRight size={16} className="ml-2" />
    </Link>
  </motion.div>
);

const Home = () => {
  const targetLang = localStorage.getItem('targetLanguage');
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

  const languages = [
    { name: 'Japanese', code: 'jp', image: '🇯🇵', description: 'Master JLPT N5 to N1 with professional tutors and cultural context.' },
    { name: 'Korean', code: 'kr', image: '🇰🇷', description: 'From Hangeul to TOPIK. Learn the language of K-Drama and K-POP.' },
    { name: 'Simplified Mandarin', code: 'zh', image: '🇨🇳', description: 'The most spoken language in the world. Essential for global business.' },
    { name: 'Traditional Mandarin', code: 'zt', image: '🇹🇼', description: 'Preserve the heritage. Ideal for Taiwan and Hong Kong culture.' },
    { name: 'Cantonese', code: 'ca', image: '🇭🇰', description: 'Passionate and rhythmic. Perfect for exploring Hong Kong and Macau.' },
  ];

  const sortedLanguages = isLoggedIn && targetLang 
    ? [...languages.filter(l => l.code === targetLang), ...languages.filter(l => l.code !== targetLang)]
    : languages;

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 bg-brand-pink/20 text-brand-pink font-bold rounded-full text-xs uppercase tracking-widest mb-6">
              East Asia Learning Platform
            </span>
            <h1 className="text-6xl lg:text-7xl font-serif font-bold text-brand-dark leading-[1.1] mb-8">
              Unlock Your Future in <span className="text-brand-pink">{isLoggedIn && targetLang ? languages.find(l => l.code === targetLang)?.name : 'East Asia'}</span>.
            </h1>
            <p className="text-xl text-brand-dark/60 leading-relaxed max-w-lg mb-10">
              {isLoggedIn && targetLang 
                ? `Continue your path to mastering ${languages.find(l => l.code === targetLang)?.name} and explore new opportunities.`
                : "Master the language, discover top scholarships, and land your dream job in Japan, Korea, China, and beyond."
              }
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6 mb-12">
              {isLoggedIn ? (
                <Link 
                  to="/dashboard" 
                  className="bg-brand-pink text-white px-8 py-4 rounded-2xl font-bold shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 text-center"
                >
                  Dashboard
                </Link>
              ) : (
                <Link 
                  to="/register" 
                  className="bg-brand-pink text-white px-8 py-4 rounded-2xl font-bold shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 text-center"
                >
                  Join for Free
                </Link>
              )}
              <Link 
                to="/premium" 
                className="bg-brand-white text-brand-dark border border-brand-pink/20 px-8 py-4 rounded-2xl font-bold hover:bg-brand-beige transition-all text-center"
              >
                Explore Premium
              </Link>
            </div>

            <div className="mt-20 pt-10 border-t border-brand-pink/10 flex flex-wrap gap-12 items-center opacity-70 grayscale group hover:grayscale-0 transition-all duration-700">
                <span className="text-xs font-black uppercase tracking-widest text-brand-dark/60">Trusted Partners</span>
                <span className="text-xl font-serif font-bold">MEXT Japan</span>
                <span className="text-xl font-serif font-bold">SNU Seoul</span>
                <span className="text-xl font-serif font-bold">Tsinghua Univ</span>
                <span className="text-xl font-serif font-bold">HKSAR Gov</span>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotate: 2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-brand-soft-pink/40 rounded-full blur-3xl" />
            <div className="absolute -bottom-10 -right-10 w-60 h-60 bg-brand-pink/20 rounded-full blur-3xl" />
            <div className="relative z-10 bg-brand-white p-6 rounded-[3rem] shadow-2xl border border-brand-pink/10">
                <img 
                    src="https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=1470&auto=format&fit=crop" 
                    alt="Study in Japan" 
                    className="w-full h-[400px] object-cover rounded-[2.5rem]"
                    referrerPolicy="no-referrer"
                />
                <div className="absolute -bottom-8 -left-8 bg-brand-white p-6 rounded-3xl shadow-xl max-w-[240px] border border-brand-pink/10">
                    <div className="flex items-center space-x-3 mb-2">
                        <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
                        <span className="text-xs font-bold text-brand-dark/60 uppercase">Live Activity</span>
                    </div>
                    <p className="text-sm font-medium text-brand-dark italic">Sarah just started a Premium Korean course! ✨</p>
                </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-brand-beige py-16">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
                { label: 'Learners', value: '50K+' },
                { label: 'Scholarships', value: '200+' },
                { label: 'Job Partners', value: '150+' },
                { label: 'Tutors', value: '120+' },
            ].map((stat, i) => (
                <div key={i} className="text-center">
                    <div className="text-4xl font-serif font-bold text-brand-dark mb-2">{stat.value}</div>
                    <div className="text-sm text-brand-dark/60 uppercase tracking-widest">{stat.label}</div>
                </div>
            ))}
        </div>
      </section>

      {/* Language Section */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-serif font-bold text-brand-dark mb-4">
              {isLoggedIn ? 'Continue Learning' : 'Choose Your Language'}
            </h2>
            <p className="text-brand-dark/50 max-w-2xl mx-auto italic">
              From the bustling streets of Tokyo to the cultural hubs of Seoul and Beijing.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sortedLanguages.map((lang, i) => (
              <LanguageCard key={i} {...lang} />
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 px-4 bg-brand-beige/50">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="bg-brand-white p-12 rounded-[3rem] shadow-sm flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-brand-pink/10 rounded-full flex items-center justify-center mb-8">
                    <GraduationCap className="text-brand-pink w-10 h-10" />
                </div>
                <h3 className="text-2xl font-serif font-bold mb-4">Scholarships</h3>
                <p className="text-brand-dark/60 text-sm mb-8 leading-relaxed">
                    Personalized guidance on MEXT (Japan), GKS (Korea), HSK (China) scholarships and more.
                </p>
                <Link to="/opportunities" className="px-6 py-3 border border-brand-pink/30 rounded-full text-brand-pink font-bold hover:bg-brand-pink hover:text-white transition-all">Explore Scholaships</Link>
            </div>

            <div className="bg-brand-white p-12 rounded-[3rem] shadow-sm flex flex-col items-center text-center scale-105 border-2 border-brand-pink/20 relative">
                <div className="absolute top-0 right-12 translate-x-1/2 -translate-y-1/2 bg-brand-pink text-white px-4 py-1 rounded-full text-xs font-bold uppercase">Popular</div>
                <div className="w-20 h-20 bg-brand-pink/10 rounded-full flex items-center justify-center mb-8">
                    <BookOpen className="text-brand-pink w-10 h-10" />
                </div>
                <h3 className="text-2xl font-serif font-bold mb-4">Live Learning</h3>
                <p className="text-brand-dark/60 text-sm mb-8 leading-relaxed">
                    Interactive sessions with native speakers. Practice real-world conversations in a safe environment.
                </p>
                <Link to="/premium" className="px-6 py-3 bg-brand-pink text-white rounded-full font-bold shadow-md hover:shadow-lg transition-all">Book Trial Session</Link>
            </div>

            <div className="bg-brand-white p-12 rounded-[3rem] shadow-sm flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-brand-pink/10 rounded-full flex items-center justify-center mb-8">
                    <Briefcase className="text-brand-pink w-10 h-10" />
                </div>
                <h3 className="text-2xl font-serif font-bold mb-4">Relocation</h3>
                <p className="text-brand-dark/60 text-sm mb-8 leading-relaxed">
                    Career counseling for tech, teaching, and manufacturing sectors in East Asia. Visa assistance included.
                </p>
                <Link to="/opportunities" className="px-6 py-3 border border-brand-pink/30 rounded-full text-brand-pink font-bold hover:bg-brand-pink hover:text-white transition-all">Find a Job</Link>
            </div>
        </div>
      </section>

      {/* Premium CTA */}
      <section className="py-24 px-4">
          <div className="max-w-5xl mx-auto bg-brand-soft-pink rounded-[3rem] overflow-hidden flex flex-col md:flex-row shadow-xl">
              <div className="md:w-1/2 p-12 md:p-20">
                  <h2 className="text-4xl font-serif font-bold text-brand-dark mb-6">Experience the Full Potential.</h2>
                  <ul className="space-y-4 mb-10">
                      {[
                          'Unlimited Lesson Access',
                          'Official Certificates',
                          'Direct Tutor Messaging',
                          'Priority Scholarship Review'
                      ].map((item, i) => (
                          <li key={i} className="flex items-center text-brand-dark/70 font-medium">
                              <CheckCircle size={18} className="text-green-500 mr-3" /> {item}
                          </li>
                      ))}
                  </ul>
                  <Link to="/premium" className="inline-block px-10 py-4 bg-brand-dark text-white rounded-2xl font-bold hover:bg-brand-dark/90 transition-all">
                      Upgrade to Premium
                  </Link>
              </div>
              <div className="md:w-1/2 bg-brand-pink/30 flex items-center justify-center p-12">
                  <div className="relative">
                      <motion.div 
                        animate={{ y: [0, -10, 0] }}
                        transition={{ repeat: Infinity, duration: 4 }}
                        className="w-48 h-64 bg-brand-white p-4 rounded-2xl shadow-2xl relative z-10"
                      >
                          <div className="w-full h-32 bg-brand-beige rounded-xl mb-4" />
                          <div className="w-3/4 h-2 bg-brand-beige rounded-xl mb-2" />
                          <div className="w-1/2 h-2 bg-brand-beige rounded-xl" />
                      </motion.div>
                      <motion.div 
                        animate={{ y: [0, 10, 0] }}
                        transition={{ repeat: Infinity, duration: 5 }}
                        className="absolute -bottom-8 -right-8 w-40 h-52 bg-brand-white/80 p-4 rounded-2xl shadow-xl backdrop-blur-sm"
                      >
                          <div className="w-full h-24 bg-brand-beige rounded-xl mb-4" />
                          <div className="w-2/3 h-2 bg-brand-beige rounded-xl" />
                      </motion.div>
                  </div>
              </div>
          </div>
      </section>
    </div>
  );
};

export default Home;
