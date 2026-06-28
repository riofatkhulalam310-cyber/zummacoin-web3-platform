'use client';

import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import { ParticleField } from './ParticleField';
import { FloatingCoin } from './FloatingCoin';
import { Environment, Float } from '@react-three/drei';

export function HeroScene() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.3} />
          <directionalLight position={[5, 5, 5]} intensity={0.8} color="#FFD700" />
          <pointLight position={[-5, 3, -5]} intensity={0.5} color="#9945FF" />
          <pointLight position={[3, -3, 5]} intensity={0.3} color="#00D4FF" />

          <ParticleField count={1500} radius={12} />

          <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
            <FloatingCoin />
          </Float>

          <Environment preset="night" />
        </Suspense>
      </Canvas>
    </div>
  );
}
