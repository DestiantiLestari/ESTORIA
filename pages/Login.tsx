import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Mail, Lock, ArrowRight, Globe } from 'lucide-react';

const Login = ({ setIsAuthenticated }: { setIsAuthenticated: (val: boolean) => void }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple demo logic
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('userEmail', email);
    setIsAuthenticated(true);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-[calc(100-80px)] flex items-center justify-center p-4 py-20 bg-brand-cream relative overflow-hidden">
        {/* Background shapes */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-pink/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl opacity-50" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-beige rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl opacity-50" />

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
                    <h1 className="text-3xl font-serif font-bold text-brand-dark mb-2">Welcome Back</h1>
                    <p className="text-brand-dark/50 text-sm">Sign in to continue your journey</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-6">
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
                        <div className="flex justify-between items-center ml-1">
                            <label className="text-xs font-bold uppercase tracking-widest text-brand-dark/70">Password</label>
                            <a href="#" className="text-xs text-brand-pink hover:underline font-bold">Forgot?</a>
                        </div>
                        <div className="relative">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-dark/50" size={18} />
                            <input 
                                type="password" 
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full pl-12 pr-4 py-4 bg-brand-beige/30 border border-brand-pink/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-pink/20 transition-all"
                                placeholder="••••••••"
                            />
                        </div>
                    </div>

                    <button 
                        type="submit" 
                        className="w-full bg-brand-pink text-white py-4 rounded-2xl font-bold shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all flex items-center justify-center group"
                    >
                        Sign In <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
                    </button>
                </form>

                <div className="mt-8 text-center text-sm text-brand-dark/60">
                    New to Eastoria? <Link to="/register" className="text-brand-pink font-bold hover:underline">Create an account</Link>
                </div>
            </div>
        </motion.div>
    </div>
  );
};

export default Login;
