import React, { useRef, useState, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import styles from './FooterEasterEgg.module.css';

// 3D Procedural Mjolnir Model
function MjolnirModel({ hovered }) {
  const meshRef = useRef();

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += hovered ? delta * 2.5 : delta * 0.8;
      meshRef.current.rotation.x = Math.sin(state.clock.getElapsedTime()) * 0.15;
    }
  });

  return (
    <group ref={meshRef} scale={1.2}>
      {/* Hammer Head Main Block */}
      <mesh position={[0, 0.4, 0]}>
        <boxGeometry args={[1.5, 0.9, 0.9]} />
        <meshStandardMaterial
          color={hovered ? '#00E5FF' : '#94A3B8'}
          metalness={0.85}
          roughness={0.25}
          emissive={hovered ? '#007799' : '#050E1A'}
          emissiveIntensity={hovered ? 0.8 : 0.2}
        />
      </mesh>

      {/* Hammer Beveled Edges */}
      <mesh position={[-0.8, 0.4, 0]}>
        <boxGeometry args={[0.15, 0.75, 0.75]} />
        <meshStandardMaterial color="#475569" metalness={0.9} roughness={0.3} />
      </mesh>
      <mesh position={[0.8, 0.4, 0]}>
        <boxGeometry args={[0.15, 0.75, 0.75]} />
        <meshStandardMaterial color="#475569" metalness={0.9} roughness={0.3} />
      </mesh>

      {/* Celtic Rune Ring Inlay */}
      <mesh position={[0, 0.4, 0.46]}>
        <torusGeometry args={[0.25, 0.03, 16, 32]} />
        <meshStandardMaterial color="#39FF6A" emissive="#39FF6A" emissiveIntensity={0.9} />
      </mesh>

      {/* Handle */}
      <mesh position={[0, -0.5, 0]}>
        <cylinderGeometry args={[0.09, 0.09, 1.2, 16]} />
        <meshStandardMaterial color="#78350F" roughness={0.8} />
      </mesh>

      {/* Handle Leather Straps / Rings */}
      {[-0.8, -0.6, -0.4, -0.2, 0].map((y, i) => (
        <mesh key={i} position={[0, y, 0]}>
          <cylinderGeometry args={[0.1, 0.1, 0.04, 16]} />
          <meshStandardMaterial color="#D97706" metalness={0.6} />
        </mesh>
      ))}

      {/* Pommel */}
      <mesh position={[0, -1.15, 0]}>
        <sphereGeometry args={[0.13, 16, 16]} />
        <meshStandardMaterial color="#64748B" metalness={0.9} />
      </mesh>
    </group>
  );
}

export default function FooterEasterEgg() {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className={styles.wrapper}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-label="Interactive 3D Mjolnir Prop from the Jaynetic shop shelf"
    >
      <div className={styles.canvasContainer}>
        <Canvas camera={{ position: [0, 0, 3.8], fov: 45 }}>
          <ambientLight intensity={0.7} />
          <directionalLight position={[5, 8, 5]} intensity={1.5} color="#FFF" />
          <pointLight position={[-3, -3, 2]} intensity={2} color="#FF7A1A" />
          <pointLight position={[3, 3, 2]} intensity={2.5} color="#39FF6A" />
          <Suspense fallback={null}>
            <Float speed={2} rotationIntensity={0.5} floatIntensity={0.8}>
              <MjolnirModel hovered={hovered} />
            </Float>
          </Suspense>
        </Canvas>
      </div>

      <div className={styles.labelWrap}>
        <span className={`mono ${styles.tag}`}>SHOP PROP REPLICA</span>
        <p className={styles.title}>Thor's Mjolnir</p>
        <span className={`mono ${styles.hint}`}>
          {hovered ? '⚡ CHARGED UP' : 'hover to spin & inspect'}
        </span>
      </div>
    </div>
  );
}
