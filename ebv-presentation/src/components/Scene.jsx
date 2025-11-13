import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import VirusModel from './VirusModel';

export default function Scene({ activeSection, onSectionClick }) {
  return (
    <Canvas>
      <PerspectiveCamera makeDefault position={[0, 0, 8]} />
      <OrbitControls 
        enableZoom={true}
        enablePan={true}
        enableRotate={true}
        minDistance={5}
        maxDistance={15}
        autoRotate={false}
      />
      <VirusModel activeSection={activeSection} onSectionClick={onSectionClick} />
    </Canvas>
  );
}
