import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Grid, Sphere, MeshDistortMaterial, MeshWobbleMaterial, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';

function TechnicalGrid() {
  return (
    <group rotation={[Math.PI / 2, 0, 0]} position={[0, -5, 0]}>
      <Grid
        infiniteGrid
        fadeDistance={50}
        fadeStrength={5}
        cellSize={1}
        sectionSize={5}
        sectionThickness={1.5}
        sectionColor="#FF7A00"
        cellColor="#0d3060"
        cellThickness={0.6}
      />
    </group>
  );
}

function MechanicalObject({ position, color, type = 'sphere' }) {
  const mesh = useRef();
  
  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (mesh.current) {
      mesh.current.rotation.x = time * 0.2;
      mesh.current.rotation.y = time * 0.3;
    }
  });

  return (
    <group position={position}>
      <Float speed={2} rotationIntensity={1} floatIntensity={1}>
        <mesh ref={mesh}>
          {type === 'sphere' ? (
            <sphereGeometry args={[1, 32, 32]} />
          ) : type === 'octahedron' ? (
            <octahedronGeometry args={[1.5, 0]} />
          ) : (
            <boxGeometry args={[1.2, 1.2, 1.2]} />
          )}
          <meshStandardMaterial
            color={color}
            wireframe
            transparent
            opacity={0.4}
            emissive={color}
            emissiveIntensity={0.5}
          />
        </mesh>
        
        {/* Core solid part */}
        <mesh scale={0.4}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={2} />
        </mesh>
      </Float>
    </group>
  );
}

export default function Background3D() {
  return (
    <div className="background-3d-container" style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100vh',
      zIndex: -1,
      pointerEvents: 'none',
      background: 'linear-gradient(170deg, #050f1a 0%, #0A2540 40%, #0d3060 70%, #050f1a 100%)'
    }}>
      <Canvas shadows camera={{ position: [0, 5, 15], fov: 50 }}>
        <PerspectiveCamera makeDefault position={[0, 5, 20]} />
        <ambientLight intensity={0.2} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#FF7A00" />
        <pointLight position={[-10, -10, -10]} color="#3b82f6" intensity={1} />
        <spotLight position={[0, 20, 0]} angle={0.3} penumbra={1} intensity={2} castShadow color="#FF7A00" />
        
        <TechnicalGrid />
        
        <MechanicalObject position={[10, 2, -10]} color="#FF7A00" type="octahedron" />
        <MechanicalObject position={[-12, 0, -5]} color="#3b82f6" type="box" />
        <MechanicalObject position={[0, 8, -15]} color="#FF7A00" type="sphere" />
        
        <fog attach="fog" args={['#050f1a', 10, 50]} />
      </Canvas>
    </div>
  );
}

