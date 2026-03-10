import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Filter, Star, Clock, Zap, MessageSquare, UserPlus } from 'lucide-react';

const PARTNERS = [
  {
    id: 1,
    name: 'Alex Chen',
    avatar: 'https://picsum.photos/seed/alex/100/100',
    subjects: ['Advanced Calculus', 'Physics'],
    goal: 'Exam Prep',
    level: 'Expert',
    schedule: 'Evenings',
    compatibility: 98,
  },
  {
    id: 2,
    name: 'Sarah Miller',
    avatar: 'https://picsum.photos/seed/sarah/100/100',
    subjects: ['React Native', 'UI/UX Design'],
    goal: 'Project Collaboration',
    level: 'Intermediate',
    schedule: 'Weekends',
    compatibility: 92,
  },
  {
    id: 3,
    name: 'James Wilson',
    avatar: 'https://picsum.photos/seed/james/100/100',
    subjects: ['Machine Learning', 'Python'],
    goal: 'Skill Building',
    level: 'Advanced',
    schedule: 'Mornings',
    compatibility: 88,
  },
  {
    id: 4,
    name: 'Elena Rodriguez',
    avatar: 'https://picsum.photos/seed/elena/100/100',
    subjects: ['Organic Chemistry', 'Biology'],
    goal: 'Homework Help',
    level: 'Beginner',
    schedule: 'Flexible',
    compatibility: 85,
  },
];

export const Matching = ({ onChat }: { onChat: (partnerId: number) => void }) => {
  const [search, setSearch] = useState('');

  return (
    <div className="container mx-auto px-6 pt-32 pb-40">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <h2 className="text-4xl font-display font-bold mb-2">Partner Discovery</h2>
          <p className="text-white/60">Find study partners tailored to your needs.</p>
        </div>
        
        <div className="flex gap-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
            <input
              type="text"
              placeholder="Search subjects..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="glass-card pl-12 pr-6 py-3 bg-white/5 border-white/10 focus:border-neon-blue/50 outline-none w-full md:w-64"
            />
          </div>
          <button className="glass-card p-3 hover:bg-white/10 transition-colors">
            <Filter className="w-6 h-6" />
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {PARTNERS.map((partner, i) => (
          <motion.div
            key={partner.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -10 }}
            className="glass-card p-6 group relative overflow-hidden"
          >
            {/* Hover Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            
            <div className="relative z-10">
              <div className="flex items-start justify-between mb-4">
                <div className="relative">
                  <img 
                    src={partner.avatar} 
                    alt={partner.name} 
                    className="w-16 h-16 rounded-2xl object-cover border-2 border-white/10"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute -bottom-2 -right-2 bg-neon-blue text-black text-[10px] font-bold px-2 py-1 rounded-lg">
                    {partner.compatibility}% Match
                  </div>
                </div>
                <button className="p-2 glass-card hover:bg-neon-blue hover:text-black transition-colors">
                  <UserPlus className="w-5 h-5" />
                </button>
              </div>

              <h3 className="text-xl font-bold mb-1">{partner.name}</h3>
              <p className="text-white/40 text-sm mb-4">{partner.goal}</p>

              <div className="flex flex-wrap gap-2 mb-6">
                {partner.subjects.map((s) => (
                  <span key={s} className="text-[10px] px-2 py-1 rounded-md bg-white/5 border border-white/10">
                    {s}
                  </span>
                ))}
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-2 text-xs text-white/60">
                  <Star className="w-4 h-4 text-neon-blue" />
                  {partner.level} Level
                </div>
                <div className="flex items-center gap-2 text-xs text-white/60">
                  <Clock className="w-4 h-4 text-electric-purple" />
                  {partner.schedule}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button className="py-2.5 rounded-xl glass-card text-xs font-bold hover:bg-white/10 transition-colors">
                  View Profile
                </button>
                <button 
                  onClick={() => onChat(partner.id)}
                  className="py-2.5 rounded-xl bg-neon-blue text-black text-xs font-bold flex items-center justify-center gap-2 hover:shadow-[0_0_20px_rgba(0,210,255,0.4)] transition-shadow"
                >
                  <MessageSquare className="w-4 h-4" />
                  Chat
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
