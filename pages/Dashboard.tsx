import React from 'react';
import { motion } from 'motion/react';
import { Book, Trophy, Clock, Play, GraduationCap, ChevronRight, Award } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const userName = localStorage.getItem('userName') || 'Learner';
  const targetLang = localStorage.getItem('targetLanguage') || 'jp';
  
  const courseTemplates: Record<string, any> = {
    jp: { name: 'Elementary Japanese I', flag: '🇯🇵' },
    kr: { name: 'Korean Conversation Basics', flag: '🇰🇷' },
    zh: { name: 'Simplified Mandarin for Business', flag: '🇨🇳' },
    zt: { name: 'Traditional Mandarin Culture', flag: '🇹🇼' },
    ca: { name: 'Mastering Cantonese', flag: '🇭🇰' },
  };

  const selectedCourse = courseTemplates[targetLang];
  
  const currentCourses = [
    { id: targetLang, ...selectedCourse, progress: 5, lastLesson: 'Introduction', flag: selectedCourse.flag },
    ...(targetLang !== 'jp' ? [{ id: 'jp', name: 'Elementary Japanese I', progress: 65, lastLesson: 'Particles: は vs が', flag: '🇯🇵' }] : []),
  ];

  const recommendations = [
      { title: 'TOPIK Guidance', type: 'Scholarship', icon: <GraduationCap size={20} /> },
      { title: 'Tech Jobs in Tokyo', type: 'Career', icon: <Clock size={20} /> },
      { title: 'Advanced Kanji', type: 'Premium', icon: <Award size={20} /> },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
        <header className="mb-12">
            <h1 className="text-4xl font-serif font-bold text-brand-dark mb-2">Kon'nichiwa, {userName}! 👋</h1>
            <p className="text-brand-dark/50">You're doing great. Keep up the 5-day streak!</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Left Column: Progress */}
            <div className="lg:col-span-2 space-y-8">
                <section>
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-2xl font-serif font-bold text-brand-dark">Continue Learning</h2>
                        <Link to="/" className="text-sm font-bold text-brand-pink hover:underline uppercase tracking-widest flex items-center">
                            All Courses <ChevronRight size={14} className="ml-1" />
                        </Link>
                    </div>
                    
                    <div className="space-y-4">
                        {currentCourses.map((course) => (
                            <motion.div 
                                key={course.id}
                                whileHover={{ scale: 1.01 }}
                                className="bg-brand-white p-6 rounded-3xl shadow-sm border border-brand-pink/10 flex flex-col md:flex-row md:items-center justify-between gap-6"
                            >
                                <div className="flex items-center space-x-4">
                                    <div className="w-16 h-16 bg-brand-beige rounded-2xl flex items-center justify-center text-3xl">
                                        {course.flag}
                                    </div>
                                    <div>
                                        <h3 className="font-serif font-bold text-xl text-brand-dark">{course.name}</h3>
                                        <p className="text-xs text-brand-dark/70 font-bold uppercase tracking-wider uppercase mt-1">Next: {course.lastLesson}</p>
                                    </div>
                                </div>
                                <div className="flex-grow max-w-md mx-4">
                                    <div className="flex justify-between text-xs font-bold text-brand-dark/60 mb-2">
                                        <span>Progress</span>
                                        <span>{course.progress}%</span>
                                    </div>
                                    <div className="h-2 bg-brand-beige rounded-full overflow-hidden">
                                        <motion.div 
                                            initial={{ width: 0 }}
                                            animate={{ width: `${course.progress}%` }}
                                            className="h-full bg-brand-pink rounded-full transition-all"
                                        />
                                    </div>
                                </div>
                                <Link 
                                    to={`/learn/${course.id}`}
                                    className="bg-brand-pink text-white px-6 py-3 rounded-2xl font-bold flex items-center justify-center shadow-md hover:shadow-lg transition-all"
                                >
                                    <Play size={16} fill="white" className="mr-2" /> Resume
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </section>

                <section className="bg-brand-soft-pink/30 p-8 rounded-[3rem] border border-brand-pink/20">
                    <div className="flex items-center space-x-4 mb-6">
                        <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                            <Trophy className="text-brand-pink" />
                        </div>
                        <h2 className="text-2xl font-serif font-bold text-brand-dark">Milestones</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {[
                            { title: 'Hiragana Master', status: 'Completed', icon: '📝' },
                            { title: 'Daily Explorer', status: '7 Days Left', icon: '📅' },
                            { title: 'Career Prep', status: 'In Progress', icon: '💼' },
                        ].map((m, i) => (
                            <div key={i} className="bg-white p-4 rounded-3xl shadow-sm flex items-center space-x-3">
                                <span className="text-2xl">{m.icon}</span>
                                <div>
                                    <p className="text-sm font-bold text-brand-dark">{m.title}</p>
                                    <p className="text-[10px] text-brand-dark/70 uppercase font-black">{m.status}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </div>

            {/* Right Column: Recommended & Stats */}
            <div className="space-y-8">
                <section className="bg-brand-white p-8 rounded-[3rem] shadow-sm border border-brand-pink/10">
                    <h3 className="text-xl font-serif font-bold text-brand-dark mb-6">Recommended for You</h3>
                    <div className="space-y-6">
                        {recommendations.map((rec, i) => (
                            <div key={i} className="flex items-center space-x-4 group cursor-pointer">
                                <div className="w-10 h-10 bg-brand-beige group-hover:bg-brand-pink/10 rounded-xl flex items-center justify-center text-brand-dark/40 group-hover:text-brand-pink transition-colors">
                                    {rec.icon}
                                </div>
                                <div className="flex-grow">
                                    <p className="text-xs font-bold text-brand-pink uppercase tracking-widest">{rec.type}</p>
                                    <p className="font-bold text-brand-dark group-hover:text-brand-pink transition-colors">{rec.title}</p>
                                </div>
                                <ChevronRight size={16} className="text-brand-dark/20 group-hover:text-brand-pink transition-all" />
                            </div>
                        ))}
                    </div>
                    <button className="w-full mt-8 py-3 bg-brand-beige hover:bg-brand-beige/80 text-brand-dark font-bold rounded-2xl transition-all">
                        View More Insights
                    </button>
                </section>

                <section className="bg-brand-dark text-white p-10 rounded-[3rem] shadow-xl relative overflow-hidden">
                    <div className="absolute -top-10 -right-10 w-32 h-32 bg-brand-pink/20 rounded-full blur-2xl" />
                    <h3 className="text-2xl font-serif font-bold mb-4">Go Premium</h3>
                    <p className="text-white/60 text-sm mb-6 leading-relaxed">Unlock speaking certificates and personalized career coaching.</p>
                    <Link to="/premium" className="block w-full text-center bg-brand-pink py-4 rounded-2xl font-bold shadow-lg hover:shadow-xl transition-all">
                        Upgrade Now
                    </Link>
                </section>
            </div>
        </div>
    </div>
  );
};

export default Dashboard;
