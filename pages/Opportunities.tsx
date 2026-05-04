import React from 'react';
import { motion } from 'motion/react';
import { Search, GraduationCap, Briefcase, MapPin, Globe, ExternalLink, Filter } from 'lucide-react';

const OpportunityCard = ({ title, organization, location, type, deadline, description }: any) => (
    <motion.div 
        whileHover={{ x: 5 }}
        className="bg-brand-white p-8 rounded-[2.5rem] shadow-sm border border-brand-pink/10 flex flex-col md:flex-row gap-8 items-start hover:shadow-md transition-all"
    >
        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 shadow-sm ${type === 'Scholarship' ? 'bg-orange-50 text-orange-400' : 'bg-blue-50 text-blue-400'}`}>
            {type === 'Scholarship' ? <GraduationCap size={32} /> : <Briefcase size={32} />}
        </div>
        <div className="flex-grow">
            <div className="flex flex-wrap gap-2 mb-3">
                <span className={`text-[10px] font-black tracking-widest px-3 py-1 rounded-full uppercase ${type === 'Scholarship' ? 'bg-orange-100 text-orange-600' : 'bg-blue-100 text-blue-600'}`}>
                    {type}
                </span>
                <span className="bg-brand-beige text-brand-dark/70 text-[10px] font-black tracking-widest px-3 py-1 rounded-full uppercase">
                    Deadline: {deadline}
                </span>
            </div>
            <h3 className="text-2xl font-serif font-bold text-brand-dark mb-2">{title}</h3>
            <div className="flex items-center space-x-4 text-sm text-brand-dark/50 mb-6 italic">
                <span className="flex items-center"><Globe size={14} className="mr-1.5" /> {organization}</span>
                <span className="flex items-center"><MapPin size={14} className="mr-1.5" /> {location}</span>
            </div>
            <p className="text-brand-dark/60 text-sm leading-relaxed mb-6 max-w-2xl">{description}</p>
            <button className="inline-flex items-center text-brand-pink font-bold hover:underline">
                View Details & Apply <ExternalLink size={16} className="ml-2" />
            </button>
        </div>
    </motion.div>
);

const Opportunities = () => {
  const items = [
    {
        title: 'MEXT Scholarship 2025',
        organization: 'Japanese Ministry of Education',
        location: 'Tokyo, Japan',
        type: 'Scholarship',
        deadline: 'Sept 15, 2024',
        description: 'Full tuition coverage, travel expenses, and monthly stipend for undergraduate and graduate studies in Japan. All fields of study are eligible.'
    },
    {
        title: 'Senior Software Engineer (Backend)',
        organization: 'Coupang Global',
        location: 'Seoul, South Korea',
        type: 'Job',
        deadline: 'Ongoing',
        description: 'Join South Korea\'s largest e-commerce platform. High priority for English speakers with basic Korean knowledge (TOPIK 2+ preferred).'
    },
    {
        title: 'GKS (Global Korea Scholarship)',
        organization: 'NIIED Korea',
        location: 'Republic of Korea',
        type: 'Scholarship',
        deadline: 'Oct 30, 2024',
        description: 'Government scholarship designed for international students to conduct research or higher education studies in Korean universities.'
    },
    {
        title: 'English Education Specialist',
        organization: 'Interac Japan',
        location: 'Various Locations, Japan',
        type: 'Job',
        deadline: 'Jan 2025',
        description: 'Teach English in Japanese public schools. Visa sponsorship provided. Perfect for new graduates looking for cultural immersion.'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
        <header className="mb-16 text-center max-w-3xl mx-auto">
            <h1 className="text-5xl font-serif font-bold text-brand-dark mb-6">Global Opportunities</h1>
            <p className="text-xl text-brand-dark/50 italic mb-10">
                The bridge between your dreams and a real career abroad. Curated list of high-quality scholarships and professional placements.
            </p>
            <div className="relative max-w-xl mx-auto">
                <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-brand-dark/30" size={20} />
                <input 
                    type="text" 
                    placeholder="Search countries, roles, or universities..." 
                    className="w-full pl-16 pr-24 py-5 bg-brand-white border border-brand-pink/10 rounded-full shadow-lg focus:outline-none focus:ring-4 focus:ring-brand-pink/10 transition-all font-medium"
                />
                <button className="absolute right-3 top-1/2 -translate-y-1/2 bg-brand-pink text-white p-3 rounded-full shadow-md">
                    <Filter size={18} />
                </button>
            </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
            {/* Filters Sidebar */}
            <div className="lg:col-span-1 space-y-10">
                <section className="bg-brand-white p-8 rounded-[3rem] border border-brand-pink/10 shadow-sm">
                    <h4 className="text-sm font-bold text-brand-dark/60 uppercase tracking-widest mb-6">Study Resources</h4>
                    <ul className="space-y-4">
                        {[
                            { name: 'MEXT Application Guide', size: '2.4 MB' },
                            { name: 'Korean Student Visa PDF', size: '1.2 MB' },
                            { name: 'Interview Tips: Japan', size: '800 KB' },
                        ].map((res, i) => (
                            <li key={i} className="flex flex-col group cursor-pointer">
                                <span className="text-sm font-bold text-brand-dark group-hover:text-brand-pink transition-colors">{res.name}</span>
                                <span className="text-[10px] text-brand-dark/60 font-black uppercase tracking-widest">{res.size}</span>
                            </li>
                        ))}
                    </ul>
                </section>

                <section>
                    <h4 className="text-sm font-bold text-brand-dark/40 uppercase tracking-widest mb-6">Categories</h4>
                    <div className="space-y-3">
                        {['All Opportunities', 'Scholarships', 'Jobs', 'Internships', 'Volunteer'].map((cat, i) => (
                            <label key={i} className="flex items-center space-x-3 cursor-pointer group">
                                <div className={`w-5 h-5 rounded-md border-2 border-brand-pink/20 group-hover:border-brand-pink transition-colors flex items-center justify-center ${i === 0 ? 'bg-brand-pink border-brand-pink' : ''}`}>
                                    {i === 0 && <div className="w-2 h-2 bg-white rounded-full" />}
                                </div>
                                <span className={`text-sm font-medium ${i === 0 ? 'text-brand-dark' : 'text-brand-dark/60'} group-hover:text-brand-dark`}>{cat}</span>
                            </label>
                        ))}
                    </div>
                </section>

                <section>
                    <h4 className="text-sm font-bold text-brand-dark/40 uppercase tracking-widest mb-6">Region</h4>
                    <div className="space-y-3">
                        {['Japan', 'South Korea', 'China', 'Taiwan', 'Hong Kong', 'Macau'].map((reg, i) => (
                            <label key={i} className="flex items-center space-x-3 cursor-pointer group">
                                <div className="w-5 h-5 rounded-md border-2 border-brand-pink/20 group-hover:border-brand-pink transition-colors" />
                                <span className="text-sm font-medium text-brand-dark/60 group-hover:text-brand-dark">{reg}</span>
                            </label>
                        ))}
                    </div>
                </section>

                <div className="bg-brand-pink text-white p-8 rounded-[3rem] shadow-xl text-center relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-full h-full bg-brand-dark opacity-0 group-hover:opacity-10 transition-opacity" />
                    <h5 className="font-serif font-bold text-xl mb-3">Newsletter</h5>
                    <p className="text-xs text-brand-white/80 mb-6 leading-relaxed">Weekly roundup of the best Asian opportunities directly to your inbox.</p>
                    <input type="email" placeholder="Your email" className="w-full px-4 py-3 rounded-2xl bg-white/20 border border-white/30 placeholder:text-white/60 text-sm mb-4 outline-none" />
                    <button className="w-full bg-brand-white text-brand-pink py-3 rounded-2xl font-bold text-sm shadow-md">Subscribe</button>
                </div>
            </div>

            {/* List */}
            <div className="lg:col-span-3 space-y-6">
                <div className="flex justify-between items-center px-4 mb-4">
                    <p className="text-sm text-brand-dark/40 font-bold uppercase tracking-widest">Showing 24 Results</p>
                    <select className="bg-transparent text-sm font-bold text-brand-dark outline-none cursor-pointer">
                        <option>Newest First</option>
                        <option>Deadline Closest</option>
                        <option>Recommended</option>
                    </select>
                </div>
                {items.map((item, i) => (
                    <OpportunityCard key={i} {...item} />
                ))}
                
                <button className="w-full py-6 mt-8 border-2 border-dashed border-brand-pink/20 rounded-[2.5rem] text-brand-dark/40 font-bold hover:border-brand-pink/40 hover:text-brand-pink transition-all">
                    Load More Opportunities
                </button>
            </div>
        </div>
    </div>
  );
};

export default Opportunities;
