import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Torus, MeshDistortMaterial, Float } from '@react-three/drei';
import * as THREE from 'three';
import { Play, Pause, RotateCcw, Coffee, Zap } from 'lucide-react';

function TimerRing({ progress }: { progress: number }) {
  const meshRef = useRef<THREE.Mesh>(null!);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.z = state.clock.getElapsedTime() * 0.2;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <Torus ref={meshRef} args={[2, 0.05, 16, 100]}>
        <MeshDistortMaterial
          color="#00d2ff"
          speed={2}
          distort={0.2}
          emissive="#00d2ff"
          emissiveIntensity={0.5}
        />
      </Torus>
      {/* Progress Ring */}
      <Torus args={[2.1, 0.02, 16, 100]} rotation={[0, 0, Math.PI / 2]}>
        <meshBasicMaterial color="#9d50bb" transparent opacity={0.3} />
      </Torus>
    </Float>
  );
}

export const Focus = () => {
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState<'focus' | 'break'>('focus');

  useEffect(() => {
    let interval: any = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      // Confetti effect or sound would go here
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = (timeLeft / (mode === 'focus' ? 25 * 60 : 5 * 60)) * 100;

  return (
    <div className="container mx-auto px-6 pt-32 pb-40 flex flex-col items-center">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-display font-bold mb-2">Focus Environment</h2>
        <p className="text-white/60">Eliminate distractions and boost your productivity.</p>
      </div>

      <div className="relative w-full max-w-2xl aspect-square flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <Canvas camera={{ position: [0, 0, 5] }}>
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} />
            <TimerRing progress={progress} />
          </Canvas>
        </div>

        <div className="relative z-10 flex flex-col items-center">
          <motion.div
            key={mode}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-bold mb-4"
          >
            {mode === 'focus' ? <Zap className="w-4 h-4 text-neon-blue" /> : <Coffee className="w-4 h-4 text-electric-purple" />}
            {mode === 'focus' ? 'Focus Session' : 'Break Time'}
          </motion.div>
          
          <h3 className="text-8xl font-display font-bold text-glow tracking-tighter mb-8">
            {formatTime(timeLeft)}
          </h3>

          <div className="flex gap-4">
            <button
              onClick={() => setIsActive(!isActive)}
              className={`p-6 rounded-2xl transition-all duration-300 ${
                isActive 
                ? 'bg-white/10 text-white' 
                : 'bg-neon-blue text-black shadow-[0_0_30px_rgba(0,210,255,0.4)]'
              }`}
            >
              {isActive ? <Pause className="w-8 h-8" /> : <Play className="w-8 h-8" />}
            </button>
            <button
              onClick={() => {
                setIsActive(false);
                setTimeLeft(mode === 'focus' ? 25 * 60 : 5 * 60);
              }}
              className="p-6 rounded-2xl glass-card hover:bg-white/10 transition-colors"
            >
              <RotateCcw className="w-8 h-8" />
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6 w-full max-w-2xl mt-12">
        {[
          { label: 'Focus Time', value: '25:00', icon: Zap, active: mode === 'focus', type: 'focus' },
          { label: 'Short Break', value: '05:00', icon: Coffee, active: mode === 'break', type: 'break' },
          { label: 'Long Break', value: '15:00', icon: Coffee, active: false, type: 'long' },
        ].map((item) => (
          <button
            key={item.label}
            onClick={() => {
              setMode(item.type as any);
              setTimeLeft(item.type === 'focus' ? 25 * 60 : item.type === 'break' ? 5 * 60 : 15 * 60);
              setIsActive(false);
            }}
            className={`glass-card p-4 flex flex-col items-center gap-2 transition-all ${
              item.active ? 'border-neon-blue/50 bg-neon-blue/5' : 'hover:bg-white/5'
            }`}
          >
            <item.icon className={`w-5 h-5 ${item.active ? 'text-neon-blue' : 'text-white/40'}`} />
            <span className="text-xs font-bold">{item.label}</span>
            <span className="text-lg font-mono">{item.value}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
