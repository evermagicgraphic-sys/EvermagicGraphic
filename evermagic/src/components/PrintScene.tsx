import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

export function PrintScene() {
  const groupRef = useRef<THREE.Group>(null);
  const sheetsRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      // Parallax effect based on mouse
      const targetX = (state.pointer.x * Math.PI) / 10;
      const targetY = (state.pointer.y * Math.PI) / 10;
      groupRef.current.rotation.y += 0.03 * (targetX - groupRef.current.rotation.y);
      groupRef.current.rotation.x += 0.03 * (-targetY - groupRef.current.rotation.x);
    }
    
    if (sheetsRef.current) {
      // Move sheets along the Z axis to simulate high-speed printing
      sheetsRef.current.children.forEach((sheet) => {
        sheet.position.z += 0.08;
        if (sheet.position.z > 6) {
          sheet.position.z = -12;
        }
      });
    }
  });

  return (
    <>
      <color attach="background" args={['#050505']} />
      <fog attach="fog" args={['#050505', 5, 25]} />
      
      <ambientLight intensity={0.4} />
      <directionalLight position={[10, 10, 5]} intensity={2.5} castShadow color="#ffffff" shadow-mapSize={[1024, 1024]} />
      <directionalLight position={[-10, 5, -5]} intensity={1.5} color="#00ffff" />
      <directionalLight position={[0, 5, -10]} intensity={1.5} color="#ff00ff" />
      
      
      
      <group ref={groupRef}>
        {/* Abstract Industrial Rollers */}
        {[...Array(7)].map((_, i) => (
          <mesh key={`roller-${i}`} position={[(i - 3) * 2.8, -2, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.7, 0.7, 16, 64]} />
            <meshStandardMaterial color="#1a1a1a" metalness={0.95} roughness={0.15} />
          </mesh>
        ))}

        {/* Floating Abstract Media Sheets */}
        <group ref={sheetsRef}>
          {[...Array(15)].map((_, i) => (
            <Float key={`sheet-${i}`} speed={1.5} rotationIntensity={0.2} floatIntensity={0.4}>
              <mesh position={[(Math.random() - 0.5) * 8, -0.8 + Math.random() * 1.5, -12 + i * 1.5]} rotation={[-Math.PI / 2, Math.random() * 0.1, Math.random() * 0.1]} castShadow receiveShadow>
                <boxGeometry args={[2.2, 3.2, 0.02]} />
                <meshStandardMaterial transparent opacity={0.35} roughness={0.2} color={['#ffffff', '#00ffff', '#ff00ff', '#ffff00'][i % 4]} />
              </mesh>
            </Float>
          ))}
        </group>
      </group>

      
    </>
  );
}
