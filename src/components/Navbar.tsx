import React from 'react';
import { motion } from 'motion/react';
import { Search, Users, LayoutDashboard, MessageSquare, Timer, User, Globe } from 'lucide-react';

interface NavbarProps {
  activePage: string;
  setActivePage: (page: string) => void;
}

export const Navbar = ({ activePage, setActivePage }: NavbarProps) => {
  const navItems = [
    { id: 'home', icon: Globe, label: 'Home' },
    { id: 'matching', icon: Search, label: 'Find Partner' },
    { id: 'rooms', icon: Users, label: 'Study Rooms' },
    { id: 'focus', icon: Timer, label: 'Focus' },
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'chat', icon: MessageSquare, label: 'Chat' },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  return (
    <nav className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50">
      <motion.div 
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="glass-card px-6 py-3 flex items-center gap-2"
      >
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActivePage(item.id)}
            className={`relative p-3 rounded-xl transition-all duration-300 group ${
              activePage === item.id ? 'text-neon-blue' : 'text-white/60 hover:text-white'
            }`}
          >
            <item.icon className="w-6 h-6" />
            
            {activePage === item.id && (
              <motion.div
                layoutId="nav-active"
                className="absolute inset-0 bg-neon-blue/10 rounded-xl border border-neon-blue/20 -z-10"
                transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
              />
            )}
            
            <span className="absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 bg-black/80 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
              {item.label}
            </span>
          </button>
        ))}
      </motion.div>
    </nav>
  );
};
