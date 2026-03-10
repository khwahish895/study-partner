import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Users, Lock, Unlock, Plus, Video, MessageSquare, FileText, Timer, X } from 'lucide-react';

const ROOMS = [
  { id: 1, title: 'Calculus Deep Dive', participants: 4, max: 10, status: 'Active', topic: 'Mathematics', isPrivate: false },
  { id: 2, title: 'React Mastery Group', participants: 8, max: 12, status: 'Active', topic: 'Coding', isPrivate: true },
  { id: 3, title: 'Quantum Physics Prep', participants: 2, max: 5, status: 'Starting Soon', topic: 'Physics', isPrivate: false },
  { id: 4, title: 'English Literature', participants: 6, max: 8, status: 'Active', topic: 'Humanities', isPrivate: false },
];

export const Rooms = () => {
  const [selectedRoom, setSelectedRoom] = useState<any>(null);
  const [rooms, setRooms] = useState(ROOMS);
  const [isCreating, setIsCreating] = useState(false);
  const [newRoom, setNewRoom] = useState({ title: '', topic: '', max: 10, isPrivate: false });

  const handleCreateRoom = (e: React.FormEvent) => {
    e.preventDefault();
    const room = {
      id: rooms.length + 1,
      ...newRoom,
      participants: 1,
      status: 'Active'
    };
    setRooms([room, ...rooms]);
    setIsCreating(false);
    setNewRoom({ title: '', topic: '', max: 10, isPrivate: false });
  };

  return (
    <div className="container mx-auto px-6 pt-32 pb-40">
      <div className="flex items-center justify-between mb-12">
        <div>
          <h2 className="text-4xl font-display font-bold mb-2">Study Rooms</h2>
          <p className="text-white/60">Join live collaborative sessions with other students.</p>
        </div>
        <button 
          onClick={() => setIsCreating(true)}
          className="px-6 py-3 rounded-2xl bg-neon-blue text-black font-bold flex items-center gap-2 hover:scale-105 transition-transform"
        >
          <Plus className="w-5 h-5" />
          Create Room
        </button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {rooms.map((room, i) => (
          <motion.div
            key={room.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ scale: 1.02 }}
            onClick={() => setSelectedRoom(room)}
            className="glass-card p-6 cursor-pointer group relative overflow-hidden"
          >
            <div className="flex justify-between items-start mb-6">
              <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                room.status === 'Active' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
              }`}>
                {room.status}
              </div>
              {room.isPrivate ? <Lock className="w-4 h-4 text-white/40" /> : <Unlock className="w-4 h-4 text-neon-blue" />}
            </div>

            <h3 className="text-2xl font-bold mb-2 group-hover:text-neon-blue transition-colors">{room.title}</h3>
            <p className="text-white/40 text-sm mb-6">{room.topic}</p>

            <div className="flex items-center justify-between">
              <div className="flex -space-x-2">
                {[...Array(Math.min(3, room.participants))].map((_, j) => (
                  <img 
                    key={j}
                    src={`https://picsum.photos/seed/user${j+room.id}/40/40`} 
                    className="w-8 h-8 rounded-full border-2 border-dark-bg"
                    alt="User"
                    referrerPolicy="no-referrer"
                  />
                ))}
                {room.participants > 3 && (
                  <div className="w-8 h-8 rounded-full bg-white/10 border-2 border-dark-bg flex items-center justify-center text-[10px] font-bold">
                    +{room.participants - 3}
                  </div>
                )}
                {room.participants === 1 && (
                   <div className="w-8 h-8 rounded-full bg-white/10 border-2 border-dark-bg flex items-center justify-center text-[10px] font-bold">
                    You
                  </div>
                )}
              </div>
              <div className="text-xs text-white/60 font-medium">
                {room.participants}/{room.max} Students
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Create Room Modal */}
      <AnimatePresence>
        {isCreating && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCreating(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="glass-card w-full max-w-md p-8 relative z-10"
            >
              <h3 className="text-2xl font-bold mb-6">Create Study Room</h3>
              <form onSubmit={handleCreateRoom} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-white/40 uppercase mb-2">Room Title</label>
                  <input 
                    required
                    type="text" 
                    value={newRoom.title}
                    onChange={(e) => setNewRoom({...newRoom, title: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-neon-blue/50"
                    placeholder="e.g. Calculus Study Group"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-white/40 uppercase mb-2">Topic</label>
                  <input 
                    required
                    type="text" 
                    value={newRoom.topic}
                    onChange={(e) => setNewRoom({...newRoom, topic: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-neon-blue/50"
                    placeholder="e.g. Mathematics"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-white/40 uppercase mb-2">Max Students</label>
                    <input 
                      type="number" 
                      value={newRoom.max}
                      onChange={(e) => setNewRoom({...newRoom, max: parseInt(e.target.value)})}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-neon-blue/50"
                    />
                  </div>
                  <div className="flex items-end">
                    <label className="flex items-center gap-2 cursor-pointer py-3">
                      <input 
                        type="checkbox" 
                        checked={newRoom.isPrivate}
                        onChange={(e) => setNewRoom({...newRoom, isPrivate: e.target.checked})}
                        className="w-4 h-4 rounded border-white/10 bg-white/5 text-neon-blue focus:ring-neon-blue"
                      />
                      <span className="text-sm font-bold">Private Room</span>
                    </label>
                  </div>
                </div>
                <div className="pt-4 flex gap-4">
                  <button 
                    type="button"
                    onClick={() => setIsCreating(false)}
                    className="flex-1 py-3 glass-card font-bold hover:bg-white/10 transition-colors"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="flex-1 py-3 bg-neon-blue text-black font-bold rounded-xl hover:shadow-[0_0_20px_rgba(0,210,255,0.4)] transition-all"
                  >
                    Create
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Room Modal */}
      <AnimatePresence>
        {selectedRoom && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedRoom(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="glass-card w-full max-w-5xl h-[80vh] relative z-10 flex flex-col overflow-hidden"
            >
              <div className="p-6 border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <h3 className="text-2xl font-bold">{selectedRoom.title}</h3>
                  <span className="px-3 py-1 rounded-full bg-neon-blue/10 text-neon-blue text-xs font-bold">
                    {selectedRoom.topic}
                  </span>
                </div>
                <button 
                  onClick={() => setSelectedRoom(null)}
                  className="p-2 hover:bg-white/10 rounded-xl transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="flex-1 flex overflow-hidden">
                {/* Main Content */}
                <div className="flex-1 p-6 grid grid-cols-2 gap-6 overflow-y-auto">
                  <div className="glass-card aspect-video flex flex-col items-center justify-center gap-4 bg-black/40">
                    <Video className="w-12 h-12 text-white/20" />
                    <p className="text-white/40 font-medium">Camera is off</p>
                  </div>
                  <div className="glass-card aspect-video flex flex-col items-center justify-center gap-4 bg-black/40">
                    <Video className="w-12 h-12 text-white/20" />
                    <p className="text-white/40 font-medium">Waiting for others...</p>
                  </div>
                  <div className="col-span-2 glass-card p-6 min-h-[300px]">
                    <div className="flex items-center gap-2 mb-4 border-b border-white/10 pb-4">
                      <FileText className="w-5 h-5 text-neon-blue" />
                      <h4 className="font-bold">Shared Notes</h4>
                    </div>
                    <p className="text-white/40 italic">Start typing to collaborate...</p>
                  </div>
                </div>

                {/* Sidebar */}
                <div className="w-80 border-l border-white/10 flex flex-col">
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center gap-2 mb-6">
                      <MessageSquare className="w-5 h-5 text-electric-purple" />
                      <h4 className="font-bold">Room Chat</h4>
                    </div>
                    <div className="flex-1 space-y-4">
                      <div className="text-xs text-white/40 text-center py-4">Welcome to the room!</div>
                    </div>
                    <div className="mt-4">
                      <input 
                        type="text" 
                        placeholder="Type a message..."
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm outline-none focus:border-neon-blue/50"
                      />
                    </div>
                  </div>
                  <div className="p-6 border-t border-white/10 bg-white/5">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <Timer className="w-5 h-5 text-neon-blue" />
                        <span className="font-bold">Pomodoro</span>
                      </div>
                      <span className="text-neon-blue font-mono">25:00</span>
                    </div>
                    <button className="w-full py-2 bg-neon-blue text-black font-bold rounded-xl text-sm">
                      Start Focus
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
