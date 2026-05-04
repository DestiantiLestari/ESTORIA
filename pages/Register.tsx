import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Mail, Lock, User, ArrowRight, Globe } from 'lucide-react';

const Register = ({ setIsAuthenticated }: { setIsAuthenticated: (val: boolean) => void }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [targetLanguage, setTargetLanguage] = useState('jp');
  const navigate = useNavigate();

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('userName', name);
    localStorage.setItem('userEmail', email);
    localStorage.setItem('targetLanguage', targetLanguage);
    setIsAuthenticated(true);
    navigate('/dashboard');
  };

  const languages = [
    { id: 'jp', name: 'Japanese 🇯🇵' },
    { id: 'kr', name: 'Korean 🇰🇷' },
    { id: 'zh', name: 'Simplified Mandarin 🇨🇳' },
    { id: 'zt', name: 'Traditional Mandarin 🇹🇼' },
    { id: 'ca', name: 'Cantonese 🇭🇰' },
  ];

  return (
    <div className="min-h-[calc(100-80px)] flex items-center justify-center p-4 py-20 bg-brand-cream relative overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-brand-soft-pink/20 rounded-full -translate-y-1/2 -translate-x-1/2 blur-3xl opacity-50" />
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-brand-beige rounded-full translate-y-1/2 translate-x-1/2 blur-2xl opacity-50" />

        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-md"
        >
            <div className="bg-brand-white p-10 md:p-12 rounded-[3rem] shadow-xl border border-brand-pink/10 relative z-10">
                <div className="flex flex-col items-center mb-10 text-center">
                    <div className="w-16 h-16 bg-brand-pink rounded-2xl flex items-center justify-center mb-6 shadow-md">
                        <Globe className="text-white w-8 h-8" />
                    </div>
                    <h1 className="text-3xl font-serif font-bold text-brand-dark mb-2">Create Account</h1>
                    <p className="text-brand-dark/50 text-sm">Join the Eastoria community today</p>
                </div>

                <form onSubmit={handleRegister} className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-brand-dark/70 ml-1">Full Name</label>
                        <div className="relative">
                            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-dark/50" size={18} />
                            <input 
                                type="text" 
                                required
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full pl-12 pr-4 py-4 bg-brand-beige/30 border border-brand-pink/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-pink/20 transition-all"
                                placeholder="John Doe"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-brand-dark/70 ml-1">Email Address</label>
                        <div className="relative">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-dark/50" size={18} />
                            <input 
                                type="email" 
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full pl-12 pr-4 py-4 bg-brand-beige/30 border border-brand-pink/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-pink/20 transition-all"
                                placeholder="name@example.com"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-brand-dark/70 ml-1">I want to learn</label>
                        <div className="relative">
                            <Globe className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-dark/50" size={18} />
                            <select 
                                value={targetLanguage}
                                onChange={(e) => setTargetLanguage(e.target.value)}
                                className="w-full pl-12 pr-4 py-4 bg-brand-beige/30 border border-brand-pink/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-pink/20 transition-all appearance-none cursor-pointer"
                            >
                                {languages.map((lang) => (
                                    <option key={lang.id} value={lang.id}>{lang.name}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-brand-dark/70 ml-1">Password</label>
                        <div className="relative">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-dark/50" size={18} />
                            <input 
                                type="password" 
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full pl-12 pr-4 py-4 bg-brand-beige/30 border border-brand-pink/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-pink/20 transition-all"
                                placeholder="Minimum 8 characters"
                            />
                        </div>
                    </div>

                    <button 
                        type="submit" 
                        className="w-full bg-brand-pink text-white py-4 rounded-2xl font-bold shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all flex items-center justify-center group"
                    >
                        Get Started <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
                    </button>
                    
                    <p className="text-[10px] text-center text-brand-dark/60 px-4">
                        By signing up, you agree to our Terms of Service and Privacy Policy.
                    </p>
                </form>

                <div className="mt-8 text-center text-sm text-brand-dark/60">
                    Already have an account? <Link to="/login" className="text-brand-pink font-bold hover:underline">Sign In</Link>
                </div>
            </div>
        </motion.div>
    </div>
  );
};

export default Register;
