import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Background3D } from './components/Background3D';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Matching } from './components/Matching';
import { Rooms } from './components/Rooms';
import { Focus } from './components/Focus';
import { Dashboard } from './components/Dashboard';
import { Chat } from './components/Chat';
import { Profile } from './components/Profile';

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [selectedChatId, setSelectedChatId] = useState<number | undefined>(undefined);

  const handleChatNavigation = (partnerId: number) => {
    setSelectedChatId(partnerId);
    setActivePage('chat');
  };

  const renderPage = () => {
    switch (activePage) {
      case 'home':
        return <Hero onFindPartner={() => setActivePage('matching')} />;
      case 'matching':
        return <Matching onChat={handleChatNavigation} />;
      case 'rooms':
        return <Rooms />;
      case 'focus':
        return <Focus />;
      case 'dashboard':
        return <Dashboard />;
      case 'chat':
        return <Chat initialChatId={selectedChatId} />;
      case 'profile':
        return <Profile />;
      default:
        return <Hero onFindPartner={() => setActivePage('matching')} />;
    }
  };

  return (
    <div className="relative min-h-screen">
      <Background3D />
      
      <Navbar activePage={activePage} setActivePage={setActivePage} />

      <main className="relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Futuristic Overlay Effects */}
      <div className="fixed inset-0 pointer-events-none z-50">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(0,210,255,0.05),transparent_50%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_80%,rgba(5,5,5,0.8))]" />
      </div>
    </div>
  );
}
