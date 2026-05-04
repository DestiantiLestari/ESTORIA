import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Play, Lock, CheckCircle, Clock, BookOpen, ChevronLeft, X, Book } from 'lucide-react';
import { lessonMaterials } from '../data/lessons';

const LanguageLessons = () => {
  const { languageId } = useParams();
  
  const languages: Record<string, any> = {
    jp: { name: 'Japanese', flag: '🇯🇵', color: 'bg-red-50' },
    kr: { name: 'Korean', flag: '🇰🇷', color: 'bg-blue-50' },
    zh: { name: 'Simplified Mandarin', flag: '🇨🇳', color: 'bg-yellow-50' },
    zt: { name: 'Traditional Mandarin', flag: '🇹🇼', color: 'bg-emerald-50' },
    ca: { name: 'Cantonese', flag: '🇭🇰', color: 'bg-indigo-50' },
  };

  const currentLang = languages[languageId || 'jp'];
  const [selectedLesson, setSelectedLesson] = React.useState<any>(null);

  const renderLessonContent = (lesson: any) => {
    const material = lessonMaterials[lesson.contentKey] || { 
        title: lesson.title, 
        content: `<p class="italic text-brand-dark/50">This lesson content is currently being curated by our native experts. Check back soon for the full interactive module!</p>` 
    };

    return (
        <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-brand-dark/40 backdrop-blur-sm"
        >
            <div className="bg-brand-cream w-full max-w-4xl h-[90vh] rounded-[3rem] shadow-2xl flex flex-col relative overflow-hidden">
                <div className="p-8 border-b border-brand-pink/20 flex justify-between items-center bg-brand-white">
                    <div className="flex items-center space-x-3">
                        <Book className="text-brand-pink" size={24} />
                        <div>
                            <p className="text-[10px] font-black uppercase tracking-widest text-brand-pink">{currentLang.name} Course</p>
                            <h2 className="font-serif font-bold text-xl text-brand-dark">{material.title}</h2>
                        </div>
                    </div>
                    <button 
                        onClick={() => setSelectedLesson(null)}
                        className="p-2 hover:bg-brand-beige rounded-2xl transition-colors"
                    >
                        <X size={24} />
                    </button>
                </div>
                
                <div className="flex-grow overflow-y-auto p-12 md:p-20">
                    <div 
                        className="prose prose-brand-dark max-w-none 
                                   prose-h2:font-serif prose-h2:text-3xl prose-h2:mb-6
                                   prose-p:text-lg prose-p:text-brand-dark/70 prose-p:leading-relaxed
                                   prose-h3:font-serif prose-h3:text-2xl prose-h3:mt-12 prose-h3:mb-4 prose-h3:text-brand-pink"
                        dangerouslySetInnerHTML={{ __html: material.content }} 
                    />
                </div>

                <div className="p-8 border-t border-brand-pink/10 bg-brand-beige/20 text-center">
                    <button 
                        onClick={() => setSelectedLesson(null)}
                        className="px-12 py-4 bg-brand-dark text-white rounded-2xl font-bold hover:shadow-xl transition-all"
                    >
                        Mark as Completed
                    </button>
                </div>
            </div>
        </motion.div>
    );
  };

  const modules = [
    { title: 'Foundations', lessons: [
        { id: 'math-basic', title: 'Characters & Phonetics', duration: '15m', completed: true, premium: false, contentKey: `${languageId}-basics` },
        { id: 'math-greet', title: 'Basic Greetings', duration: '10m', completed: true, premium: false },
        { id: 'math-num', title: 'Numbers & Time', duration: '20m', completed: false, premium: false },
    ]},
    { title: 'Daily Life', lessons: [
        { title: 'Ordering in a Restaurant', duration: '25m', completed: false, premium: false },
        { title: 'Asking for Directions', duration: '15m', completed: false, premium: true },
        { title: 'Shopping Essentials', duration: '30m', completed: false, premium: true },
    ]},
    { title: 'Business & Etiquette', lessons: [
        { title: 'Formal Introductions', duration: '40m', completed: false, premium: true },
        { title: 'Email Writing', duration: '45m', completed: false, premium: true },
    ]},
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
        {selectedLesson && renderLessonContent(selectedLesson)}
        <Link to="/" className="inline-flex items-center text-brand-dark/40 hover:text-brand-pink transition-colors mb-8 font-bold uppercase tracking-tighter text-sm">
            <ChevronLeft size={16} className="mr-1" /> Back to Explore
        </Link>

        <header className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
            <div>
                <div className="flex items-center space-x-4 mb-4">
                    <span className="text-5xl">{currentLang.flag}</span>
                    <h1 className="text-5xl font-serif font-bold text-brand-dark">{currentLang.name}</h1>
                </div>
                <p className="text-xl text-brand-dark/50 italic max-w-xl">
                    Master {currentLang.name} from zero to fluency with our structured, immersive learning path.
                </p>
            </div>
            <div className="flex space-x-6">
                <div className="text-center bg-brand-white px-6 py-4 rounded-3xl shadow-sm border border-brand-pink/10">
                    <p className="text-2xl font-serif font-bold text-brand-dark">24</p>
                    <p className="text-[10px] text-brand-dark/70 uppercase font-black tracking-widest">Lessons</p>
                </div>
                <div className="text-center bg-brand-white px-6 py-4 rounded-3xl shadow-sm border border-brand-pink/10">
                    <p className="text-2xl font-serif font-bold text-brand-dark">12h</p>
                    <p className="text-[10px] text-brand-dark/70 uppercase font-black tracking-widest">Total Time</p>
                </div>
            </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-12">
                {modules.map((module, idx) => (
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        key={idx} 
                        className="space-y-4"
                    >
                        <h2 className="text-2xl font-serif font-bold text-brand-dark ml-2 flex items-center">
                            <BookOpen size={20} className="mr-3 text-brand-pink" /> {module.title}
                        </h2>
                        <div className="bg-brand-white rounded-[2.5rem] shadow-sm border border-brand-pink/10 overflow-hidden">
                            {module.lessons.map((lesson, lIdx) => (
                                <div 
                                    key={lIdx} 
                                    onClick={() => !lesson.premium && setSelectedLesson(lesson)}
                                    className={`p-6 flex items-center justify-between group border-b border-brand-pink/5 last:border-b-0 hover:bg-brand-beige/20 transition-colors cursor-pointer ${lesson.premium ? 'opacity-70 cursor-not-allowed' : ''}`}
                                >
                                    <div className="flex items-center space-x-6">
                                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors shadow-sm ${lesson.completed ? 'bg-green-100 text-green-600' : 'bg-brand-beige text-brand-dark/40'}`}>
                                            {lesson.completed ? <CheckCircle size={24} /> : <Play size={20} fill="currentColor" />}
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-lg text-brand-dark group-hover:text-brand-pink transition-colors">{lesson.title}</h4>
                                            <div className="flex items-center space-x-3 mt-1">
                                                <span className="flex items-center text-[10px] font-bold text-brand-dark/70 uppercase">
                                                    <Clock size={12} className="mr-1" /> {lesson.duration}
                                                </span>
                                                {lesson.premium && (
                                                    <span className="bg-brand-pink/10 text-brand-pink text-[9px] px-2 py-0.5 rounded-full font-black tracking-widest uppercase">Premium</span>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                    {lesson.premium ? (
                                        <Lock size={20} className="text-brand-dark/20" />
                                    ) : (
                                        <button className="text-brand-pink font-bold text-sm tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">START</button>
                                    )}
                                </div>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="space-y-8">
                <div className="bg-brand-white p-10 rounded-[3rem] shadow-sm border border-brand-pink/10">
                    <h3 className="text-xl font-serif font-bold text-brand-dark mb-6">Course Material</h3>
                    <div className="space-y-4 mb-8">
                        {['Vocabulary List', 'Culture Notes PDF', 'Practice Audio Clips'].map((item, i) => (
                            <div key={i} className="flex items-center justify-between p-4 bg-brand-beige/30 rounded-2xl cursor-pointer hover:bg-brand-beige/50 transition-colors">
                                <span className="text-sm font-medium text-brand-dark/70">{item}</span>
                                <Play size={14} className="text-brand-pink/40" />
                            </div>
                        ))}
                    </div>
                    <button className="w-full py-4 bg-brand-pink text-white rounded-2xl font-bold shadow-md hover:shadow-lg transition-all">
                        Download All
                    </button>
                </div>

                <div className="bg-brand-beige p-10 rounded-[3rem] relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-brand-pink/20 rounded-full blur-xl animate-pulse" />
                    <h3 className="text-xl font-serif font-bold text-brand-dark mb-4">Certification</h3>
                    <p className="text-brand-dark/60 text-sm leading-relaxed mb-6 italic">
                        Complete this course and pass the final exam to earn a verified Eastoria Proficiency Certificate.
                    </p>
                    <div className="w-full aspect-[4/3] bg-white/50 border-2 border-dashed border-brand-pink/30 rounded-2xl flex items-center justify-center">
                        <Lock className="text-brand-pink/30" size={32} />
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
};

export default LanguageLessons;
