import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { PerspectiveCamera, Grid } from '@react-three/drei';
import * as THREE from 'three';

// Add type definitions for R3F elements to satisfy TypeScript if global types are missing
declare global {
  namespace JSX {
    interface IntrinsicElements {
      mesh: any;
      planeGeometry: any;
      meshBasicMaterial: any;
      lineSegments: any;
      edgesGeometry: any;
      lineBasicMaterial: any;
      group: any;
      fog: any;
      color: any;
    }
  }
}

const FloatingPanel = ({ position, rotation, color, delay }: any) => {
  const ref = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (ref.current) {
      ref.current.position.y = position[1] + Math.sin(state.clock.elapsedTime + delay) * 0.2;
    }
  });

  return (
    <mesh ref={ref} position={position} rotation={rotation}>
      <planeGeometry args={[3, 2]} />
      <meshBasicMaterial color={color} side={THREE.DoubleSide} transparent opacity={0.1} />
      <lineSegments>
        <edgesGeometry args={[new THREE.PlaneGeometry(3, 2)]} />
        <lineBasicMaterial color={color} transparent opacity={0.4} />
      </lineSegments>
    </mesh>
  );
};

const ShowcaseScene: React.FC = () => {
  return (
    <Canvas>
      <PerspectiveCamera makeDefault position={[0, 2, 8]} fov={60} />
      <color attach="background" args={['#050505']} />
      <fog attach="fog" args={['#050505', 5, 20]} />
      
      <group position={[0, -1, 0]}>
        <Grid 
          infiniteGrid 
          cellSize={1} 
          sectionSize={3} 
          fadeDistance={20} 
          sectionColor="#8A2BE2" 
          cellColor="#2a2a2a" 
        />
        
        <FloatingPanel position={[-4, 1, 0]} rotation={[0, 0.5, 0]} color="#FF2D95" delay={0} />
        <FloatingPanel position={[0, 2, -2]} rotation={[0, 0, 0]} color="#8A2BE2" delay={1} />
        <FloatingPanel position={[4, 1, 0]} rotation={[0, -0.5, 0]} color="#6366f1" delay={2} />
      </group>
    </Canvas>
  );
};

export default ShowcaseScene;