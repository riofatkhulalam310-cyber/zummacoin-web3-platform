'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

export function FloatingCoin() {
  const meshRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime();

    meshRef.current.rotation.y = t * 0.5;
    meshRef.current.rotation.x = Math.sin(t * 0.3) * 0.1;
    meshRef.current.position.y = Math.sin(t * 0.8) * 0.3;

    if (glowRef.current) {
      glowRef.current.rotation.y = t * 0.5;
      glowRef.current.position.y = Math.sin(t * 0.8) * 0.3;
      const scale = 1.05 + Math.sin(t * 2) * 0.03;
      glowRef.current.scale.set(scale, scale, scale);
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Glow ring */}
      <mesh ref={glowRef}>
        <torusGeometry args={[1.6, 0.08, 16, 100]} />
        <meshBasicMaterial color="#9945FF" transparent opacity={0.4} />
      </mesh>

      {/* Main coin */}
      <mesh ref={meshRef} castShadow>
        <cylinderGeometry args={[1.5, 1.5, 0.15, 64]} />
        <MeshDistortMaterial
          color="#FFD700"
          metalness={0.9}
          roughness={0.1}
          distort={0.05}
          speed={2}
          envMapIntensity={1}
        />
      </mesh>

      {/* Z letter on coin - front */}
      <mesh position={[0, 0.08, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.2, 1.2]} />
        <meshBasicMaterial color="#050505" transparent opacity={0.3} />
      </mesh>

      {/* Inner ring detail */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <torusGeometry args={[1.2, 0.02, 16, 64]} />
        <meshBasicMaterial color="#B97AFF" transparent opacity={0.6} />
      </mesh>

      {/* Ambient particles around coin */}
      {Array.from({ length: 20 }).map((_, i) => {
        const angle = (i / 20) * Math.PI * 2;
        const r = 2 + Math.random() * 0.5;
        return (
          <mesh
            key={i}
            position={[
              Math.cos(angle) * r,
              (Math.random() - 0.5) * 0.5,
              Math.sin(angle) * r,
            ]}
          >
            <sphereGeometry args={[0.02, 8, 8]} />
            <meshBasicMaterial
              color={i % 2 === 0 ? '#9945FF' : '#FFD700'}
              transparent
              opacity={0.6}
            />
          </mesh>
        );
      })}
    </group>
  );
}
