import React, { useState } from 'react';
import { motion } from 'motion/react';
import { User, Mail, MapPin, Calendar, Award, Book, Clock, Settings, Edit3, ChevronRight } from 'lucide-react';

export const Profile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [user, setUser] = useState({
    name: 'Khwahish Singh',
    role: 'Computer Science Student',
    email: 'khwahish@example.com',
    location: 'San Francisco, CA',
    joined: 'March 2024',
    partners: 124,
    rooms: 42,
    hours: 850
  });

  const handleSave = () => {
    setIsEditing(false);
  };

  return (
    <div className="container mx-auto px-6 pt-32 pb-40">
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left Column - Info */}
        <div className="space-y-8">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-card p-8 text-center"
          >
            <div className="relative inline-block mb-6">
              <img 
                src="https://picsum.photos/seed/me/150/150" 
                className="w-32 h-32 rounded-3xl object-cover border-4 border-white/10"
                alt="Profile"
                referrerPolicy="no-referrer"
              />
              <button 
                onClick={() => setIsEditing(!isEditing)}
                className="absolute -bottom-2 -right-2 p-2 bg-neon-blue text-black rounded-xl shadow-lg hover:scale-110 transition-transform"
              >
                <Edit3 className="w-4 h-4" />
              </button>
            </div>

            {isEditing ? (
              <div className="space-y-4 mb-6">
                <input 
                  type="text" 
                  value={user.name}
                  onChange={(e) => setUser({...user, name: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-center font-bold outline-none focus:border-neon-blue/50"
                />
                <input 
                  type="text" 
                  value={user.role}
                  onChange={(e) => setUser({...user, role: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-center text-sm text-neon-blue outline-none focus:border-neon-blue/50"
                />
              </div>
            ) : (
              <>
                <h2 className="text-2xl font-bold mb-1">{user.name}</h2>
                <p className="text-neon-blue text-sm font-bold mb-6">{user.role}</p>
              </>
            )}
            
            <div className="flex justify-center gap-4 mb-8">
              <div className="text-center">
                <div className="text-xl font-bold">{user.partners}</div>
                <div className="text-[10px] text-white/40 uppercase font-bold">Partners</div>
              </div>
              <div className="w-px h-8 bg-white/10" />
              <div className="text-center">
                <div className="text-xl font-bold">{user.rooms}</div>
                <div className="text-[10px] text-white/40 uppercase font-bold">Rooms</div>
              </div>
              <div className="w-px h-8 bg-white/10" />
              <div className="text-center">
                <div className="text-xl font-bold">{user.hours}</div>
                <div className="text-[10px] text-white/40 uppercase font-bold">Hours</div>
              </div>
            </div>

            {isEditing ? (
              <button 
                onClick={handleSave}
                className="w-full py-3 bg-neon-blue text-black rounded-2xl text-sm font-bold hover:shadow-[0_0_20px_rgba(0,210,255,0.4)] transition-all"
              >
                Save Changes
              </button>
            ) : (
              <button className="w-full py-3 bg-white/5 border border-white/10 rounded-2xl text-sm font-bold hover:bg-white/10 transition-colors flex items-center justify-center gap-2">
                <Settings className="w-4 h-4" />
                Account Settings
              </button>
            )}
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-card p-8"
          >
            <h3 className="font-bold mb-6">About Me</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-sm text-white/60">
                <Mail className="w-4 h-4 text-neon-blue" />
                {isEditing ? (
                  <input 
                    type="email" 
                    value={user.email}
                    onChange={(e) => setUser({...user, email: e.target.value})}
                    className="bg-transparent border-b border-white/10 outline-none focus:border-neon-blue/50 flex-1"
                  />
                ) : user.email}
              </div>
              <div className="flex items-center gap-3 text-sm text-white/60">
                <MapPin className="w-4 h-4 text-neon-blue" />
                {isEditing ? (
                  <input 
                    type="text" 
                    value={user.location}
                    onChange={(e) => setUser({...user, location: e.target.value})}
                    className="bg-transparent border-b border-white/10 outline-none focus:border-neon-blue/50 flex-1"
                  />
                ) : user.location}
              </div>
              <div className="flex items-center gap-3 text-sm text-white/60">
                <Calendar className="w-4 h-4 text-neon-blue" />
                Joined {user.joined}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Column - Stats & History */}
        <div className="lg:col-span-2 space-y-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-8"
          >
            <h3 className="text-xl font-bold mb-8">Learning Stats</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-white/60">Mathematics</span>
                    <span className="text-neon-blue">85%</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: '85%' }}
                      className="h-full bg-neon-blue"
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-white/60">Computer Science</span>
                    <span className="text-electric-purple">92%</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: '92%' }}
                      className="h-full bg-electric-purple"
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-white/60">Physics</span>
                    <span className="text-cyan-glow">64%</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: '64%' }}
                      className="h-full bg-cyan-glow"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="glass-card p-4 bg-neon-blue/5 border-neon-blue/20">
                  <Award className="w-6 h-6 text-neon-blue mb-2" />
                  <div className="text-lg font-bold">Gold</div>
                  <div className="text-[10px] text-white/40 uppercase font-bold">Rank</div>
                </div>
                <div className="glass-card p-4 bg-electric-purple/5 border-electric-purple/20">
                  <Book className="w-6 h-6 text-electric-purple mb-2" />
                  <div className="text-lg font-bold">12</div>
                  <div className="text-[10px] text-white/40 uppercase font-bold">Courses</div>
                </div>
                <div className="glass-card p-4 bg-cyan-glow/5 border-cyan-glow/20">
                  <Clock className="w-6 h-6 text-cyan-glow mb-2" />
                  <div className="text-lg font-bold">4.8</div>
                  <div className="text-[10px] text-white/40 uppercase font-bold">Avg/Day</div>
                </div>
                <div className="glass-card p-4 bg-white/5 border-white/10">
                  <User className="w-6 h-6 text-white/40 mb-2" />
                  <div className="text-lg font-bold">Top 5%</div>
                  <div className="text-[10px] text-white/40 uppercase font-bold">Global</div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-card p-8"
          >
            <h3 className="text-xl font-bold mb-6">Recent Activity</h3>
            <div className="space-y-4">
              {[
                { type: 'Session', title: 'Calculus Study with Alex', time: '2 hours ago', icon: Clock },
                { type: 'Room', title: 'Joined React Mastery Group', time: '5 hours ago', icon: Book },
                { type: 'Achievement', title: 'Unlocked Focus Master Badge', time: 'Yesterday', icon: Award },
              ].map((act, i) => (
                <div key={i} className="flex items-center justify-between p-4 hover:bg-white/5 rounded-2xl transition-colors group cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="p-2 rounded-xl bg-white/5 border border-white/10">
                      <act.icon className="w-5 h-5 text-neon-blue" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm">{act.title}</h4>
                      <p className="text-xs text-white/40">{act.type} • {act.time}</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-white/20 group-hover:text-neon-blue transition-colors" />
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
