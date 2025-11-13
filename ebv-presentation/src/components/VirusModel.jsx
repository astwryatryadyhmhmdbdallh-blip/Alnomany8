import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, Html } from '@react-three/drei';
import * as THREE from 'three';

function Capsid({ onClick, isActive }) {
  const meshRef = useRef();
  
  useFrame((state) => {
    if (meshRef.current && !isActive) {
      meshRef.current.rotation.y += 0.003;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
    }
  });

  return (
    <mesh ref={meshRef} onClick={onClick}>
      <icosahedronGeometry args={[2, 1]} />
      <meshStandardMaterial
        color={isActive ? "#8b5cf6" : "#3b82f6"}
        wireframe={false}
        roughness={0.3}
        metalness={0.5}
        emissive={isActive ? "#8b5cf6" : "#3b82f6"}
        emissiveIntensity={0.2}
      />
    </mesh>
  );
}

function DNACore() {
  const groupRef = useRef();
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.01;
    }
  });

  const helixPoints = [];
  const helixPoints2 = [];
  const segments = 50;
  const radius = 0.3;
  const height = 2;

  for (let i = 0; i < segments; i++) {
    const t = (i / segments) * Math.PI * 4;
    const y = (i / segments) * height - height / 2;
    helixPoints.push(
      new THREE.Vector3(
        Math.cos(t) * radius,
        y,
        Math.sin(t) * radius
      )
    );
    helixPoints2.push(
      new THREE.Vector3(
        Math.cos(t + Math.PI) * radius,
        y,
        Math.sin(t + Math.PI) * radius
      )
    );
  }

  const curve1 = new THREE.CatmullRomCurve3(helixPoints);
  const curve2 = new THREE.CatmullRomCurve3(helixPoints2);

  return (
    <group ref={groupRef}>
      <mesh>
        <tubeGeometry args={[curve1, 64, 0.05, 8, false]} />
        <meshStandardMaterial color="#ef4444" emissive="#ef4444" emissiveIntensity={0.3} />
      </mesh>
      <mesh>
        <tubeGeometry args={[curve2, 64, 0.05, 8, false]} />
        <meshStandardMaterial color="#f59e0b" emissive="#f59e0b" emissiveIntensity={0.3} />
      </mesh>
    </group>
  );
}

function Glycoproteins() {
  const groupRef = useRef();
  const count = 20;
  const positions = [];

  for (let i = 0; i < count; i++) {
    const phi = Math.acos(-1 + (2 * i) / count);
    const theta = Math.sqrt(count * Math.PI) * phi;
    const x = 2.3 * Math.cos(theta) * Math.sin(phi);
    const y = 2.3 * Math.sin(theta) * Math.sin(phi);
    const z = 2.3 * Math.cos(phi);
    positions.push({ x, y, z });
  }

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.002;
    }
  });

  return (
    <group ref={groupRef}>
      {positions.map((pos, i) => (
        <mesh key={i} position={[pos.x, pos.y, pos.z]}>
          <sphereGeometry args={[0.15, 8, 8]} />
          <meshStandardMaterial
            color="#10b981"
            emissive="#10b981"
            emissiveIntensity={0.4}
          />
        </mesh>
      ))}
    </group>
  );
}

function Envelope() {
  const meshRef = useRef();
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.001;
    }
  });

  return (
    <mesh ref={meshRef}>
      <Sphere args={[2.2, 32, 32]}>
        <MeshDistortMaterial
          color="#6366f1"
          transparent
          opacity={0.15}
          distort={0.2}
          speed={2}
          roughness={0.5}
        />
      </Sphere>
    </mesh>
  );
}

export default function VirusModel({ activeSection, onSectionClick }) {
  return (
    <group>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#8b5cf6" />
      <spotLight position={[0, 10, 0]} angle={0.3} penumbra={1} intensity={0.5} />
      
      <DNACore />
      <Capsid 
        onClick={() => onSectionClick('structure')} 
        isActive={activeSection === 'structure'}
      />
      <Envelope />
      <Glycoproteins />
    </group>
  );
}
