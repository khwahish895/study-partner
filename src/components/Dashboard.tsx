import React from 'react';
import { motion } from 'motion/react';
import { Canvas } from '@react-three/fiber';
import { Float, Box, MeshDistortMaterial } from '@react-three/drei';
import { TrendingUp, Clock, Users, BookOpen, Star, Calendar, Zap } from 'lucide-react';

const STATS = [
  { label: 'Study Hours', value: '42.5', unit: 'hrs', icon: Clock, color: 'blue' },
  { label: 'Sessions', value: '18', unit: 'total', icon: Calendar, color: 'purple' },
  { label: 'Partners', value: '12', unit: 'active', icon: Users, color: 'cyan' },
  { label: 'Subjects', value: '5', unit: 'mastered', icon: BookOpen, color: 'blue' },
];

function ProgressCube({ position, color, height }: { position: [number, number, number], color: string, height: number }) {
  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5} position={position}>
      <Box args={[0.5, height, 0.5]}>
        <MeshDistortMaterial
          color={color}
          speed={2}
          distort={0.2}
          emissive={color}
          emissiveIntensity={0.2}
        />
      </Box>
    </Float>
  );
}

export const Dashboard = () => {
  return (
    <div className="container mx-auto px-6 pt-32 pb-40">
      <div className="flex items-center justify-between mb-12">
        <div>
          <h2 className="text-4xl font-display font-bold mb-2">Progress Analytics</h2>
          <p className="text-white/60">Visualize your learning journey and achievements.</p>
        </div>
        <div className="flex gap-2">
          <button className="glass-card px-4 py-2 text-sm font-bold hover:bg-white/10">Weekly</button>
          <button className="px-4 py-2 text-sm font-bold bg-neon-blue text-black rounded-xl">Monthly</button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {STATS.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-6"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className={`p-3 rounded-xl bg-white/5 border border-white/10 text-neon-${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-white/40 font-bold uppercase tracking-wider">{stat.label}</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-display font-bold">{stat.value}</span>
                  <span className="text-xs text-white/40">{stat.unit}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 text-[10px] text-green-400 font-bold">
              <TrendingUp className="w-3 h-3" />
              +12% from last month
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-card p-8 h-[500px] relative overflow-hidden">
          <div className="flex items-center justify-between mb-8 relative z-10">
            <h3 className="text-xl font-bold">Subject Focus Distribution</h3>
            <div className="flex gap-4 text-xs text-white/40">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-neon-blue" /> Math
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-electric-purple" /> Coding
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-cyan-glow" /> Physics
              </div>
            </div>
          </div>
          
          <div className="absolute inset-0 z-0">
            <Canvas camera={{ position: [0, 2, 5] }}>
              <ambientLight intensity={0.5} />
              <pointLight position={[10, 10, 10]} />
              <ProgressCube position={[-1.5, 0, 0]} color="#00d2ff" height={2} />
              <ProgressCube position={[-0.5, 0, 0]} color="#9d50bb" height={3.5} />
              <ProgressCube position={[0.5, 0, 0]} color="#00fff2" height={1.5} />
              <ProgressCube position={[1.5, 0, 0]} color="#00d2ff" height={2.8} />
              <gridHelper args={[10, 10, 0x333333, 0x111111]} position={[0, -1, 0]} />
            </Canvas>
          </div>
        </div>

        <div className="glass-card p-8">
          <h3 className="text-xl font-bold mb-6">Recent Achievements</h3>
          <div className="space-y-6">
            {[
              { title: 'Focus Master', desc: 'Completed 10 focus sessions', icon: Zap, color: 'blue' },
              { title: 'Top Collaborator', desc: 'Studied with 5 different partners', icon: Users, color: 'purple' },
              { title: 'Night Owl', desc: 'Studied for 3 hours after midnight', icon: Star, color: 'cyan' },
            ].map((ach, i) => (
              <div key={ach.title} className="flex gap-4">
                <div className={`w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-neon-${ach.color}`}>
                  <ach.icon className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-sm">{ach.title}</h4>
                  <p className="text-xs text-white/40">{ach.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-8 py-3 glass-card text-sm font-bold hover:bg-white/10 transition-colors">
            View All Achievements
          </button>
        </div>
      </div>
    </div>
  );
};
