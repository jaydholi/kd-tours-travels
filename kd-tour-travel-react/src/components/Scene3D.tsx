import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows, Environment, Float, RoundedBox } from '@react-three/drei';

const bodyMaterial = { color: '#17191b', metalness: 0.78, roughness: 0.24 };
const glassMaterial = { color: '#101a20', metalness: 0.42, roughness: 0.12 };
const rubberMaterial = { color: '#080909', roughness: 0.86 };
const rimMaterial = { color: '#aeb4b8', metalness: 0.92, roughness: 0.2 };

function Wheel({ x, z }: { x: number; z: number }) {
  return (
    <group position={[x, 0.38, z]} rotation={[Math.PI / 2, 0, 0]}>
      <mesh castShadow>
        <cylinderGeometry args={[0.39, 0.39, 0.22, 40]} />
        <meshStandardMaterial {...rubberMaterial} />
      </mesh>
      <mesh position={[0, z > 0 ? 0.12 : -0.12, 0]}>
        <cylinderGeometry args={[0.235, 0.235, 0.235, 32]} />
        <meshStandardMaterial {...rimMaterial} />
      </mesh>
      <mesh position={[0, z > 0 ? 0.245 : -0.245, 0]}>
        <cylinderGeometry args={[0.075, 0.075, 0.012, 24]} />
        <meshStandardMaterial color="#25292c" metalness={0.7} roughness={0.3} />
      </mesh>
    </group>
  );
}

function Vehicle() {
  return (
    <group rotation={[0.02, -0.28, 0]} position={[0, -0.18, 0]}>
      {/* Lower body and sculpted upper cabin */}
      <RoundedBox args={[3.65, 0.62, 1.56]} radius={0.2} smoothness={5} position={[0, 0.66, 0]} castShadow receiveShadow>
        <meshPhysicalMaterial {...bodyMaterial} clearcoat={0.85} clearcoatRoughness={0.18} />
      </RoundedBox>
      <RoundedBox args={[2.05, 0.82, 1.34]} radius={0.16} smoothness={5} position={[-0.25, 1.32, 0]} castShadow>
        <meshPhysicalMaterial {...bodyMaterial} clearcoat={0.9} clearcoatRoughness={0.16} />
      </RoundedBox>

      {/* Panoramic dark windows */}
      <RoundedBox args={[1.82, 0.58, 1.23]} radius={0.1} smoothness={4} position={[-0.25, 1.36, 0]}>
        <meshPhysicalMaterial {...glassMaterial} transparent opacity={0.94} />
      </RoundedBox>
      <mesh position={[0.79, 1.35, 0]} rotation={[0, 0, -0.18]}>
        <boxGeometry args={[0.045, 0.58, 1.18]} />
        <meshPhysicalMaterial color="#26333a" metalness={0.55} roughness={0.16} />
      </mesh>
      <mesh position={[-1.28, 1.35, 0]} rotation={[0, 0, 0.16]}>
        <boxGeometry args={[0.045, 0.55, 1.16]} />
        <meshPhysicalMaterial color="#26333a" metalness={0.55} roughness={0.16} />
      </mesh>

      {/* Orange side detail and door handles */}
      {[-0.55, 0.28].map((x) => (
        <group key={x}>
          <mesh position={[x, 0.83, 0.793]}>
            <boxGeometry args={[0.2, 0.035, 0.018]} />
            <meshStandardMaterial color="#c9cdd0" metalness={0.8} roughness={0.24} />
          </mesh>
          <mesh position={[x, 0.48, 0.79]}>
            <boxGeometry args={[0.34, 0.025, 0.014]} />
            <meshBasicMaterial color="#f47721" />
          </mesh>
        </group>
      ))}

      {/* Front grille, bumper and headlamps */}
      <RoundedBox args={[0.1, 0.32, 0.72]} radius={0.035} smoothness={3} position={[1.86, 0.57, 0]}>
        <meshStandardMaterial color="#080a0b" metalness={0.5} roughness={0.38} />
      </RoundedBox>
      {[-0.2, -0.1, 0, 0.1, 0.2].map((z) => (
        <mesh key={z} position={[1.918, 0.57, z]}>
          <boxGeometry args={[0.012, 0.22, 0.012]} />
          <meshStandardMaterial color="#aeb4b8" metalness={0.8} roughness={0.25} />
        </mesh>
      ))}
      {[-0.54, 0.54].map((z) => (
        <group key={z}>
          <mesh position={[1.86, 0.83, z]}>
            <boxGeometry args={[0.07, 0.16, 0.3]} />
            <meshBasicMaterial color="#f5eee0" toneMapped={false} />
          </mesh>
          <mesh position={[1.91, 0.35, z * 0.82]}>
            <boxGeometry args={[0.16, 0.09, 0.24]} />
            <meshStandardMaterial color="#25292c" metalness={0.7} roughness={0.25} />
          </mesh>
        </group>
      ))}

      {/* Mirrors and four detailed wheels */}
      {[-0.78, 0.78].map((z) => (
        <mesh key={z} position={[0.58, 1.14, z]}>
          <boxGeometry args={[0.22, 0.16, 0.16]} />
          <meshStandardMaterial color="#17191b" metalness={0.7} roughness={0.24} />
        </mesh>
      ))}
      <Wheel x={-1.12} z={0.78} />
      <Wheel x={1.12} z={0.78} />
      <Wheel x={-1.12} z={-0.78} />
      <Wheel x={1.12} z={-0.78} />

      {/* Roof rails */}
      {[-0.48, 0.48].map((z) => (
        <mesh key={z} position={[-0.25, 1.76, z]}>
          <boxGeometry args={[1.5, 0.035, 0.035]} />
          <meshStandardMaterial color="#8d969b" metalness={0.85} roughness={0.2} />
        </mesh>
      ))}
    </group>
  );
}

function SceneFallback() {
  return (
    <div className="scene3d-fallback" role="img" aria-label="KD Tours and Travels premium SUV illustration">
      <div className="fallback-glow" />
      <div className="fallback-car"><span /><i /><b /></div>
      <small>COMFORT IN EVERY MILE</small>
    </div>
  );
}

export default function Scene3D() {
  return (
    <div className="scene3d" aria-label="Three-dimensional premium SUV illustration">
      <Canvas
        shadows
        dpr={[1, 1.5]}
        camera={{ position: [4.8, 3.1, 6.4], fov: 36 }}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        fallback={<SceneFallback />}
      >
        <ambientLight intensity={0.85} />
        <directionalLight position={[4, 7, 5]} intensity={2.4} castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} />
        <pointLight position={[-3, 2, -3]} color="#f47721" intensity={22} />
        <Suspense fallback={null}>
          <Environment preset="city" />
          <Float speed={0.8} rotationIntensity={0.035} floatIntensity={0.1}>
            <Vehicle />
          </Float>
          <ContactShadows position={[0, -0.02, 0]} opacity={0.52} scale={7} blur={2.8} far={3.8} />
        </Suspense>
      </Canvas>
      <div className="scene-caption"><span className="pulse-dot" /> YOUR JOURNEY. YOUR WAY.</div>
    </div>
  );
}
