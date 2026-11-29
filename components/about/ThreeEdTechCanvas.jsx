"use client";

import React, { useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  OrbitControls,
  Float,
  MeshDistortMaterial,
  Sparkles,
} from "@react-three/drei";
import * as THREE from "three";

// 1. Neural Core Model
const NeuralCore = ({ wireframe }) => {
  const innerRef = useRef(null);
  const outerRef = useRef(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (innerRef.current) {
      innerRef.current.rotation.x = t * 0.25;
      innerRef.current.rotation.y = t * 0.35;
    }
    if (outerRef.current) {
      outerRef.current.rotation.x = -t * 0.15;
      outerRef.current.rotation.y = -t * 0.2;
    }
  });

  return (
    <group>
      {/* Inner pulsing organic sphere */}
      <Float speed={2} rotationIntensity={0.4} floatIntensity={0.6}>
        <mesh ref={innerRef}>
          <sphereGeometry args={[1.1, 64, 64]} />
          <MeshDistortMaterial
            color="#6366f1"
            attach="material"
            distort={0.45}
            speed={2}
            roughness={0.15}
            metalness={0.85}
            wireframe={wireframe}
          />
        </mesh>
      </Float>

      {/* Outer crystalline cage */}
      <mesh ref={outerRef}>
        <icosahedronGeometry args={[1.7, 1]} />
        <meshStandardMaterial
          color="#38bdf8"
          wireframe={true}
          transparent={true}
          opacity={0.5}
        />
      </mesh>

      {/* Orbiting halo rings */}
      <mesh rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[2.2, 0.02, 16, 100]} />
        <meshStandardMaterial color="#ec4899" emissive="#ec4899" emissiveIntensity={0.6} />
      </mesh>
      <mesh rotation={[-Math.PI / 4, Math.PI / 6, 0]}>
        <torusGeometry args={[2.0, 0.015, 16, 100]} />
        <meshStandardMaterial color="#818cf8" emissive="#818cf8" emissiveIntensity={0.4} />
      </mesh>
    </group>
  );
};

// 2. Quantum Torus Knot Model
const TorusKnotModel = ({ wireframe }) => {
  const meshRef = useRef(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.x = t * 0.3;
      meshRef.current.rotation.y = t * 0.4;
    }
  });

  return (
    <Float speed={2.5} rotationIntensity={0.5} floatIntensity={0.7}>
      <mesh ref={meshRef}>
        <torusKnotGeometry args={[1.05, 0.32, 128, 32, 2, 3]} />
        <meshStandardMaterial
          color="#8b5cf6"
          roughness={0.2}
          metalness={0.8}
          wireframe={wireframe}
        />
      </mesh>
    </Float>
  );
};

// 3. STEM Crystal Lattice Model
const StemLatticeModel = ({ wireframe }) => {
  const groupRef = useRef(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.3;
      groupRef.current.rotation.z = Math.sin(t * 0.2) * 0.15;
    }
  });

  const nodePositions = [
    [0, 1.3, 0],
    [-1.1, 0, 0.9],
    [1.1, 0, 0.9],
    [0, 0, -1.2],
    [0, -1.3, 0],
    [-0.8, 0.6, -0.6],
    [0.8, -0.6, -0.6],
  ];

  return (
    <Float speed={2} rotationIntensity={0.3} floatIntensity={0.5}>
      <group ref={groupRef}>
        {/* Central core */}
        <mesh>
          <octahedronGeometry args={[0.9, 0]} />
          <meshStandardMaterial
            color="#06b6d4"
            roughness={0.1}
            metalness={0.9}
            wireframe={wireframe}
          />
        </mesh>

        {/* Outer orbital nodes */}
        {nodePositions.map((pos, idx) => (
          <mesh key={idx} position={pos}>
            <sphereGeometry args={[0.2, 16, 16]} />
            <meshStandardMaterial
              color={idx % 2 === 0 ? "#a855f7" : "#3b82f6"}
              emissive={idx % 2 === 0 ? "#7e22ce" : "#1d4ed8"}
              emissiveIntensity={0.6}
            />
          </mesh>
        ))}

        {/* Structural wire bounds */}
        <mesh>
          <dodecahedronGeometry args={[1.7, 0]} />
          <meshStandardMaterial
            color="#38bdf8"
            wireframe={true}
            transparent={true}
            opacity={0.4}
          />
        </mesh>
      </group>
    </Float>
  );
};

const ThreeEdTechCanvas = ({ activeModel = "neural", wireframe = false }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="w-full h-full min-h-[380px] md:min-h-[480px] rounded-2xl flex items-center justify-center bg-slate-900/40 backdrop-blur-md border border-slate-800">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin" />
          <span className="text-xs uppercase tracking-widest text-slate-400 font-mono">
            Loading Spatial 3D Engine...
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full min-h-[380px] md:min-h-[480px] rounded-2xl overflow-hidden bg-slate-950/80 border border-slate-800/80 shadow-2xl backdrop-blur-xl group">
      {/* Subtle background ambient glow */}
      <div className="absolute inset-0 bg-radial from-indigo-500/10 via-transparent to-transparent pointer-events-none" />

      {/* Floating 3D status badge */}
      <div className="absolute top-4 left-4 z-10 flex items-center gap-2 bg-slate-900/80 border border-slate-700/60 backdrop-blur-md px-3 py-1.5 rounded-full text-xs text-slate-300">
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        <span className="font-mono text-[11px] tracking-wide">
          WebGL 2.0 • 60 FPS • {activeModel.toUpperCase()}
        </span>
      </div>

      <Canvas
        camera={{ position: [0, 0, 4.6], fov: 48 }}
        className="cursor-grab active:cursor-grabbing"
      >
        <ambientLight intensity={0.7} />
        <directionalLight position={[10, 10, 8]} intensity={1.5} color="#ffffff" />
        <directionalLight position={[-10, -5, -5]} intensity={0.8} color="#6366f1" />
        <pointLight position={[0, -2, 2]} intensity={1.2} color="#ec4899" />

        {/* Ambient dust / energy sparkles */}
        <Sparkles count={45} scale={5.5} size={2.5} speed={0.4} color="#a5b4fc" />

        {/* Switchable 3D Models */}
        {activeModel === "neural" && <NeuralCore wireframe={wireframe} />}
        {activeModel === "torus" && <TorusKnotModel wireframe={wireframe} />}
        {activeModel === "stem" && <StemLatticeModel wireframe={wireframe} />}

        {/* Orbit Controls with gentle rotation */}
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate={true}
          autoRotateSpeed={1.2}
          dampingFactor={0.05}
          maxPolarAngle={Math.PI / 1.5}
          minPolarAngle={Math.PI / 3}
        />
      </Canvas>

      {/* Interaction tip at bottom */}
      <div className="absolute bottom-3 inset-x-0 flex justify-center pointer-events-none">
        <div className="bg-slate-900/70 border border-slate-800/80 backdrop-blur-sm px-3 py-1 rounded-full text-[11px] text-slate-400 font-mono tracking-wider">
          Drag to rotate 360° • Real-time WebGL Spatial Canvas
        </div>
      </div>
    </div>
  );
};

export default ThreeEdTechCanvas;
