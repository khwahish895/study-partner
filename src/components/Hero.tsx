import React, { useRef } from 'react';
import { motion } from 'motion/react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sphere, MeshDistortMaterial, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';
import { ArrowRight, Zap, Users } from 'lucide-react';

function NetworkGraph() {
  const groupRef = useRef<THREE.Group>(null!);
  
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.y = t * 0.1;
    groupRef.current.position.y = Math.sin(t * 0.5) * 0.1;
  });

  return (
    <group ref={groupRef}>
      {/* Central Node */}
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <Sphere args={[0.5, 64, 64]}>
          <MeshDistortMaterial
            color="#00d2ff"
            speed={4}
            distort={0.4}
            radius={1}
          />
        </Sphere>
      </Float>

      {/* Orbiting Nodes */}
      {[...Array(8)].map((_, i) => {
        const angle = (i / 8) * Math.PI * 2;
        const radius = 2;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        
        return (
          <group key={i} position={[x, (Math.random() - 0.5) * 2, z]}>
            <Float speed={1.5} rotationIntensity={1} floatIntensity={1}>
              <Sphere args={[0.15, 32, 32]}>
                <meshStandardMaterial color="#9d50bb" emissive="#9d50bb" emissiveIntensity={2} />
              </Sphere>
            </Float>
            {/* Connection Line */}
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.005, 0.005, radius]} />
              <meshBasicMaterial color="#ffffff" transparent opacity={0.1} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

export const Hero = ({ onFindPartner }: { onFindPartner: () => void }) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neon-blue/10 border border-neon-blue/20 text-neon-blue text-sm font-medium mb-6"
          >
            <Zap className="w-4 h-4" />
            Next-Gen Collaborative Learning
          </motion.div>
          
          <h1 className="text-6xl lg:text-8xl font-display font-bold leading-tight mb-6">
            Find the Perfect <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-electric-purple text-glow">
              Study Partner
            </span>
          </h1>
          
          <p className="text-xl text-white/60 mb-10 max-w-lg leading-relaxed">
            Match with students who share your subjects, goals, and study habits in an immersive 3D environment.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <button 
              onClick={onFindPartner}
              className="px-8 py-4 rounded-2xl bg-neon-blue text-black font-bold flex items-center gap-2 hover:scale-105 transition-transform shadow-[0_0_30px_rgba(0,210,255,0.4)]"
            >
              Find Study Partner
              <ArrowRight className="w-5 h-5" />
            </button>
            <button className="px-8 py-4 rounded-2xl glass-card font-bold flex items-center gap-2 hover:bg-white/10 transition-colors">
              <Users className="w-5 h-5" />
              Create Study Room
            </button>
          </div>
        </motion.div>

        <div className="h-[600px] relative">
          <Canvas>
            <PerspectiveCamera makeDefault position={[0, 0, 5]} />
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} intensity={1} />
            <NetworkGraph />
          </Canvas>
          
          {/* Floating Subject Icons */}
          <div className="absolute inset-0 pointer-events-none">
            {[
              { label: 'Math', pos: 'top-10 left-10', color: 'blue' },
              { label: 'Coding', pos: 'bottom-20 right-10', color: 'purple' },
              { label: 'Physics', pos: 'top-1/2 right-0', color: 'cyan' },
              { label: 'English', pos: 'bottom-10 left-1/4', color: 'blue' },
            ].map((item, i) => (
              <motion.div
                key={i}
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity, delay: i * 0.5 }}
                className={`absolute ${item.pos} glass-card px-4 py-2 text-sm font-bold border-${item.color}-500/30`}
              >
                {item.label}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
